import type { CSSProperties, ReactNode } from "react";

// Grafik von Closer! als SVG, nachgebaut nach den Zeichenregeln im Spiel
// (Editor/ArtFactory.cs, View/BlockView.cs, View/Palette.cs im Repo zerostudios-hq/closer).
// Einheiten wie im Spiel: ein Block ist 54 × 54, eine Kugel hat Radius 8.

const INK = "#2b2d42";
const PINK = "#ff6b9a";

/** Blockfarbe nach Trefferzahl, wie GameSim.TierColor. */
function tierColor(hp: number) {
  if (hp < 10) return "#5aa9ff";
  if (hp < 50) return "#ffd23f";
  if (hp < 200) return "#ff9f43";
  if (hp < 1000) return "#ff6b6b";
  if (hp < 5000) return "#f368e0";
  return "#8c7ae6";
}

const round = (n: number) => Math.round(n * 100) / 100;

type Face = "normal" | "angry" | "dizzy" | "hit";

function Eyes({ face, look }: { face: Face; look: number }) {
  if (face === "hit") {
    return (
      <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-13.4-16.5l5 3-5 3" />
        <path d="M13.4-16.5l-5 3 5 3" />
      </g>
    );
  }
  const dx = round(Math.cos(look) * 1.6);
  const dy = round(Math.sin(look) * 1.6);
  return (
    <>
      {[-10.8, 10.8].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-13.5" r="5.13" fill="#fff" stroke={INK} strokeWidth="1.6" />
          <circle cx={round(x + dx)} cy={round(-13.5 + dy)} r="2.57" fill={INK} />
        </g>
      ))}
    </>
  );
}

function Mouth({ face }: { face: Face }) {
  if (face === "hit") {
    return (
      <>
        <ellipse cy="14.3" rx="3" ry="3.7" fill={INK} />
        <circle cy="15.9" r="1.5" fill="#ff7aa2" />
      </>
    );
  }
  const d = {
    normal: "M-8.1 15.7Q0 11.3 8.1 16.2",
    angry: "M-7 16.8Q0 10.8 7 16.8",
    dizzy: "M-8 14.3q2-2.8 4 0t4 0 4 0 4 0",
  }[face];
  return <path d={d} fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />;
}

function Star({ x }: { x: number }) {
  return (
    <path
      transform={`translate(${x} -26)`}
      d="M0-4.4 1.3-1.5 4.4-1.3 2 .8 2.8 3.9 0 2.2-2.8 3.9-2 .8-4.4-1.3-1.3-1.5z"
      fill="#ffc312"
      stroke={INK}
      strokeWidth="1"
      strokeLinejoin="round"
    />
  );
}

export type BlockProps = {
  x: number;
  y: number;
  hp: number;
  face?: Face;
  /** Punkt, zu dem die Augen schauen. Im Spiel ist das die Kanone. */
  lookAt?: [number, number];
  /** Wird getroffen: blitzt im Takt der Kugeln weiß auf. Wert = Versatz in Sekunden. */
  hitDelay?: number;
};

/** Ein Block mit Gesicht und Zahl, Mitte bei (x, y). */
export function Block({ x, y, hp, face = "normal", lookAt = [0, 0], hitDelay }: BlockProps) {
  const color = tierColor(hp);
  const label = String(hp);
  const size = round(Math.min(24.3, 45.9 / (label.length * 0.62)));
  const look = Math.atan2(lookAt[1] - y, lookAt[0] - x);
  const animated = hitDelay !== undefined;
  const delay: CSSProperties | undefined = animated ? { animationDelay: `${hitDelay}s` } : undefined;

  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={animated ? "closer-squash" : undefined} style={delay}>
        <rect x="-27" y="-27" width="54" height="54" rx="13" fill={color} />
        <path d="M-27 12V14A13 13 0 0 0-14 27H14A13 13 0 0 0 27 14V12A13 13 0 0 1 14 23H-14A13 13 0 0 1-27 12Z" fill="#000" opacity=".28" />
        <rect x="-21" y="-23" width="42" height="11.4" rx="5.7" fill="#fff" opacity=".3" />
        {face === "hit" && <rect x="-27" y="-27" width="54" height="50" rx="13" fill="#fff" />}
        <g className={animated ? "closer-calm" : undefined} style={delay}>
          <Eyes face={face} look={look} />
          {face === "angry" && (
            <path d="M-14.7-22.1l7.8 3.2M14.7-22.1l-7.8 3.2" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          )}
          <Mouth face={face} />
        </g>
        {animated && (
          <g className="closer-hit" style={delay}>
            <rect x="-27" y="-27" width="54" height="50" rx="13" fill="#fff" />
            <Eyes face="hit" look={0} />
            <Mouth face="hit" />
          </g>
        )}
        <rect x="-27" y="-27" width="54" height="54" rx="13" fill="none" stroke={INK} strokeWidth="2.5" />
        {face === "dizzy" && (
          <>
            <Star x={-13} />
            <Star x={13} />
          </>
        )}
        <text
          y={round(2.7 + size * 0.35)}
          fontSize={size}
          fontWeight="700"
          textAnchor="middle"
          fill="#fff"
          stroke={INK}
          strokeWidth="3.6"
          strokeLinejoin="round"
          paintOrder="stroke"
          style={{ fontFamily: "var(--font-fredoka-file), sans-serif" }}
        >
          {label}
        </text>
      </g>
    </g>
  );
}

