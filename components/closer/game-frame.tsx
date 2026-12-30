"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

type UnityInstance = { Quit: () => Promise<void>; SetFullscreen: (on: 0 | 1) => void };
type CreateUnityInstance = (
  canvas: HTMLCanvasElement,
  config: Record<string, unknown>,
  onProgress: (progress: number) => void,
) => Promise<UnityInstance>;

declare global {
  interface Window {
    createUnityInstance?: CreateUnityInstance;
    /** Vom Spiel gelesen (PageInsets.jslib): verdeckter Anteil der Höhe, wirkt dort wie eine Notch */
    closerInsets?: { top: number; bottom: number };
    /** Vom Spiel gesetzt (PageHaptics.jslib): Der Finger liegt gerade auf einem Knopf */
    closerTapHaptic?: boolean;
  }
}

export type GameBuild = { version: string; loader: string; data: string; framework: string; code: string; codeBytes: number; dataBytes: number };
export type GameTexts = Record<
  "start" | "size" | "note" | "loading" | "error" | "unsupported" | "retry" | "fullscreen" | "canvas",
  string
>;

const FOLDER = "/games/closer/web/";

/**
 * Die beiden großen Spieldateien dauerhaft im Browser aufheben. Unitys eigener Speicher übergeht den Programmcode, vergisst
 * die Grafikdaten manchmal und räumt alte Fassungen nie weg; auf den normalen Zwischenspeicher ist bei so großen Dateien
 * kein Verlass. Ohne HTTPS (Heimnetz) gibt es den Speicher nicht, dann lädt Unity selbst.
 */
async function storedFile(url: string, type: string, onLoaded: (bytes: number) => void) {
  if (!("caches" in window)) return url;
  try {
    const cache = await caches.open("closer-game");
    let file = await (await cache.match(url))?.arrayBuffer();
    if (!file) {
      const response = await fetch(url);
      if (!response.ok || !response.body) return url;
      let loaded = 0;
      const counted = response.body.pipeThrough(
        new TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>({
          transform(chunk, controller) {
            loaded += chunk.length;
            onLoaded(loaded);
            controller.enqueue(chunk);
          },
        }),
      );
      file = await new Response(counted).arrayBuffer();
      // Ist der Speicher voll, läuft das Spiel trotzdem
      await cache.put(url, new Response(file, { headers: { "Content-Type": type } })).catch(() => {});
    }
    onLoaded(file.byteLength);
    return URL.createObjectURL(new Blob([file], { type }));
  } catch {
    return url;
  }
}

/** Fassungen vor dem letzten Update löschen */
async function dropOldFiles(current: string[]) {
  if (!("caches" in window)) return;
  const cache = await caches.open("closer-game");
  for (const { url } of await cache.keys()) if (!current.some((file) => url.endsWith(file))) await cache.delete(url);
}

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error(`${src} nicht geladen`));
    };
    document.body.append(script);
  });
}

/** Spielfeld der App in Spielpixeln; das Spiel skaliert es nur, mittig und so groß wie möglich (CameraFit) */
const FIELD = { width: 390, height: 844 };

/** Misst, wie weit die Knöpfe der Seite und die Leiste von Safari ins Spielfeld ragen. Liegen sie daneben, zählt nichts. */
function measureInsets(stage: HTMLElement) {
  const { width, height, top: stageTop, bottom } = stage.getBoundingClientRect();
  const fieldWidth = FIELD.width * Math.min(width / FIELD.width, height / FIELD.height);
  const left = (width - fieldWidth) / 2;
  let top = 0;
  for (const element of stage.querySelectorAll("[data-overlay]")) {
    const box = element.getBoundingClientRect();
    if (box.right > left && box.left < left + fieldWidth) top = Math.max(top, box.bottom - stageTop);
  }
  window.closerInsets = { top: top / height, bottom: Math.max(0, bottom - window.innerHeight) / height };
}

/** iPhones nach Breite: Höhe des Bildschirms und der Statusleiste in Punkten. Safari verrät beides nicht (screen.height ist erfunden). */
const IPHONES: Record<number, [height: number, statusBar: number]> = {
  375: [812, 50],
  390: [844, 47],
  393: [852, 59],
  402: [874, 62],
  414: [896, 48],
  420: [912, 68],
  428: [926, 47],
  430: [932, 59],
  440: [956, 62],
};
/** Höhe von Safaris unterer Leiste samt Home-Strich, gemessen in iOS 27 */
const SAFARI_BAR = 98;

/**
 * Safari ab iOS 26 zeigt gescrollte Seiten auch hinter Statusleiste und unterer Leiste. Ist das Spiel so hoch wie der
 * Bildschirm und die Seite um die Statusleiste gescrollt, liegt es genau wie in der App. Sonst wäre die Seite zu flach,
 * das Feld würde kleiner und links und rechts bliebe Rand. Passt die Höhe nicht zur erwarteten Leiste (Adresszeile oben,
 * Zoom, anderer Browser), gibt es null und die normale Seitenhöhe gilt.
 */
