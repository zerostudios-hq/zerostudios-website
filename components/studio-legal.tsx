import Link from "next/link";
import { legalText } from "@/content/legal";
import { studioContent } from "@/content/studio";
import { websitePrivacy } from "@/content/website-privacy";
import { type Locale, routes } from "@/lib/routes";
import { Breadcrumbs } from "./json-ld";
import { LegalText } from "./legal-text";
import { StudioShell } from "./studio-shell";

const main = "mx-auto max-w-3xl px-5 py-12 text-[#c9d0dc] sm:px-8 sm:py-16";

export function ImprintPage({ locale }: { locale: Locale }) {
  // Titel in der Textdatei: „Angaben gemäß § 5 …“. Bleibt als erste Zeile stehen
  const { title, blocks } = legalText("imprint", locale);
  return (
    <StudioShell locale={locale} route="imprint">
      <Breadcrumbs locale={locale} trail={[[studioContent[locale].imprint, "imprint"]]} />
      <main className={main}>
        <LegalText title={studioContent[locale].imprint} blocks={[{ type: "text", text: title }, ...blocks]} />
      </main>
    </StudioShell>
  );
}

export function WebsitePrivacyPage({ locale }: { locale: Locale }) {
  const { title, blocks, gameLink } = websitePrivacy[locale];
  return (
    <StudioShell locale={locale} route="privacy">
      <Breadcrumbs locale={locale} trail={[[studioContent[locale].privacy, "privacy"]]} />
      <main className={main}>
        <LegalText title={title} blocks={blocks}>
          <Link
            href={routes.closerPrivacy[locale]}
            className="mt-10 inline-block rounded-md bg-sun px-6 py-3 font-semibold text-ink transition-colors hover:bg-white"
          >
            {gameLink}
          </Link>
        </LegalText>
      </main>
    </StudioShell>
  );
}
