import { WebsitePrivacyPage } from "@/components/studio-legal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "de",
  route: "privacy",
  brand: "studio",
  title: "Datenschutz – Zero Studios",
  description: "Welche Daten die Webseite zerostudios.de verarbeitet",
});

export default function Page() {
  return <WebsitePrivacyPage locale="de" />;
}