function behindSafariBars() {
  const version = /iPhone.* Version\/(\d+)[\d.]* .*Safari/.exec(navigator.userAgent);
  const phone = IPHONES[window.innerWidth];
  if (!version || Number(version[1]) < 26 || !phone) return null;
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;visibility:hidden;height:100svh";
  document.body.append(probe);
  const visible = probe.offsetHeight;
  probe.remove();
  const [height, statusBar] = phone;
  return Math.abs(height - statusBar - SAFARI_BAR - visible) <= 8 ? { height, statusBar } : null;
}

/**
 * Vibration auf dem iPhone: Safari tickt nur, wenn ein echter Finger einen Schalter (input switch) antippt. Deshalb liegt
 * dessen Beschriftung unsichtbar über dem Spiel und reicht jede Berührung an das Canvas weiter.
 */
function TapHaptics({ canvas }: { canvas: React.RefObject<HTMLCanvasElement | null> }) {
  const label = useRef<HTMLLabelElement>(null);
  useEffect(() => {
    const element = label.current;
    if (!element) return;
    const types = ["touchstart", "touchmove", "touchend", "touchcancel"] as const;
    const forward = (event: TouchEvent) => {
      event.stopPropagation();
      const target = canvas.current;
      if (!target) return;
      const copy = (list: TouchList) =>
        Array.from(list, ({ identifier, clientX, clientY, pageX, pageY, screenX, screenY }) =>
          new Touch({ identifier, target, clientX, clientY, pageX, pageY, screenX, screenY }),
        );
      target.dispatchEvent(
        new TouchEvent(event.type, {
          bubbles: true,
          cancelable: true,
          touches: copy(event.touches),
          targetTouches: copy(event.targetTouches),
          changedTouches: copy(event.changedTouches),
        }),
      );
    };
    for (const type of types) element.addEventListener(type, forward, { passive: true });
    return () => {
      for (const type of types) element.removeEventListener(type, forward);
    };
  }, [canvas]);

  return (
    <label
      ref={label}
      aria-hidden
      onClick={(event) => {
        if (!window.closerTapHaptic) event.preventDefault();
      }}
      className="absolute inset-0 touch-none select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
    >
      <input type="checkbox" tabIndex={-1} ref={(input) => input?.setAttribute("switch", "")} className="absolute opacity-0" />
    </label>
  );
}

const never = () => () => {};

