import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "./shared";

export const metadata: Metadata = {
  title: "Page not found – Zero Studios",
};

export default function NotFound() {
  return (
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
        <h1 className="mt-10 text-2xl font-semibold sm:text-3xl">This page doesn&apos;t exist.</h1>
        <Link
          href="/"
          className="mt-8 inline-block rounded-md bg-sun px-6 py-3 font-semibold text-ink transition-colors hover:bg-white"
        >
          Back to Zero Studios
        </Link>
      </div>
    </main>
  );
}
