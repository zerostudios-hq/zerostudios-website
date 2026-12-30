import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { closerContent } from "@/content/closer";
import { type Locale, routes } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, JsonLd } from "../json-ld";
import { AimLine, Ball, Block, Cannon, Cloud, CloserLogo, PlayField, SkyScene } from "./art";
import { CloserFooter, CloserHeader } from "./closer-shell";

// Spielseite von Closer!, aufgebaut wie das Hauptmenü im Spiel: Himmel mit Titel und
// Spielfeld, darunter die dunkle Leiste mit Knöpfen. Stile: globals.css, Abschnitt „Closer!“.

// Bilder zu den drei Schritten in content/closer.ts, in derselben Reihenfolge
const scenes = [
  <Fragment key="0">
    <SkyScene viewBox="-60 -62 120 104" className="aspect-[2/1] w-full sm:aspect-auto">
      <AimLine from={[0, 14]} to={[42, -42]} />
      <Ball x={-34} y={-30} />
      <Cannon x={0} y={14} angle={-53} />
    </SkyScene>
  </Fragment>,
  <Fragment key="1">
    <SkyScene viewBox="-60 -52 120 104" className="aspect-[2/1] w-full sm:aspect-auto">
      <path d="M-52 18-26 -9 0 9 26 -9 52 18" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
      <Block x={-27} y={-44} hp={27} lookAt={[0, 40]} />
      <Block x={27} y={-44} hp={9} face="hit" />
      <Block x={0} y={44} hp={16} lookAt={[0, -60]} />
      <Ball x={26} y={-9} />
    </SkyScene>
  </Fragment>,
  <Fragment key="2">
    <SkyScene viewBox="-60 -52 120 104" className="aspect-[2/1] w-full sm:aspect-auto">
      <Cloud x={-50} y={30} k={0.7} />
      <Block x={-25} y={0} hp={34} lookAt={[60, 10]} />
      <Block x={25} y={0} hp={24} lookAt={[-60, 10]} />
    </SkyScene>
  </Fragment>,
];

const sectionTitle = "closer-title text-5xl leading-none text-balance text-white sm:text-6xl";
const cardTitle = "font-title text-2xl leading-tight text-white";

function Sprite({ image, size, className }: { image: string; size: number; className?: string }) {
  return <Image src={`/games/closer/${image}.webp`} alt="" width={size} height={size} className={className} />;
}

