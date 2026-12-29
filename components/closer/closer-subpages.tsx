import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { closerContent } from "@/content/closer";
import { legalText } from "@/content/legal";
import { supportContent } from "@/content/support";
import type { Locale } from "@/lib/routes";
import { EMAIL } from "@/lib/site";
import { JsonLd } from "../json-ld";
import { linkify, LegalText, LicenseText } from "../legal-text";
import { CloserSubpage } from "./closer-shell";

export function CloserSupportPage({ locale }: { locale: Locale }) {
  const t = supportContent[locale];
  return (
    <CloserSubpage locale={locale} route="closerSupport">
      <JsonLd
        data={{
          "@type": "FAQPage",
          inLanguage: locale,
          mainEntity: t.faq.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }}
      />
      <h1 className="closer-title text-5xl leading-none text-balance text-white sm:text-6xl">{t.title}</h1>
      <p className="mt-6 text-xl">{t.lead}</p>
      <a
        href={`mailto:${EMAIL}?subject=Closer!%20Support`}
        className="slab slab-yellow mt-6 inline-block px-6 py-4 text-center"
      >
        <span className="closer-title text-xl text-white sm:text-2xl">{t.button}</span>
      </a>
      <p className="mt-7 text-soft/80">{t.hint}</p>

      <h2 id="faq" className="closer-title mt-16 scroll-mt-6 text-4xl leading-none text-white">{t.faqTitle}</h2>
      <div className="mt-8 space-y-5">
        {t.faq.map(({ question, answer }, i) => (
          <details key={question} open={i === 0} className="slab slab-navy group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-title text-xl text-white [&::-webkit-details-marker]:hidden">
              {question}
              <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className="size-5 shrink-0 fill-none stroke-gold stroke-3 transition-transform group-open:rotate-180"
              >
                <path d="M4 7l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <p className="px-5 pb-5 text-lg leading-snug">{linkify(answer)}</p>
          </details>
        ))}
      </div>
    </CloserSubpage>
  );
}

export function CloserPrivacyPage({ locale }: { locale: Locale }) {
  return (
    <CloserSubpage locale={locale} route="closerPrivacy">
      <LegalText {...legalText("privacy", locale)} />
    </CloserSubpage>
  );
}

const apacheLicense = await readFile(join(process.cwd(), "content/apache-2.0.txt"), "utf8");

export function CloserLicensesPage({ locale }: { locale: Locale }) {
  return (
    <CloserSubpage locale={locale} route="closerLicenses">
      <LegalText {...legalText("licenses", locale)} title={closerContent[locale].footer.licenses}>
        <h2 className="mt-10 font-game text-xl font-bold text-white sm:text-2xl">Apache License 2.0 (Droid Sans Fallback)</h2>
        <LicenseText>{apacheLicense}</LicenseText>
      </LegalText>
    </CloserSubpage>
  );
}
