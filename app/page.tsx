import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import { CloserLogo, CloserScene, CloserTileArt } from "./closer/art";
import { EMAIL, getCurrentYear, legalLinks, LogoMark } from "./shared";

// Startseite von Zero Studios. Jedes Spiel hat eine eigene Seite mit eigenem Look
// (z. B. app/closer/) und erscheint hier als Kachel. Neues Spiel: Eintrag in `games` ergänzen.
type Game = {
  name: string;
  href: string;
  info: string;
  badge?: string;
  Art: ComponentType;
};

const games: Game[] = [
  { name: "Closer!", href: "/closer", info: "Arcade · iPhone", badge: "Coming soon", Art: CloserTileArt },
];

const navLink =
  "hidden rounded-md px-3 py-2 text-[15px] font-semibold text-white/80 transition-colors hover:bg-white/5 hover:text-white sm:block";
const footerHeading = "text-sm font-bold text-white";
const footerLink = "text-mist transition-colors hover:text-white";

function Brand() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-lg bg-white">
        <LogoMark className="size-6" />
      </span>
      <span className="font-game text-xl font-bold text-white">Zero Studios</span>
    </span>
  );
}

export default async function Home() {
  const year = await getCurrentYear();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-night">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Zero Studios home">
            <Brand />
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1">
            <a href="#games" className={navLink}>
              Games
            </a>
            <a href="/en/support.html" className={navLink}>
              Support
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="ml-2 rounded-md bg-white px-4 py-2 text-[15px] font-semibold text-night transition-colors hover:bg-sun"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <h1 className="sr-only">Zero Studios</h1>

        {/* Aufmacher: das aktuelle Spiel groß */}
        <section aria-labelledby="featured-title" className="mx-auto max-w-7xl px-3 pt-3 sm:px-8 sm:pt-6">
          <div className="relative isolate overflow-hidden rounded-2xl">
            <Image
              src="/games/closer/sky.png"
              alt=""
              fill
              priority
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="-z-10 object-cover object-[50%_20%]"
            />
            <div className="grid items-center gap-6 px-6 pt-10 pb-12 sm:px-12 lg:min-h-[34rem] lg:grid-cols-[1fr_1.15fr] lg:py-14">
              <CloserScene className="mx-auto w-full max-w-sm lg:order-2 lg:max-w-none" />
              <div className="text-center text-ink lg:text-left">
                <p className="font-game text-lg font-bold">Our first game</p>
                <h2 id="featured-title" className="mt-1">
                  <CloserLogo className="text-[clamp(4rem,16vw,7.5rem)]" />
                </h2>
                <p className="mx-auto mt-5 max-w-md text-lg font-medium lg:mx-0">
                  A one-thumb arcade game for iPhone. Aim, bounce, and keep the blocks away from the middle.
                  Coming soon to the App Store.
                </p>
                <Link
                  href="/closer"
                  className="mt-8 inline-block rounded-md bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-night"
                >
                  Discover Closer!
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section
          id="games"
          aria-labelledby="games-title"
          className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20"
        >
          <h2 id="games-title" className="text-2xl font-extrabold tracking-wide uppercase sm:text-3xl">
            Games
          </h2>
          <ul className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-6">
            {games.map(({ name, href, info, badge, Art }) => (
              <li key={href}>
                <Link href={href} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl ring-1 ring-white/10 transition group-hover:ring-2 group-hover:ring-sun">
                    <Art />
                    {badge && (
                      <span className="absolute top-3 left-3 border border-white/80 bg-black/85 px-2 py-1 text-[11px] font-bold tracking-wider uppercase">
                        {badge}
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

        <section aria-labelledby="support-title" className="border-y border-white/10 bg-panel">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="support-title" className="text-2xl font-extrabold sm:text-3xl">
                Need help with a game?
              </h2>
              <p className="mt-2 max-w-xl text-mist">
                Purchases, bugs or questions: check the answers to common questions or write to us.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/en/support.html"
                className="rounded-md bg-sun px-5 py-3 font-semibold text-ink transition-colors hover:bg-white"
              >
                Support &amp; FAQ
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="rounded-md border border-white/20 px-5 py-3 font-semibold transition-colors hover:bg-white/5"
              >
                {EMAIL}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#090b10]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-3 sm:px-8 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <Brand />
            <p className="mt-4 max-w-xs text-sm text-mist">
              Zero Studios is an independent mobile game studio from Germany.
            </p>
          </div>

          <div>
            <h2 className={footerHeading}>Games</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {games.map((game) => (
                <li key={game.href}>
                  <Link href={game.href} className={footerLink}>
                    {game.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={footerHeading}>Contact</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={`mailto:${EMAIL}`} className={footerLink}>
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href="/en/support.html" className={footerLink}>
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={footerHeading}>Legal</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} hrefLang={link.lang} lang={link.lang} className={footerLink}>
                    {link.label}
                  </a>
                </li>
              ))}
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