export function Ball({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cy="2" r="8.6" fill={INK} opacity=".18" />
      <circle r="7.6" fill="#fff" stroke={INK} strokeWidth="1.8" />
    </g>
  );
}

/** Kanone mit gestricheltem Ring, Mitte bei (x, y). Winkel in Grad, 0 = nach rechts. */
export function Cannon({ x = 0, y = 0, angle }: { x?: number; y?: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="20" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="5.236 5.236" />
      <circle cy="3" r="15" fill={INK} opacity=".18" />
      <g transform={`rotate(${angle})`} stroke={INK} strokeWidth="2.5">
        <rect x="1" y="-4.8" width="22" height="9.6" rx="3" fill="#fff" />
        <rect x="23" y="-7.5" width="7" height="15" rx="3" fill={PINK} />
      </g>
      <circle r="14" fill={PINK} stroke={INK} strokeWidth="2.5" />
      <circle cx="-4.5" cy="-5" r="4" fill="#fff" opacity=".65" />
    </g>
  );
}

/** Punktlinie von der Kanone zum Ziel mit Fadenkreuz am Ende. */
export function AimLine({ from, to }: { from: [number, number]; to: [number, number] }) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  const dots = [];
  for (let d = 38; d < length - 12; d += 16) {
    dots.push(
      <circle
        key={d}
        cx={round(from[0] + (dx / length) * d)}
        cy={round(from[1] + (dy / length) * d)}
        r="3"
        fill="#fff"
        stroke={INK}
        strokeOpacity=".35"
        strokeWidth=".8"
      />,
    );
  }
  return (
    <>
      {dots}
      <circle cx={to[0]} cy={to[1]} r="8.5" fill="none" stroke="#fff" strokeWidth="2.5" />
    </>
  );
}

/** Wolke wie im Himmel des Spiels, (x, y) = linker Kreis. */
export function Cloud({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} fill="#fff" opacity=".45">
      <circle r="26" />
      <circle cx="24" cy="-10" r="22" />
      <circle cx="48" r="24" />
      <circle cx="24" cy="8" r="22" />
    </g>
  );
}

// Spielfeld im Kopf der Seite. Die Kanone steht bei (0, 0). Rechts laufen die Kugeln
// zwischen zwei Blockreihen hin und her: hoch zu y = -93, runter zu y = 40 und so weiter.
const TOP = -128;
const FLOOR = 75;
const blocks: BlockProps[] = [
  // Reihen, zwischen denen die Kugeln springen
  { x: 110, y: TOP, hp: 27, face: "angry", hitDelay: -0.293 },
  { x: 164, y: TOP, hp: 31 },
  { x: 370, y: TOP, hp: 8 },
  { x: 424, y: TOP, hp: 143, hitDelay: -0.51 },
  { x: 478, y: TOP, hp: 9 },
  { x: 159, y: FLOOR, hp: 6, face: "angry" },
  { x: 213, y: FLOOR, hp: 12 },
  { x: 267, y: FLOOR, hp: 19, hitDelay: -0.4 },
  { x: 527, y: FLOOR, hp: 34 },
  { x: 581, y: FLOOR, hp: 88, hitDelay: -0.618 },
  { x: 635, y: FLOOR, hp: 16 },
  // Links
  { x: -128, y: -84, hp: 1, face: "dizzy" },
  { x: -122, y: 72, hp: 13, face: "angry" },
  { x: -176, y: 72, hp: 9 },
  { x: -230, y: 72, hp: 8 },
  { x: -262, y: -96, hp: 24 },
  { x: -316, y: -96, hp: 19 },
  { x: -392, y: 34, hp: 64 },
  { x: -446, y: 34, hp: 58 },
  { x: -500, y: -140, hp: 7, face: "dizzy" },
  { x: -588, y: 66, hp: 32 },
  { x: -642, y: 66, hp: 11, face: "dizzy" },
  { x: -690, y: -90, hp: 240 },
  { x: -800, y: 20, hp: 4 },
  // Neben dem Titel, nur auf breiten Bildschirmen zu sehen
  { x: 338, y: -292, hp: 8 },
  { x: 392, y: -292, hp: 8 },
  { x: 540, y: -232, hp: 32 },
  { x: 520, y: -404, hp: 120 },
  { x: 700, y: -330, hp: 1250 },
  { x: 754, y: -120, hp: 512 },
  { x: 820, y: 60, hp: 10 },
  { x: -352, y: -262, hp: 4 },
  { x: -406, y: -262, hp: 6 },
  { x: -474, y: -390, hp: 34 },
  { x: -640, y: -262, hp: 78 },
  { x: -790, y: -380, hp: 22 },
];