export function CloserPage({ locale }: { locale: Locale }) {
  const t = closerContent[locale];
  const menu = [
    { href: "#pickups", label: t.pickups.title, image: "pickups/bolt" },
    { href: "#balls", label: t.balls.title, image: "balls/lava" },
    { href: "#upgrades", label: t.upgrades.title, image: "upgrades/rapid" },
  ] as const;

  return (
    <div className="bg-navy font-game font-semibold text-soft">
      <JsonLd
        data={{
          "@type": "VideoGame",
          name: "Closer!",
          url: SITE_URL + routes.closer[locale],
          image: `${SITE_URL}/games/closer/og.png`,
          description: t.description,
          genre: "Arcade",
          gamePlatform: ["iOS", "Web"],
          operatingSystem: "iOS, Web",
          applicationCategory: "GameApplication",
          inLanguage: locale,
          playMode: "SinglePlayer",
          author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Zero Studios", url: SITE_URL },
        }}
      />
      <Breadcrumbs locale={locale} trail={[["Closer!", "closer"]]} />
      <main>
        {/* Hauptmenü */}
        <section className="closer-sky relative isolate overflow-hidden">
          <PlayField label={t.playField} className="absolute bottom-0 left-1/2 -z-10 w-[1800px] max-w-none -translate-x-1/2 lg:w-[2070px]" />

          <CloserHeader locale={locale} route="closer" />

          <div className="px-5 pt-6 pb-[330px] text-center sm:pt-4 lg:pb-[375px]">
            <h1>
              <CloserLogo className="text-[clamp(5.5rem,24vw,9.5rem)]" />
            </h1>
            <p className="closer-title mt-3 text-2xl text-white sm:text-3xl">{t.claim}</p>
            {/* TODO: App-Store-Link und offizielles Badge, sobald Closer! live ist */}
            <p className="mt-4 inline-block rounded-lg bg-navy/75 px-4 py-2 font-title text-lg text-white">
              {t.soon[0]} <span className="text-gold">{t.soon[1]}</span>
            </p>
            <div className="mt-5">
              <Link href={routes.closerPlay[locale]} className="slab slab-yellow inline-block px-7 py-4">
                <span className="closer-title text-2xl leading-none sm:text-3xl">{t.play.cta}</span>
              </Link>
            </div>
          </div>
        </section>

        <nav aria-label={t.onThisPage} className="bg-panel-blue px-4 pt-5 pb-12 sm:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-6 gap-x-3 gap-y-5 sm:gap-x-4">
            <a
              href="#daily"
              className="slab slab-blue col-span-3 grid min-h-18 place-items-center px-2 text-center sm:col-span-2 sm:min-h-20"
            >
              <span className="closer-title text-[clamp(0.9rem,4.4vw,1.125rem)] leading-tight sm:text-[1.35rem]">{t.daily.title}</span>
            </a>
            <a
              href="#how-to-play"
              className="slab slab-yellow col-span-3 flex min-h-18 items-center justify-center gap-3 px-2 sm:col-span-4 sm:min-h-20 sm:gap-4 sm:px-4"
            >
              <svg viewBox="0 0 20 24" aria-hidden="true" className="h-7 fill-white sm:h-8">
                <path d="M2 2.8v18.4a1.6 1.6 0 0 0 2.5 1.3l13.4-9.2a1.6 1.6 0 0 0 0-2.6L4.5 1.5A1.6 1.6 0 0 0 2 2.8z" />
              </svg>
              <span className="closer-title text-[clamp(1.2rem,6vw,1.75rem)] leading-none sm:text-4xl">{t.howTo.title}</span>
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
              <h2 className={sectionTitle}>{t.howTo.title}</h2>
              <p className="mt-5 max-w-xl text-xl leading-relaxed">
                {t.howTo.intro}
              </p>
              <ol className="mt-10 space-y-6">
                {t.howTo.steps.map((step, i) => (
                  <li key={step.title} className="slab slab-navy flex flex-col gap-5 p-4 sm:flex-row sm:items-center">
                    <div className="shrink-0 overflow-hidden rounded-md border-2 border-[#0b1220] sm:w-44">
                      {scenes[i]}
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
                {/* Echter Screenshot aus dem Spiel. Neue Version: Datei gameplay.webp ersetzen. */}
                <Image
                  src="/games/closer/gameplay.webp"
                  alt={t.howTo.screenshot}
                  width={720}
                  height={1564}
                  sizes="320px"
                  className="rounded-[2.1rem]"
                />
              </div>
            </figure>
          </div>

          <div id="pickups" className="mx-auto max-w-6xl scroll-mt-4 pt-24">
            <h2 className={sectionTitle}>{t.pickups.title}</h2>
            <p className="mt-5 text-xl leading-relaxed">{t.pickups.intro}</p>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              {t.pickups.items.map((pickup) => (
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
            <h2 className={sectionTitle}>{t.balls.title}</h2>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-navy">
              {t.balls.intro}
            </p>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-5">
              {t.balls.items.map((ball) => (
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
            <h2 className={sectionTitle}>{t.upgrades.title}</h2>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed">
              {t.upgrades.intro}
            </p>
            <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {t.upgrades.items.map((upgrade) => (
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
              <h2 className="closer-title text-[clamp(1.75rem,8.5vw,3rem)] leading-none text-white sm:text-6xl">{t.daily.title}</h2>
              <p className="mt-5 max-w-2xl text-xl leading-relaxed text-white">
                {t.daily.intro}
              </p>
              <ul className="mt-8 grid grid-cols-3 gap-4 lg:grid-cols-6">
                {t.daily.rules.map((rule) => (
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

      <CloserFooter locale={locale} />
    </div>
  );
}
