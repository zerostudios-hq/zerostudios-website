import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { EMAIL, getCurrentYear, LogoMark } from "../shared";
import { CloserLogo, CloserScene } from "./art";

// Spielseite von Closer!: eigener, verspielter Look wie im Spiel.
// Icon, Apple-Icon und Vorschaubild liegen in diesem Ordner.

const description =
  "Closer! is a one-thumb arcade game by Zero Studios. Aim, and send your balls bouncing between the blocks before they reach you. Coming soon to the App Store.";

export const metadata: Metadata = {
  title: "Closer! – a game by Zero Studios",
  description,
  alternates: { canonical: "/closer" },
  openGraph: {
    type: "website",
    url: "/closer",
    siteName: "Zero Studios",
    title: "Closer!",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Closer!",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#5ec4f2",
};

const features = [
  { title: "One thumb is enough", text: "Drag to aim, firing is automatic. Drag further to aim finer." },
  {
    title: "Bounces are everything",
    text: "Hit the angle between a block and its lid and a single ball scores dozens of hits.",
  },
  {
    title: "Blocks merge",
    text: "The number shows how many hits a block still needs. Two blocks that get too close merge and add up their numbers. If one reaches the middle, it's over.",
  },
  {
    title: "Shoot the pickups",
    text: "Level for a denser stream of balls, Lightning, Hourglass and – rarely – the Raygun.",
    sprites: ["pickups/bolt", "pickups/hourglass", "pickups/ray"],
  },
  {
    title: "Collect balls",
    text: "Unlock new ball designs by playing, a few are for sale. Looks only, no advantage.",
    sprites: ["balls/classic", "balls/candy", "balls/lava", "balls/galaxy", "balls/rainbow"],
  },
  {
    title: "No ads, no account",
    text: "No tracking either. The only thing that goes online is your score, for the leaderboard.",
  },
];

const footerLink = "text-white/85 transition-colors hover:text-sun";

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

export default async function CloserPage() {
  const year = await getCurrentYear();

  return (
    <div className="font-game font-semibold text-ink">
      <main>
        <section className="relative isolate overflow-hidden bg-sky px-5 sm:px-8">
          <Cloud className="top-[12%] left-[4%] w-28 animate-drift opacity-90 sm:left-[8%] sm:w-44" />
          <Cloud className="top-[30%] right-[6%] hidden w-36 animate-drift opacity-80 [animation-delay:-6s] sm:block" />
          <Cloud className="bottom-[8%] left-[30%] w-20 animate-drift opacity-70 [animation-delay:-11s] sm:w-28" />

          <header className="mx-auto flex w-full max-w-6xl items-center justify-between py-4 sm:py-6">
            <Link href="/" className="chunky flex items-center gap-2 rounded-full bg-white py-1 pr-4 pl-1.5 font-bold">
              <LogoMark className="size-7" />
              Zero Studios
            </Link>
            <a href="/en/support.html" className="chunky rounded-full bg-white px-4 py-1.5 font-bold">
              Support
            </a>
          </header>

          <div className="mx-auto grid max-w-6xl items-center gap-10 pt-8 pb-20 sm:pb-28 lg:grid-cols-2 lg:pt-16">
            <div className="text-center lg:text-left">
              <h1>
                <CloserLogo className="text-[clamp(4.5rem,22vw,9.5rem)]" />
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-xl leading-relaxed lg:mx-0">
                You stand in the middle and the cannon fires on its own. You just aim – and send your balls
                bouncing between the blocks before they reach you.
              </p>
              {/* TODO: App-Store-Link und offizielles Badge, sobald Closer! live ist */}
              <p className="chunky mt-8 inline-block rounded-2xl bg-sun px-6 py-3 text-lg font-bold">
                Coming soon to the App Store
              </p>
            </div>
            <CloserScene className="mx-auto w-full max-w-md lg:max-w-xl" />
          </div>
        </section>

        <section aria-labelledby="features-title" className="border-t-[3px] border-ink bg-sun px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 id="features-title" className="text-4xl font-bold sm:text-5xl">
              How it plays
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <li key={feature.title} className="chunky-card flex flex-col rounded-3xl bg-white p-6">
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-ink/80">{feature.text}</p>
                  {feature.sprites && (
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {feature.sprites.map((sprite) => (
                        <Image
                          key={sprite}
                          src={`/games/closer/${sprite}.png`}
                          alt=""
                          width={56}
                          height={56}
                          className="size-14"
                        />
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t-[3px] border-ink bg-ink px-5 pt-14 pb-10 text-white sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 md:col-span-1">
            <CloserLogo className="text-5xl" />
            <p className="mt-4 text-white/70">
              A game by{" "}
              <Link href="/" className="text-white underline decoration-2 underline-offset-4 hover:text-sun">
                Zero Studios
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-sun">Help</h2>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="/en/support.html" className={footerLink}>
                  Support &amp; FAQ
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={footerLink}>
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href="/en/licenses.html" className={footerLink}>
                  Licenses
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-sun">Legal</h2>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="/en/privacy.html" className={footerLink}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/en/imprint.html" className={footerLink}>
                  Imprint
                </a>
              </li>
              <li>
                <a href="/de/datenschutz.html" hrefLang="de" lang="de" className={footerLink}>
                  Datenschutz
                </a>
              </li>
              <li>
                <a href="/de/impressum.html" hrefLang="de" lang="de" className={footerLink}>
                  Impressum
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-6xl border-t-2 border-white/10 pt-6 text-sm text-white/50">
          © {year} Zero Studios
        </p>
      </footer>
    </div>
  );
}
