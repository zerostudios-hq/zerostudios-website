import type { ReactNode } from "react";
import Link from "next/link";
import { games } from "@/content/games";
import { studioContent } from "@/content/studio";
import { type Locale, type RouteKey, routes } from "@/lib/routes";
import { EMAIL, getCurrentYear } from "@/lib/site";
import { LanguageSwitcher } from "./language-switcher";
import { LogoMark } from "./logo-mark";

const footerHeading = "text-sm font-bold text-white";
const footerLink = "text-mist transition-colors hover:text-white";

function Brand() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-lg bg-white">
        <LogoMark className="size-6" />
      </span>
      <span className="font-game text-xl font-bold whitespace-nowrap text-white">Zero Studios</span>
    </span>
  );
}

/** Kopf- und Fußzeile aller Seiten von Zero Studios. */
export async function StudioShell({ locale, route, children }: { locale: Locale; route: RouteKey; children: ReactNode }) {
  const t = studioContent[locale];
  const year = await getCurrentYear();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-night">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
          <Link href={routes.home[locale]} aria-label={t.home}>
            <Brand />
          </Link>
          <div className="flex items-center gap-3">
            <nav aria-label={t.mainNav} className="hidden items-center gap-1 sm:flex">
              <Link
                href={`${routes.home[locale]}#games`}
                className="rounded-md px-3 py-2 text-[15px] font-semibold text-white/80 transition-colors hover:bg-white/5 hover:text-white"
              >
                {t.games}
              </Link>
              <a
                href={`mailto:${EMAIL}`}
                className="rounded-md px-3 py-2 text-[15px] font-semibold text-white/80 transition-colors hover:bg-white/5 hover:text-white"
              >
                {t.contact}
              </a>
            </nav>
            <LanguageSwitcher locale={locale} route={route} className="bg-white/10" />
          </div>
        </div>
      </header>

      {children}

      <footer className="bg-[#090b10]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-3 sm:px-8 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <Brand />
            <p className="mt-4 max-w-xs text-sm text-mist">{t.about}</p>
          </div>

          <div>
            <h2 className={footerHeading}>{t.games}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {games.map((game) => (
                <li key={game.name}>
                  <Link href={routes[game.route][locale]} className={footerLink}>
                    {game.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={footerHeading}>{t.contact}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={`mailto:${EMAIL}`} className={footerLink}>
                  {EMAIL}
                </a>
              </li>
              {games.map((game) => (
                <li key={game.name}>
                  <Link href={routes[game.support][locale]} className={footerLink}>
                    {game.name} Support
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={footerHeading}>{t.legal}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href={routes.imprint[locale]} className={footerLink}>
                  {t.imprint}
                </Link>
              </li>
              <li>
                <Link href={routes.privacy[locale]} className={footerLink}>
                  {t.privacy}
                </Link>
              </li>
              <li>
                <Link href={routes.sitemap[locale]} className={footerLink}>
                  {t.sitemap}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-mist sm:px-8">© {year} Zero Studios</p>
        </div>
      </footer>
    </>
  );
}
