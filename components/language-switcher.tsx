import Link from "next/link";
import { type Locale, locales, type RouteKey, routes } from "@/lib/routes";

const names = { de: "Deutsch", en: "English" } as const;

/** DE/EN: führt auf dieselbe Seite in der anderen Sprache. Reine Links, es wird nichts gespeichert. */
export function LanguageSwitcher({ locale, route, className = "" }: { locale: Locale; route: RouteKey; className?: string }) {
  return (
    <nav aria-label={locale === "de" ? "Sprache" : "Language"} className={`flex rounded-lg p-1 text-sm font-bold ${className}`}>
      {locales.map((l) => (
        <Link
          key={l}
          href={routes[route][l]}
          hrefLang={l}
          lang={l}
          aria-label={names[l]}
          aria-current={l === locale ? "page" : undefined}
          className="grid min-h-8 min-w-10 place-items-center rounded-md text-white/75 uppercase transition-colors hover:text-white aria-[current]:bg-white aria-[current]:text-ink"
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}
