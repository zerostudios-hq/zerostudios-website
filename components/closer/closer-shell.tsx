import type { ReactNode } from "react";
import Link from "next/link";
import { closerContent } from "@/content/closer";
import { type Locale, type RouteKey, routes } from "@/lib/routes";
import { EMAIL, getCurrentYear } from "@/lib/site";
import { Breadcrumbs } from "../json-ld";
import { LanguageSwitcher } from "../language-switcher";
import { LogoMark } from "../logo-mark";
import { CloserLogo } from "./art";

const footerLink = "text-soft/85 transition-colors hover:text-gold";

/** Kopf der Closer!-Startseite: Studio, Sprache, Support. */
export function CloserHeader({ locale, route }: { locale: Locale; route: RouteKey }) {
  return (
    <header className="flex items-start justify-between gap-3 pt-4 sm:pt-6">
      <Link
        href={routes.home[locale]}
        className="ml-4 flex items-center gap-2.5 rounded-lg bg-navy/75 py-1.5 pr-4 pl-1.5 transition-colors hover:bg-navy sm:ml-8"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-md bg-white">
          <LogoMark className="size-7" />
        </span>
        <span className="font-title leading-tight whitespace-nowrap">
          <span className="block text-sm text-sky-label">{closerContent[locale].by}</span>
          <span className="block text-lg text-white">Zero Studios</span>
        </span>
      </Link>
      <div className="flex flex-col-reverse items-end gap-4 sm:flex-row sm:items-center">
        <LanguageSwitcher locale={locale} route={route} className="mr-4 bg-navy/75 sm:mr-0" />
        <Link href={routes.closerSupport[locale]} className="slab slab-gray rounded-r-none! px-6 py-3 font-title text-lg">
          Support
        </Link>
      </div>
    </header>
  );
}

export async function CloserFooter({ locale }: { locale: Locale }) {
  const t = closerContent[locale];
  const year = await getCurrentYear();

  return (
    <footer className="bg-navy-deep px-5 pt-14 pb-10 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
        <div className="sm:col-span-2 md:col-span-1">
          <CloserLogo className="text-5xl" />
          <p className="mt-4 text-soft/75">
            {t.by}{" "}
            <Link
              href={routes.home[locale]}
              className="text-white underline decoration-2 underline-offset-4 hover:text-gold"
            >
              Zero Studios
            </Link>
          </p>
        </div>

        <div>
          <h2 className="font-title text-xl text-white">{t.footer.help}</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href={routes.closerSupport[locale]} className={footerLink}>
                {t.footer.support}
              </Link>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={footerLink}>
                {EMAIL}
              </a>
            </li>
            <li>
              <Link href={routes.closerLicenses[locale]} className={footerLink}>
                {t.footer.licenses}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-title text-xl text-white">{t.footer.legal}</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href={routes.closerPrivacy[locale]} className={footerLink}>
                {t.footer.privacy}
              </Link>
            </li>
            <li>
              <Link href={routes.imprint[locale]} className={footerLink}>
                {t.footer.imprint}
              </Link>
            </li>
            <li>
              <Link href={routes.sitemap[locale]} className={footerLink}>
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-12 max-w-6xl border-t-2 border-white/10 pt-6 text-sm text-soft/60">© {year} Zero Studios</p>
    </footer>
  );
}

const subpageNames = {
  closerSupport: "support",
  closerPrivacy: "privacy",
  closerLicenses: "licenses",
} as const;

/** Unterseiten von Closer!: schmale Kopfzeile, Text, Fußzeile. */
export function CloserSubpage({ locale, route, children }: { locale: Locale; route: keyof typeof subpageNames; children: ReactNode }) {
  const name = closerContent[locale].footer[subpageNames[route]];
  return (
    <div className="flex min-h-svh flex-col bg-navy font-game font-semibold text-soft">
      <Breadcrumbs locale={locale} trail={[["Closer!", "closer"], [name, route]]} />
      <header className="closer-sky border-b-4 border-[#0b1220]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href={routes.closer[locale]}>
            <CloserLogo className="text-5xl" />
          </Link>
          <LanguageSwitcher locale={locale} route={route} className="bg-navy/75" />
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl grow px-5 py-12 sm:px-8 sm:py-16">{children}</main>
      <CloserFooter locale={locale} />
    </div>
  );
}
