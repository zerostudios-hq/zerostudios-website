import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { RootDocument } from "@/components/root-document";
import { routes } from "@/lib/routes";

// 404 für die ganze Seite. Welche Sprache jemand wollte, ist hier unbekannt, deshalb beide.
export const metadata: Metadata = {
  title: "404 – Zero Studios",
  icons: { icon: { url: "/icons/studio.svg", type: "image/svg+xml" } },
};

const button = "inline-block rounded-md px-6 py-3 font-semibold transition-colors";

export default function GlobalNotFound() {
  return (
    <RootDocument locale="de">
      <main className="grid min-h-svh place-items-center px-5 py-16 text-center">
        <div>
          <p
            role="img"
            aria-label="404"
            className="flex items-center justify-center gap-3 font-game text-[clamp(6rem,26vw,11rem)] leading-none font-bold"
          >
            <span aria-hidden="true">4</span>
            <span className="grid size-[0.85em] rotate-[-6deg] place-items-center rounded-[0.2em] bg-white shadow-[0_0.06em_0_var(--color-sun)]">
              <LogoMark className="size-[0.62em]" />
            </span>
            <span aria-hidden="true">4</span>
          </p>
          <h1 className="mt-10 text-2xl font-semibold sm:text-3xl">Diese Seite gibt es nicht.</h1>
          <p lang="en" className="mt-2 text-lg text-mist">
            This page doesn&apos;t exist.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={routes.home.de} className={`${button} bg-sun text-ink hover:bg-white`}>
              Zur Startseite
            </Link>
            <Link href={routes.home.en} lang="en" hrefLang="en" className={`${button} border border-white/20 hover:bg-white/5`}>
              English home page
            </Link>
          </div>
        </div>
      </main>
    </RootDocument>
  );
}
