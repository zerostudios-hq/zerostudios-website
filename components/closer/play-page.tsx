import Link from "next/link";
import build from "@/content/closer-build.json";
import { closerContent } from "@/content/closer";
import { type Locale, routes } from "@/lib/routes";
import { Breadcrumbs } from "../json-ld";
import { LanguageSwitcher } from "../language-switcher";
import { CloserLogo } from "./art";
import { GameFrame } from "./game-frame";

/** Closer! im Browser: Das Spiel füllt die ganze Seite, alles andere liegt darüber. */
export function CloserPlayPage({ locale }: { locale: Locale }) {
  const { play, footer } = closerContent[locale];
  const { megabytes, ...files } = build;
  const { start, note, loading, error, unsupported, retry, fullscreen, canvas } = play;
  const texts = { start, note, loading, error, unsupported, retry, fullscreen, canvas, size: play.size(megabytes) };
  const legal = [
    [routes.closerSupport[locale], footer.support],
    [routes.closerPrivacy[locale], footer.privacy],
    [routes.imprint[locale], footer.imprint],
  ] as const;

  return (
    <main className="font-game font-semibold">
      {/* Safari färbt Statusleiste und Werkzeugleiste nach dem Seitenhintergrund. Nicht „fixed“: Das schneidet Safari dort ab. */}
      <style>{"html, body { background: #5ec4f2; overscroll-behavior: none }"}</style>
      <Breadcrumbs locale={locale} trail={[["Closer!", "closer"], [play.title, "closerPlay"]]} />
      <GameFrame
        build={files}
        texts={texts}
        overlay={
          <>
            <Link href={routes.closer[locale]} data-overlay className="mr-auto rounded-lg bg-navy/85 px-3 py-1.5">
              <CloserLogo className="text-2xl" />
            </Link>
            <div data-overlay>
              <LanguageSwitcher locale={locale} route="closerPlay" className="bg-navy/85" />
            </div>
          </>
        }
      >
        <h1 className="closer-title text-[clamp(2.75rem,13vw,5rem)] leading-none text-white">{play.title}</h1>
        <nav aria-label={footer.legal} className="order-last flex flex-wrap justify-center gap-x-5 rounded-lg bg-navy/75 px-4 py-1">
          {legal.map(([href, label]) => (
            <Link key={href} href={href} className="py-2 text-sm text-white underline underline-offset-4 hover:text-gold">
              {label}
            </Link>
          ))}
        </nav>
      </GameFrame>
    </main>
  );
}
