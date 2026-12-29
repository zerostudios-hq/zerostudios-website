import type { ReactNode } from "react";
import type { LegalBlock } from "@/content/legal";

const link = "font-semibold text-white underline decoration-2 underline-offset-4 wrap-anywhere hover:text-gold";

// Adressen im reinen Text anklickbar machen
const pattern =
  /(https?:\/\/[^\s)]+|(?:www\.)?(?:reportaproblem\.apple\.com|play\.google\.com\/[\w/]+|apple\.com\/[\w/]+|policies\.google\.com\/\w+)|[\w.]+@zerostudios\.de)/;

export function linkify(text: string): ReactNode[] {
  return text.split(pattern).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.includes("@") ? `mailto:${part}` : part.startsWith("http") ? part : `https://${part}`;
    return (
      <a key={i} href={href} className={link}>
        {part}
      </a>
    );
  });
}

/** Rechtstext mit Überschrift. Die Farben kommen von der Seite außen herum. */
export function LegalText({ title, blocks, children }: { title: string; blocks: LegalBlock[]; children?: ReactNode }) {
  return (
    <article className="text-[17px] leading-relaxed">
      <h1 className="font-game text-3xl leading-tight font-bold text-balance text-white hyphens-auto sm:text-4xl">{title}</h1>
      {blocks.map((block, i) =>
        block.type === "heading" ? (
          <h2 key={i} className="mt-10 font-game text-xl font-bold text-white sm:text-2xl">
            {block.text}
          </h2>
        ) : block.type === "pre" ? (
          <LicenseText key={i}>{block.text}</LicenseText>
        ) : (
          <p key={i} className="mt-4 whitespace-pre-line wrap-break-word">
            {linkify(block.text)}
          </p>
        ),
      )}
      {children}
    </article>
  );
}

export function LicenseText({ children }: { children: string }) {
  return (
    <pre
      tabIndex={0}
      lang="en"
      className="mt-4 max-h-96 overflow-auto rounded-lg bg-black/30 p-4 font-mono text-xs leading-relaxed font-normal whitespace-pre-wrap"
    >
      {children}
    </pre>
  );
}
