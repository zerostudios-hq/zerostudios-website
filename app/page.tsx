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

const footerLink = "text-white/85 transition-colors hover:text-sun";
const textLink = "underline decoration-[3px] underline-offset-4 transition-colors hover:text-pink";

/** Logo: eine Null mit Schrägstrich auf einem weißen Plättchen. */
function LogoTile({ className = "" }: { className?: string }) {
  return (
    <span className={`chunky grid size-11 place-items-center rounded-xl bg-white ${className}`}>
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-7 text-ink">
        <rect x="9" y="5" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="3.6" />
        <path d="M12.8 19.2 19.2 12.8" stroke="var(--color-pink)" strokeWidth="3.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 60" aria-hidden="true" className={`pointer-events-none absolute -z-10 ${className}`}>
      <g fill="#fff">
        <circle cx="32" cy="38" r="18" />
        <circle cx="60" cy="28" r="24" />
        <circle cx="88" cy="38" r="18" />
        <rect x="32" y="36" width="56" height="20" />
      </g>
    </svg>
  );
}

export default async function Home() {
  const year = await getCurrentYear();

  return (
    <>
      <main id="top">
        <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-sky px-5 sm:px-8">
          <Cloud className="top-[14%] left-[4%] w-28 animate-drift opacity-90 sm:left-[8%] sm:w-44" />
          <Cloud className="top-[26%] right-[-4%] w-24 animate-drift opacity-80 [animation-delay:-6s] sm:right-[9%] sm:w-36" />
          <Cloud className="bottom-[10%] left-[18%] w-20 animate-drift opacity-70 [animation-delay:-11s] sm:bottom-[14%] sm:w-28" />

          <header className="mx-auto flex w-full max-w-6xl items-center justify-between py-4 sm:py-6">
            <a href="#top" aria-label="Zero Studios">
              <LogoTile />
            </a>
            <nav aria-label="Main" className="flex gap-2.5">
              <a href="#games" className="chunky hidden rounded-full bg-white px-4 py-1.5 font-bold sm:block">
                Games
              </a>
              <a href="/en/support.html" className="chunky rounded-full bg-white px-4 py-1.5 font-bold">
                Support
              </a>
            </nav>
          </header>

          <div className="flex flex-1 flex-col items-center justify-center pt-6 pb-20 text-center">
            <h1 className="wordmark text-[clamp(4rem,19vw,10rem)] leading-[0.95] font-bold tracking-tight text-balance">
              Zero Studios
            </h1>
            <p className="mt-7 text-xl sm:text-2xl lg:text-[1.75rem]">Small studio. Snappy mobile games.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href="#games" className="chunky rounded-2xl bg-sun px-6 py-3 text-lg font-bold">
                Meet Closer!
              </a>
              <a href={`mailto:${EMAIL}`} className="chunky rounded-2xl bg-white px-6 py-3 text-lg font-bold">
                Say hello
              </a>
            </div>
          </div>
        </section>

        <section
          id="games"
          aria-labelledby="games-title"
          className="border-t-[3px] border-ink bg-sun px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-5xl">
            <h2 id="games-title" className="text-4xl font-bold sm:text-5xl">
              Our games
            </h2>

            {/* TODO: App-Store-Link und offizielles Badge, sobald Closer! live ist */}
            <article className="chunky-card mt-8 grid overflow-hidden rounded-[28px] bg-white md:grid-cols-[5fr_6fr]">
              <div className="relative flex items-center justify-center border-b-[3px] border-ink bg-sky px-8 py-12 sm:py-16 md:border-r-[3px] md:border-b-0">
                <Image
                  src="/closer-icon.png"
                  alt="Closer! app icon"
                  width={208}
                  height={208}
                  className="w-36 -rotate-6 rounded-[22%] border-[3px] border-ink shadow-[0_8px_0_var(--color-ink)] sm:w-52"
                />
                <span className="absolute top-4 right-4 rotate-6 rounded-xl border-[3px] border-ink bg-sun px-3 py-1 text-sm font-bold shadow-[0_4px_0_var(--color-ink)] sm:top-6 sm:right-6">
                  Soon!
                </span>
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="text-ink/60">Our first game</p>
                <h3 className="text-4xl font-bold sm:text-5xl">Closer!</h3>
                <p className="mt-4 text-lg leading-relaxed text-ink/80">
                  You stand in the middle and the cannon fires on its own. You just aim and send your
                  balls bouncing between the blocks before they reach you.
                </p>
                <p className="mt-6 w-fit rounded-full border-[3px] border-ink bg-cream px-4 py-1.5 font-bold">
                  Coming soon to the App Store
                </p>
                <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-bold">
                  <a href="/en/support.html" className={textLink}>
                    Support
                  </a>
                  <a href="/en/privacy.html" className={textLink}>
                    Privacy Policy
                  </a>
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="border-t-[3px] border-ink bg-ink px-5 pt-14 pb-10 text-white sm:px-8">
        <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 md:col-span-1">
            <a href="#top" className="inline-flex items-center gap-3 text-3xl font-bold text-white">
              <LogoTile />
              Zero Studios
            </a>
            <p className="mt-4 max-w-xs text-white/70">
              Zero Studios is an independent mobile game studio from Germany.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-sun">Contact</h2>
            <ul className="mt-3 space-y-2">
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
            <h2 className="text-lg font-bold text-sun">Legal</h2>
            <ul className="mt-3 space-y-2">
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

        <p className="mx-auto mt-12 max-w-5xl border-t-2 border-white/10 pt-6 text-sm text-white/50">
          © {year} Zero Studios
        </p>
      </footer>
    </>
  );
}
