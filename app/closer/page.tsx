import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { EMAIL, getCurrentYear, LogoMark } from "../shared";
import { AimLine, Ball, Block, Cannon, Cloud, CloserLogo, PlayField, SkyScene } from "./art";

// Spielseite von Closer!, aufgebaut wie das Hauptmenü im Spiel: Himmel mit Titel und
// Spielfeld, darunter die dunkle Leiste mit Knöpfen. Stile: globals.css, Abschnitt „Closer!“.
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

const menu = [
  { href: "#pickups", label: "Pickups", image: "pickups/bolt" },
  { href: "#balls", label: "Balls", image: "balls/lava" },
  { href: "#upgrades", label: "Upgrades", image: "upgrades/rapid" },
];

const steps = [
  {
    title: "Aim with one thumb",
    text: "The cannon fires on its own, you just pick the angle. Drag further out to aim finer.",
    scene: (
      <SkyScene viewBox="-60 -62 120 104" className="aspect-[2/1] w-full sm:aspect-auto">
        <AimLine from={[0, 14]} to={[42, -42]} />
        <Ball x={-34} y={-30} />
        <Cannon x={0} y={14} angle={-53} />
      </SkyScene>
    ),
  },
  {
    title: "Make it bounce",
    text: "Balls bounce off the blocks and keep going. Find the gap between two rows and a single ball hits dozens of times.",
    scene: (
      <SkyScene viewBox="-60 -52 120 104" className="aspect-[2/1] w-full sm:aspect-auto">
        <path d="M-52 18-26 -9 0 9 26 -9 52 18" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
        <Block x={-27} y={-44} hp={27} lookAt={[0, 40]} />
        <Block x={27} y={-44} hp={9} face="hit" />
        <Block x={0} y={44} hp={16} lookAt={[0, -60]} />
        <Ball x={26} y={-9} />
      </SkyScene>
    ),
  },
  {
    title: "Don't let them merge",
    text: "The number is how many hits a block can take. Blocks that get too close merge and add up. If one reaches your base, the run is over.",
    scene: (
      <SkyScene viewBox="-60 -52 120 104" className="aspect-[2/1] w-full sm:aspect-auto">
        <Cloud x={-50} y={30} k={0.7} />
        <Block x={-25} y={0} hp={34} lookAt={[60, 10]} />
        <Block x={25} y={0} hp={24} lookAt={[-60, 10]} />
      </SkyScene>
    ),
  },
];

const pickups = [
  { image: "ball", name: "Level", text: "A denser stream of balls" },
  { image: "bolt", name: "Lightning", text: "Strikes the nearest blocks" },
  { image: "hourglass", name: "Hourglass", text: "Freezes everything for a moment" },
  { image: "ray", name: "Raygun", text: "Rare: bouncing energy shots" },
];

const balls = [
  { id: "lava", name: "Lava" },
  { id: "ice", name: "Ice" },
  { id: "diamond", name: "Diamond" },
  { id: "supernova", name: "Supernova" },
  { id: "blackhole", name: "Black Hole" },
  { id: "galaxy", name: "Galaxy" },
  { id: "rainbow", name: "Rainbow" },
  { id: "neon", name: "Neon" },
];

const upgrades = [
  { image: "rapid", name: "Rapid Fire", text: "Shoots more balls per second" },
  { image: "heavy", name: "Heavy Ball", text: "Some balls hit twice as hard" },
  { image: "blast", name: "Chain Blast", text: "Destroyed blocks damage their neighbors" },
  { image: "frost", name: "Frost Ring", text: "Blocks near the base move slower" },
  { image: "shield", name: "Shield", text: "Blocks one deadly hit per run" },
  { image: "coins", name: "Coin Rush", text: "More coins from every run" },
];

const dailyRules = [
  { image: "pickups/bolt", name: "Thunderstorm" },
  { image: "upgrades/frost", name: "Ice Age" },
  { image: "pickups/ray", name: "Raygun Day" },
  { image: "rules/rush", name: "Express" },
  { image: "rules/heavy", name: "Heavyweight" },
  { image: "rules/twins", name: "Pincer" },
];