const looseBalls: [number, number][] = [
  [-60, -118],
  [-66, 104],
  [-330, -10],
  [-566, -44],
  [-300, -190],
];

/** Das Spielfeld: füllt den Himmel im Kopf der Closer!-Seite. */
export function PlayField({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-900 -560 1800 690"
      role="img"
      aria-label="Closer! in action: a pink cannon in the middle fires balls that bounce between numbered blocks with grumpy faces"
      className={className}
    >
      <Cloud x={-160} y={-190} />
      <Cloud x={250} y={-30} k={0.9} />
      <Cloud x={-370} y={100} k={1.2} />
      <Cloud x={-560} y={-300} k={1.3} />
      <Cloud x={420} y={-470} k={1.1} />
      <Cloud x={600} y={-30} k={1.2} />
      <Cloud x={-840} y={-150} />
      <Cloud x={-90} y={60} k={0.7} />
      {blocks.map((block) => (
        <Block key={`${block.x}/${block.y}`} {...block} />
      ))}
      {looseBalls.map(([x, y]) => (
        <Ball key={`${x}/${y}`} x={x} y={y} />
      ))}
      <AimLine from={[0, 0]} to={[110, -93]} />
      {[
        [82, -69],
        [196, -20],
        [334, -17],
        [503, -26],
      ].map(([x, y], i) => (
        <g
          key={i}
          className="closer-shot"
          style={{ transform: `translate(${x}px, ${y}px)`, animationDelay: `${i * -0.725}s` }}
        >
          <Ball x={0} y={0} />
        </g>
      ))}
      <Cannon angle={-40.2} />
    </svg>
  );
}

/** Kleine Szene auf Himmel, z. B. für die Spielanleitung. */
export function SkyScene({
  viewBox,
  className,
  children,
}: {
  viewBox: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={`closer-sky overflow-visible ${className ?? ""}`}>
      {children}
    </svg>
  );
}

/** Schriftzug „Closer!“ wie im Hauptmenü des Spiels. */
export function CloserLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`closer-title inline-block leading-none whitespace-nowrap text-gold ${className}`}>Closer!</span>
  );
}

/** Hochformat-Bild für die Spielekachel auf der Startseite. */
export function CloserTileArt() {
  return (
    <div aria-hidden="true" className="closer-sky absolute inset-0">
      <svg
        viewBox="-130 -190 260 347"
        className="absolute inset-0 size-full transition-transform duration-300 group-hover:scale-[1.03]"
      >
        <Cloud x={-112} y={-52} />
        <Cloud x={70} y={-88} k={0.8} />
        <Cloud x={52} y={118} k={0.9} />
        <Block x={56} y={-34} hp={27} face="hit" />
        <Block x={110} y={-34} hp={31} lookAt={[0, 70]} />
        <Block x={-104} y={6} hp={8} face="dizzy" lookAt={[0, 70]} />
        <Block x={-84} y={124} hp={143} lookAt={[0, 70]} />
        <Block x={104} y={82} hp={9} face="angry" lookAt={[0, 70]} />
        <Ball x={-46} y={34} />
        <AimLine from={[0, 70]} to={[42, 1]} />
        <Cannon x={0} y={70} angle={-58.7} />
      </svg>
      <CloserLogo className="absolute top-[17%] left-1/2 -translate-x-1/2 text-[4.2rem]" />
    </div>
  );
}
