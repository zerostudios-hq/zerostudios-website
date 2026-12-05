import Image from "next/image";
import { cacheLife } from "next/cache";

const EMAIL = "support@zerostudios.de";

// Jahr für das ©. Wird beim Build vorgerendert und täglich neu erzeugt,
// damit es nach Silvester ohne neuen Deploy stimmt.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

// Die Rechtsseiten sind statische HTML-Dateien in public/. Deshalb normale <a>-Links,
// kein next/link. Die Pfade verlinkt die App Closer! fest: nie ändern.
const legalLinks = [
  { href: "/de/impressum.html", label: "Impressum", lang: "de" },
  { href: "/de/datenschutz.html", label: "Datenschutz", lang: "de" },
  { href: "/en/imprint.html", label: "Imprint", lang: "en" },
  { href: "/en/privacy.html", label: "Privacy Policy", lang: "en" },
] as const;

const navLink =
  "rounded-full px-3 py-2 text-xs font-bold tracking-[0.16em] text-white/70 uppercase transition-colors hover:text-white";
const footerHeading = "text-xs font-bold tracking-[0.22em] text-white/40 uppercase";
const footerLink = "text-white/75 transition-colors hover:text-sky";

/** Logo-Zeichen: eine schmale Null mit Schrägstrich. */
function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="7.5" y="3.5" width="17" height="25" rx="8.5" stroke="currentColor" strokeWidth="3.5" />
      <path d="M12 20 20 12" stroke="var(--color-sky)" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-7 shrink-0" />
      <span className="text-sm font-extrabold tracking-[0.22em] uppercase">Zero Studios</span>
    </span>
  );
}

export default async function Home() {
  const year = await getCurrentYear();

  return (
    <>
      <header className="fixed inset-x-3 top-3 z-50">
        <nav
          aria-label="Main"
          className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-night/60 pr-2 pl-4 shadow-lg shadow-black/20 backdrop-blur-xl sm:pl-5"
        >
          <a href="#top" aria-label="Zero Studios, back to top">
            <Wordmark />
          </a>
          <div className="flex items-center gap-1">
            <a href="#games" className={`${navLink} hidden sm:block`}>
              Games
            </a>
            <a href="/en/support.html" className={`${navLink} hidden sm:block`}>
              Support
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="ml-1 rounded-xl border border-white/20 px-4 py-2 text-xs font-bold tracking-[0.16em] uppercase transition-colors hover:border-white hover:bg-white hover:text-night"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero-bg relative isolate flex min-h-svh items-end overflow-hidden px-6 pt-32 pb-16 sm:px-10 sm:pb-24">
          <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
          <LogoMark className="pointer-events-none absolute top-[38%] -right-[30vw] -z-10 h-[120vw] w-[120vw] -translate-y-1/2 text-white opacity-[0.06] sm:-right-[12vw] sm:h-[72vw] sm:w-[72vw] lg:top-1/2 lg:right-[-6rem] lg:h-[54rem] lg:w-[54rem]" />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-b from-transparent to-night"
          />

          <div className="mx-auto w-full max-w-6xl">
            <p className="animate-rise text-xs font-bold tracking-[0.25em] text-sky uppercase">
              Indie game studio · Germany
            </p>
            <h1 className="mt-5 animate-rise text-[clamp(2.75rem,8.5vw,6.25rem)] leading-[0.95] font-black tracking-[-0.035em] [animation-delay:80ms]">
              Small studio.
              <br />
              <span className="text-gradient">Snappy mobile games.</span>
            </h1>
            <p className="mt-6 max-w-2xl animate-rise text-lg text-white/70 [animation-delay:160ms] sm:text-xl">
              We make bite-sized games for your phone. Our first one is almost here.
            </p>
            <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
              <a
                href="#games"
                className="rounded-full bg-sun px-6 py-3.5 font-bold text-ink transition-colors hover:bg-white"
              >
                Meet Closer!
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="rounded-full border border-white/30 px-6 py-3.5 font-bold transition-colors hover:border-white hover:bg-white/10"
              >
                Get in touch
              </a>
            </div>
          </div>
        </section>

        <section
          id="games"
          aria-labelledby="games-title"
          className="scroll-mt-20 px-6 pt-12 pb-24 sm:px-10 sm:pt-16 sm:pb-32"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center gap-6">
              <h2 id="games-title" className="text-3xl font-black tracking-tight uppercase sm:text-4xl">
                Games
              </h2>
              <div aria-hidden="true" className="h-px flex-1 bg-white/10" />
            </div>

            {/* TODO: App-Store-Link und offizielles Badge, sobald Closer! live ist */}
            <article className="group mt-8 grid overflow-hidden rounded-3xl border border-white/10 bg-deep md:grid-cols-2">
              <div className="closer-art relative flex aspect-[4/3] items-center justify-center md:aspect-auto md:min-h-[28rem]">
                <span className="absolute top-4 left-4 rounded-md bg-night px-2.5 py-1 text-[11px] font-bold tracking-[0.18em] uppercase">
                  Coming soon
                </span>
                <Image
                  src="/closer-icon.png"
                  alt="Closer! app icon"
                  width={224}
                  height={224}
                  className="w-[42%] max-w-56 -rotate-6 rounded-[22%] shadow-2xl shadow-[#0b3a6b]/50 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-0"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <p className="text-xs font-bold tracking-[0.22em] text-sky uppercase">Arcade · iOS</p>
                <h3 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Closer!</h3>
                <p className="mt-4 text-white/70 sm:text-lg">
                  You stand in the middle and the cannon fires on its own. You just aim and send your
                  balls bouncing between the blocks before they reach you.
                </p>
                <p className="mt-7 inline-flex w-fit items-center gap-2.5 rounded-full bg-white/10 px-4 py-2 text-sm font-bold">
                  <span aria-hidden="true" className="size-2 rounded-full bg-sun" />
                  Coming soon to the App Store
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
                  <li>
                    <a href="/en/support.html" className={footerLink}>
                      Support
                    </a>
                  </li>
                  <li>
                    <a href="/en/privacy.html" className={footerLink}>
                      Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#05070d] px-6 pt-16 pb-10 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 md:col-span-1">
            <a href="#top" aria-label="Zero Studios, back to top" className="inline-block">
              <Wordmark />
            </a>
            <p className="mt-4 max-w-xs text-white/60">
              Zero Studios is an independent mobile game studio from Germany.
            </p>
          </div>

          <div>
            <h2 className={footerHeading}>Contact</h2>
            <ul className="mt-4 space-y-2.5">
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
            <ul className="mt-4 space-y-2.5">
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

        <p className="mx-auto mt-14 max-w-6xl border-t border-white/10 pt-6 text-sm text-white/40">
          © {year} Zero Studios
        </p>
      </footer>
    </>
  );
}