const sectionTitle = "closer-title text-5xl leading-none text-white sm:text-6xl";
const cardTitle = "font-title text-2xl leading-tight text-white";
const footerLink = "text-soft/85 transition-colors hover:text-gold";

function Sprite({ image, size, className }: { image: string; size: number; className?: string }) {
  return <Image src={`/games/closer/${image}.webp`} alt="" width={size} height={size} className={className} />;
}

export default async function CloserPage() {
  const year = await getCurrentYear();

  return (
    <div className="bg-navy font-game font-semibold text-soft">
      <main>
        {/* Hauptmenü */}
        <section className="closer-sky relative isolate overflow-hidden">
          <PlayField className="absolute bottom-0 left-1/2 -z-10 w-[1800px] max-w-none -translate-x-1/2 lg:w-[2070px]" />

          <header className="flex items-start justify-between pt-4 sm:pt-6">
            <Link
              href="/"
              className="ml-4 flex items-center gap-2.5 rounded-lg bg-navy/75 py-1.5 pr-5 pl-1.5 transition-colors hover:bg-navy sm:ml-8"
            >
              <span className="grid size-10 place-items-center rounded-md bg-white">
                <LogoMark className="size-7" />
              </span>
              <span className="font-title leading-tight">
                <span className="block text-sm text-sky-label">A game by</span>
                <span className="block text-lg text-white">Zero Studios</span>
              </span>
            </Link>
            <a href="/en/support.html" className="slab slab-gray rounded-r-none! px-6 py-3 font-title text-lg">
              Support
            </a>
          </header>

          <div className="px-5 pt-6 pb-[300px] text-center sm:pt-4 lg:pb-[345px]">
            <h1>
              <CloserLogo className="text-[clamp(5.5rem,24vw,9.5rem)]" />
            </h1>
            <p className="closer-title mt-3 text-2xl text-white sm:text-3xl">Aim, bounce, survive!</p>
            {/* TODO: App-Store-Link und offizielles Badge, sobald Closer! live ist */}
            <p className="mt-4 inline-block rounded-lg bg-navy/75 px-4 py-2 font-title text-lg text-white">
              Coming soon to the <span className="text-gold">App Store</span>
            </p>
          </div>
        </section>

        <nav aria-label="On this page" className="bg-panel-blue px-4 pt-5 pb-12 sm:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-6 gap-x-3 gap-y-5 sm:gap-x-4">
            <a
              href="#daily"
              className="slab slab-blue col-span-2 grid min-h-18 place-items-center px-2 text-center sm:min-h-20"
            >
              <span className="closer-title text-lg leading-tight sm:text-2xl">Daily Challenge</span>
            </a>
            <a
              href="#how-to-play"
              className="slab slab-yellow col-span-4 flex min-h-18 items-center justify-center gap-4 px-4 sm:min-h-20"
            >
              <svg viewBox="0 0 20 24" aria-hidden="true" className="h-7 fill-white sm:h-8">
                <path d="M2 2.8v18.4a1.6 1.6 0 0 0 2.5 1.3l13.4-9.2a1.6 1.6 0 0 0 0-2.6L4.5 1.5A1.6 1.6 0 0 0 2 2.8z" />
              </svg>
              <span className="closer-title text-3xl leading-none sm:text-4xl">How to play</span>
            </a>
            {menu.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="slab slab-navy col-span-2 flex flex-col items-center gap-1.5 px-2 pt-3 pb-2.5"
              >
                <Sprite image={item.image} size={64} className="size-14 sm:size-16" />
                <span className="closer-title text-lg leading-tight sm:text-xl">{item.label}</span>
              </a>
            ))}
          </div>
        </nav>

        <section id="how-to-play" className="scroll-mt-4 px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_20rem] lg:gap-20">
            <div>
              <h2 className={sectionTitle}>How to play</h2>
              <p className="mt-5 max-w-xl text-xl leading-relaxed">
                Blocks close in from every side. You stand in the middle, and your cannon never stops firing.
              </p>
              <ol className="mt-10 space-y-6">
                {steps.map((step) => (
                  <li key={step.title} className="slab slab-navy flex flex-col gap-5 p-4 sm:flex-row sm:items-center">
                    <div className="shrink-0 overflow-hidden rounded-md border-2 border-[#0b1220] sm:w-44">
                      {step.scene}
                    </div>
                    <div className="pb-1 sm:pr-3">
                      <h3 className={cardTitle}>{step.title}</h3>
                      <p className="mt-1.5 text-lg leading-snug">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <figure className="mx-auto w-full max-w-[17rem] lg:max-w-none">
              <div className="overflow-hidden rounded-[2.75rem] border-[10px] border-[#05080f] bg-[#05080f] shadow-[0_0_0_2px_#3b4d68]">
                {/* Echter Screenshot aus der Alpha. Neue Version: Datei gameplay.webp ersetzen. */}
                <Image
                  src="/games/closer/gameplay.webp"
                  alt="Screenshot of Closer!: the pink cannon aims at a block with the number 27, blue and yellow blocks close in from all sides"
                  width={720}
                  height={1564}
                  sizes="320px"
                  className="rounded-[2.1rem]"
                />
              </div>
              <figcaption className="mt-4 text-center text-base text-soft/70">
                Alpha version. Things can still change.
              </figcaption>
            </figure>
          </div>

          <div id="pickups" className="mx-auto max-w-6xl scroll-mt-4 pt-24">
            <h2 className={sectionTitle}>Pickups</h2>
            <p className="mt-5 text-xl leading-relaxed">Shoot them to collect them.</p>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              {pickups.map((pickup) => (
                <li key={pickup.name}>
                  <Sprite image={`pickups/${pickup.image}`} size={96} className="size-20 sm:size-24" />
                  <h3 className={`mt-3 ${cardTitle}`}>{pickup.name}</h3>
                  <p className="mt-1 text-lg leading-snug">{pickup.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="balls" className="closer-sky scroll-mt-0 px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className={sectionTitle}>Balls</h2>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-navy">
              20 designs to collect. Most unlock as you reach higher levels, some cost coins you earn by playing, and a
              few are for sale. They only look different: every ball is the same size and hits just as hard.
            </p>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-5">
              {balls.map((ball) => (
                <li key={ball.id} className="slab slab-navy flex flex-col items-center px-2 pt-4 pb-4">
                  <Sprite image={`balls/${ball.id}`} size={144} className="size-28 sm:size-36" />
                  <span className="closer-title mt-1 text-xl text-white">{ball.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="upgrades" className="scroll-mt-4 px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className={sectionTitle}>Upgrades</h2>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed">
              Every run earns coins. Spend them on upgrades that stay with you.
            </p>
            <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {upgrades.map((upgrade) => (
                <li key={upgrade.name} className="flex items-center gap-4">
                  <Sprite image={`upgrades/${upgrade.image}`} size={80} className="size-18 shrink-0" />
                  <div>
                    <h3 className={cardTitle}>{upgrade.name}</h3>
                    <p className="text-lg leading-snug">{upgrade.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div id="daily" className="slab slab-blue slab-flat mt-20 scroll-mt-8 p-6 sm:p-10">
              <h2 className={sectionTitle}>Daily Challenge</h2>
              <p className="mt-5 max-w-2xl text-xl leading-relaxed text-white">
                A new rule every day, the same blocks for everyone, and no upgrades. Reach three goals, keep your streak
                going and climb the daily leaderboard.
              </p>
              <ul className="mt-8 grid grid-cols-3 gap-4 lg:grid-cols-6">
                {dailyRules.map((rule) => (
                  <li key={rule.name} className="flex flex-col items-center gap-2 text-center">
                    <Sprite image={rule.image} size={80} className="size-16 sm:size-20" />
                    <span className="font-title text-base text-white sm:text-lg">{rule.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy-deep px-5 pt-14 pb-10 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 md:col-span-1">
            <CloserLogo className="text-5xl" />
            <p className="mt-4 text-soft/75">
              A game by{" "}
              <Link href="/" className="text-white underline decoration-2 underline-offset-4 hover:text-gold">
                Zero Studios
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="font-title text-xl text-white">Help</h2>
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
            <h2 className="font-title text-xl text-white">Legal</h2>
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

        <p className="mx-auto mt-12 max-w-6xl border-t-2 border-white/10 pt-6 text-sm text-soft/60">
          © {year} Zero Studios
        </p>
      </footer>
    </div>
  );
}