/** Startet die Web-Version von Closer!. Geladen wird erst beim Klick: Das spart Datenvolumen, und der Browser erlaubt dann Ton. */
export function GameFrame({
  build,
  texts,
  overlay,
  children,
}: {
  build: GameBuild;
  texts: GameTexts;
  /** Liegt immer über dem Spiel; jedes Element mit data-overlay hält das Spiel von seinen Knöpfen frei */
  overlay: React.ReactNode;
  children: React.ReactNode;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const instance = useRef<UnityInstance>(null);
  const left = useRef(false);
  const [state, setState] = useState<"idle" | "loading" | "running" | "error" | "unsupported">("idle");
  const [progress, setProgress] = useState(0);

  // Beim Wechsel auf eine andere Seite das Spiel beenden, sonst laufen Ton und Rechenlast weiter
  useEffect(() => {
    left.current = false;
    return () => {
      left.current = true;
      void instance.current?.Quit();
      instance.current = null;
    };
  }, []);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    let statusBar = 0;
    let timer = 0;
    // Tippen auf die Uhr scrollt nach oben: danach zurück an die richtige Stelle
    const settle = () => {
      if (statusBar && Math.abs(window.scrollY - statusBar) > 1) window.scrollTo(0, statusBar);
    };
    const update = () => {
      const phone = behindSafariBars();
      statusBar = phone?.statusBar ?? 0;
      element.style.height = phone ? `${phone.height}px` : "";
      element.style.touchAction = phone ? "none" : "";
      element.style.setProperty("--status-bar", `${statusBar}px`);
      settle();
      measureInsets(element);
    };
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 150);
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pageshow", onScroll);
    update();
    onScroll();
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pageshow", onScroll);
    };
  }, []);

  // iPhones können nur Videos im Vollbild zeigen, dort fehlt der Knopf
  const canFullscreen = useSyncExternalStore(never, () => document.fullscreenEnabled === true, () => false);
  const tapHaptics = useSyncExternalStore(
    never,
    () => /iPhone/.test(navigator.userAgent) && "switch" in HTMLInputElement.prototype,
    () => false,
  );
  const toggleFullscreen = () =>
    void (document.fullscreenElement ? document.exitFullscreen() : stage.current?.requestFullscreen())
      ?.then(() => canvas.current?.focus())
      .catch(() => {});

  const start = useCallback(async () => {
    if (!canvas.current) return;
    if (!document.createElement("canvas").getContext("webgl2")) return setState("unsupported");
    // Android: Leisten des Browsers ausblenden, damit das Feld wie in der App die volle Breite hat
    if (document.fullscreenEnabled && !document.fullscreenElement && window.matchMedia("(pointer: coarse)").matches)
      stage.current?.requestFullscreen({ navigationUI: "hide" }).catch(() => {});
    setState("loading");
    setProgress(0);
    try {
      if (!window.createUnityInstance) await loadScript(FOLDER + build.loader);
      const share = "caches" in window ? 0.8 : 0;
      const loaded = { code: 0, data: 0 };
      const report = (part: keyof typeof loaded) => (bytes: number) => {
        loaded[part] = bytes;
        setProgress(Math.min(1, (loaded.code + loaded.data) / (build.codeBytes + build.dataBytes)) * share);
      };
      const [code, data] = await Promise.all([
        storedFile(FOLDER + build.code, "application/wasm", report("code")),
        storedFile(FOLDER + build.data, "application/octet-stream", report("data")),
      ]);
      dropOldFiles([build.code, build.data]).catch(() => {});
      if (left.current || !canvas.current) return;
      const unity = await window.createUnityInstance!(
        canvas.current,
        {
          dataUrl: data,
          frameworkUrl: FOLDER + build.framework,
          codeUrl: code,
          companyName: "Zero Studios",
          productName: "Closer!",
          productVersion: build.version,
          // Gilt für Menüs und Schrift; das Spielfeld rechnet gröber und passt sich dem Gerät an (WebQuality im Spiel-Repo)
          devicePixelRatio: Math.min(window.devicePixelRatio, /iPhone/.test(navigator.userAgent) ? 3 : 2.5),
          // Speichern übernimmt storedFile
          cacheControl: () => "no-store",
          autoSyncPersistentDataPath: true,   // Spielstand sofort sichern
          // Fehlt eine Datei, meldet Unity das nur hier und lädt sonst endlos weiter
          showBanner: (message: string, type: string) => {
            if (type !== "error") return;
            console.error(message);
            if (!left.current && !instance.current) setState("error");
          },
        },
        (value) => setProgress(share + value * (1 - share)),
      );
      for (const url of [code, data]) if (url.startsWith("blob:")) URL.revokeObjectURL(url);
      if (left.current) return void unity.Quit();
      instance.current = unity;
      setState("running");
      canvas.current.focus();
    } catch (error) {
      console.error(error);
      if (!left.current) setState("error");
    }
  }, [build]);

  return (
    <div ref={stage} className="closer-sky relative isolate h-lvh overflow-hidden">
      <canvas
        ref={canvas}
        id="closer-canvas"
        tabIndex={state === "running" ? 0 : -1}
        aria-label={texts.canvas}
        className="block size-full touch-none outline-none"
      />

      {state === "running" && tapHaptics && <TapHaptics canvas={canvas} />}

      {state !== "running" && (
        <div className="closer-sky absolute inset-0 flex flex-col items-center justify-center gap-6 overflow-y-auto px-5 py-16 text-center">
          {children}
          {state === "loading" ? (
            <div className="w-full max-w-72">
              <p className="closer-title text-2xl text-white">{texts.loading}</p>
              <div
                role="progressbar"
                aria-label={texts.loading}
                aria-valuenow={Math.round(progress * 100)}
                className="mt-3 h-6 overflow-hidden rounded-lg border-2 border-[#0b1220] bg-navy"
              >
                <div className="h-full bg-gold transition-[width]" style={{ width: `${progress * 100}%` }} />
              </div>
            </div>
          ) : (
            <>
              {state !== "idle" && (
                <p role="alert" className="max-w-md rounded-lg bg-navy px-4 py-3 text-lg text-white">
                  {texts[state]}
                </p>
              )}
              {state !== "unsupported" && (
                <button type="button" onClick={start} className="slab slab-yellow cursor-pointer px-10 py-5">
                  <span className="closer-title text-3xl leading-none sm:text-4xl">
                    {state === "error" ? texts.retry : texts.start}
                  </span>
                </button>
              )}
              <p className="max-w-md rounded-lg bg-navy/75 px-4 py-3 text-base text-white">
                {texts.size}. {texts.note}
              </p>
            </>
          )}
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 top-(--status-bar) z-10 flex items-start justify-between p-2 sm:p-4 [&>*]:pointer-events-auto">
        {overlay}
        {canFullscreen && (
          <button
            type="button"
            data-overlay
            onClick={toggleFullscreen}
            aria-label={texts.fullscreen}
            title={texts.fullscreen}
            className="ml-2 grid size-10 cursor-pointer place-items-center rounded-lg bg-navy/85 text-white hover:text-gold"
          >
            <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
