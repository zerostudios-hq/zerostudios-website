import Link from "next/link";
import { sitemapContent } from "@/content/sitemap";
import { studioContent } from "@/content/studio";
import { type Locale, locales, routes } from "@/lib/routes";
import { Breadcrumbs } from "./json-ld";
import { StudioShell } from "./studio-shell";

const link = "text-[#0b5fae] underline-offset-2 hover:underline";
const languages = { de: "Deutsch", en: "English" };

/** Sichtbare Sitemap: alle Seiten als schlichte Linklisten in Spalten. Die Fassung für Suchmaschinen ist /sitemap.xml. */
export function SitemapPage({ locale }: { locale: Locale }) {
  const title = `Zero Studios ${studioContent[locale].sitemap}`;
  const [studio, ...games] = sitemapContent(locale);

  const group = ({ title, links }: (typeof studio.groups)[number]) => (
    <div key={title} className="mb-8 break-inside-avoid">
      <h3 className="font-semibold text-[#1d1d1f]">{title}</h3>
      <ul className="mt-2 space-y-1.5">
        {links.map(({ label, route, hash }) => (
          <li key={label}>
            <Link href={hash ? `${routes[route][locale]}#${hash}` : routes[route][locale]} className={link}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <StudioShell locale={locale} route="sitemap">
      <Breadcrumbs locale={locale} trail={[[studioContent[locale].sitemap, "sitemap"]]} />
      <main className="bg-white px-5 pb-12 text-[17px] text-[#1d1d1f] sm:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="border-b border-[#d2d2d7] py-5 text-xl font-semibold">{title}</h1>

          <section aria-labelledby="sitemap-studio" className="pt-12">
            <h2 id="sitemap-studio" className="sr-only">
              {studio.title}
            </h2>
            <div className="gap-8 sm:columns-2 lg:columns-3">
              {studio.groups.map(group)}
              <div className="mb-8 break-inside-avoid">
                <h3 className="font-semibold">{locale === "de" ? "Sprachen" : "Languages"}</h3>
                <ul className="mt-2 space-y-1.5">
                  {locales.map((l) => (
                    <li key={l}>
                      <Link href={routes.sitemap[l]} hrefLang={l} lang={l} className={link}>
                        {languages[l]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {games.map((game) => (
            <section key={game.title} className="border-t border-[#d2d2d7] pt-10">
              <h2 className="text-[32px] leading-tight font-semibold">
                <Link href={routes[game.route][locale]} className="hover:underline">
                  {game.title}
                </Link>
              </h2>
              <div className="mt-7 gap-8 sm:columns-2 lg:columns-3">{game.groups.map(group)}</div>
            </section>
          ))}
        </div>
      </main>
    </StudioShell>
  );
}
