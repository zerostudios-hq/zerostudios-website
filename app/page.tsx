import Image from "next/image";
import Link from "next/link";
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

const footerLink = "text-white/80 underline-offset-4 transition-colors hover:text-sun hover:underline";
const footerHeading = "text-sm font-bold uppercase tracking-[0.18em] text-sun";

export default async function Home() {
  const year = await getCurrentYear();

  return (
    <>
      <main className="flex min-h-svh flex-col items-center justify-center bg-sky px-6 py-16 text-center">
        <h1 className="wordmark text-[clamp(4rem,19vw,9.5rem)] leading-[0.95] font-bold tracking-tight text-balance">
          Zero Studios
        </h1>
        <p className="mt-7 text-xl text-ink sm:text-2xl lg:text-[1.75rem]">Small studio. Snappy mobile games.</p>

        {/* TODO: App-Store-Link und offizielles Badge, sobald Closer! live ist */}
        <section
          aria-labelledby="closer-title"
          className="chunky mt-10 flex items-center gap-4 rounded-3xl bg-white py-3 pr-5 pl-3 text-left"
        >
          <Image
            src="/closer-icon.png"
            alt="Closer! app icon"
            width={72}
            height={72}
            className="size-16 shrink-0 rounded-[22%] sm:size-[72px]"
          />
          <div>
            <p className="text-xs tracking-[0.16em] text-ink/60 uppercase">Our first game</p>
            <h2 id="closer-title" className="text-2xl leading-tight font-bold">
              Closer!
            </h2>
            <p className="mt-1 inline-block rounded-full bg-sun px-2.5 py-0.5 text-sm font-bold">
              Coming soon to the App Store
            </p>
          </div>
        </section>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${EMAIL}`} className="chunky rounded-full bg-sun px-5 py-2 font-bold">
            Say hello
          </a>
          <a href="/en/support.html" className="chunky rounded-full bg-white px-5 py-2 font-bold">
            Support
          </a>
        </div>
      </main>

      <footer className="bg-night px-6 pt-14 pb-10 text-white">
        <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 md:col-span-1">
            <Link href="/" className="text-3xl font-bold text-white">
              Zero Studios
            </Link>
            <p className="mt-3 max-w-xs text-white/70">
              Zero Studios is an independent mobile game studio from Germany.
            </p>
          </div>

          <div>
            <h2 className={footerHeading}>Contact</h2>
            <ul className="mt-4 space-y-2">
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
            <ul className="mt-4 space-y-2">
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

        <p className="mx-auto mt-12 max-w-5xl border-t border-white/10 pt-6 text-sm text-white/50">
          © {year} Zero Studios
        </p>
      </footer>
    </>
  );
}
