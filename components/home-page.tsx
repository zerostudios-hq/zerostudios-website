import Link from "next/link";
import { games } from "@/content/games";
import { studioContent } from "@/content/studio";
import { type Locale, routes } from "@/lib/routes";
import { EMAIL, SITE_URL } from "@/lib/site";
import { JsonLd } from "./json-ld";
import { LogoMark } from "./logo-mark";
import { StudioShell } from "./studio-shell";

/** Startseite von Zero Studios mit allen Spielen. */
export function HomePage({ locale }: { locale: Locale }) {
  const t = studioContent[locale];

  return (
    <StudioShell locale={locale} route="home">
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Zero Studios",
              url: SITE_URL,
              logo: `${SITE_URL}/icons/studio-apple.png`,
              email: EMAIL,
              description: t.about,
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: "Zero Studios",
              url: SITE_URL,
              inLanguage: ["de", "en"],
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ],
        }}
      />
      <main>
        {/* Hero: Zero Studios wie ein Startbildschirm. Flach, keine Effekte. */}
        <section className="border-b border-white/10 px-5 sm:px-8">
          <div className="mx-auto flex min-h-[calc(70svh-4rem)] max-w-4xl flex-col items-center justify-center py-14 text-center">
            <span className="grid size-24 rotate-[-6deg] place-items-center rounded-[1.75rem] bg-white shadow-[0_8px_0_var(--color-sun)] sm:size-28">
              <LogoMark className="size-16 sm:size-20" />
            </span>
            <h1 className="mt-10 font-game text-[clamp(3.5rem,15vw,7.5rem)] leading-none font-bold tracking-tight text-white [text-shadow:0_0.06em_0_var(--color-sun)]">
              Zero Studios
            </h1>
            <p className="mt-6 max-w-xl text-xl text-balance text-mist sm:text-2xl">{t.claim}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href="#games"
                className="rounded-md bg-sun px-6 py-3 font-semibold text-ink transition-colors hover:bg-white"
              >
                {t.ourGames}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="rounded-md border border-white/20 px-6 py-3 font-semibold transition-colors hover:bg-white/5"
              >
                {t.contact}
              </a>
            </div>
          </div>
        </section>

        <section
          id="games"
          aria-labelledby="games-title"
          className="mx-auto max-w-7xl scroll-mt-20 px-5 py-14 sm:px-8 sm:py-16"
        >
          <h2 id="games-title" className="text-center font-game text-4xl font-bold sm:text-5xl">
            {t.games}
          </h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-6">
            {games.map(({ name, route, info, comingSoon, Art }) => (
              <li key={name} className="w-full max-w-72">
                <Link href={routes[route][locale]} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl ring-1 ring-white/10 transition group-hover:ring-2 group-hover:ring-sun">
                    <Art />
                    {comingSoon && (
                      <span className="absolute top-3 left-3 border border-white/80 bg-black/85 px-2 py-1 text-[11px] font-bold tracking-wider uppercase">
                        {t.comingSoon}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 font-bold text-white group-hover:text-sun">{name}</p>
                  <p className="text-sm text-mist">{info}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </StudioShell>
  );
}
