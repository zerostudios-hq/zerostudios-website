import Image from "next/image";

// Grafik von Closer!, genutzt auf der Spielseite und als Kachel auf der Startseite.
// Die Szene stammt von der ursprünglichen Closer!-Webseite, Himmel, Bälle und Pickups aus dem Spiel.

/** Spielszene: Kanone in der Mitte, Blöcke mit Zahlen, Bälle dazwischen. */
export function CloserScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 220"
      role="img"
      aria-label="Closer!: cannon in the middle, colourful numbered blocks, balls bouncing between them"
      className={className}
    >
      <g stroke="#2b2d42" strokeWidth="4" strokeLinejoin="round">
        <rect x="28" y="22" width="70" height="70" rx="17" fill="#ff8a3d" />
        <rect x="28" y="78" width="70" height="14" rx="7" fill="#d9661e" stroke="none" />
        <rect x="262" y="34" width="70" height="70" rx="17" fill="#ffd23f" />
        <rect x="262" y="90" width="70" height="14" rx="7" fill="#e0a800" stroke="none" />
        <rect x="150" y="6" width="62" height="62" rx="15" fill="#b072ff" />
        <circle cx="180" cy="168" r="30" fill="#ff5d8f" />
        <rect x="172" y="104" width="16" height="44" rx="8" fill="#fff" transform="rotate(-28 180 168)" />
        <circle cx="132" cy="120" r="8" fill="#fff" />
        <circle cx="104" cy="74" r="8" fill="#fff" />
        <circle cx="214" cy="96" r="8" fill="#fff" />
      </g>
      <g
        fill="#fff"
        stroke="#2b2d42"
        strokeWidth="4"
        paintOrder="stroke"
        fontWeight="700"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-fredoka-file), sans-serif" }}
      >
        <text x="63" y="66" fontSize="26">
          27
        </text>
        <text x="297" y="78" fontSize="26">
          9
        </text>
        <text x="181" y="46" fontSize="22">
          143
        </text>
      </g>
      <circle cx="180" cy="168" r="44" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="6 7" />
    </svg>
  );
}

/** Schriftzug „Closer!“: weiß mit Tinten-Kontur, wie das Logo im Spiel. */
export function CloserLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`wordmark font-game leading-none font-bold tracking-tight whitespace-nowrap ${className}`}>
      Closer!
    </span>
  );
}

/** Hochformat-Bild für die Spielekachel auf der Startseite. */
export function CloserTileArt() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <Image
        src="/games/closer/sky.png"
        alt=""
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <CloserScene className="absolute top-[13%] left-1/2 w-[88%] -translate-x-1/2" />
      <CloserLogo className="absolute bottom-[9%] left-1/2 -translate-x-1/2 text-[3.4rem]" />
    </div>
  );
}
