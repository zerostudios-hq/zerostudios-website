import { cacheLife } from "next/cache";

export const EMAIL = "support@zerostudios.de";

// Jahr für das ©. Wird beim Build vorgerendert und täglich neu erzeugt,
// damit es nach Silvester ohne neuen Deploy stimmt.
export async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

// Die Rechtsseiten sind statische HTML-Dateien in public/. Deshalb normale <a>-Links,
// kein next/link. Die Pfade verlinkt die App Closer! fest: nie ändern.
export const legalLinks = [
  { href: "/de/impressum.html", label: "Impressum", lang: "de" },
  { href: "/de/datenschutz.html", label: "Datenschutz", lang: "de" },
  { href: "/en/imprint.html", label: "Imprint", lang: "en" },
  { href: "/en/privacy.html", label: "Privacy Policy", lang: "en" },
] as const;

/** Logo-Zeichen von Zero Studios: eine Null mit Schrägstrich. Für helle Flächen. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="9" y="5" width="14" height="22" rx="7" stroke="#2b2d42" strokeWidth="3.6" />
      <path d="M12.8 19.2 19.2 12.8" stroke="#ff5d8f" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}
