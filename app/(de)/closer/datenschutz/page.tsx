import { CloserPrivacyPage } from "@/components/closer/closer-subpages";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "de",
  route: "closerPrivacy",
  brand: "closer",
  title: "Datenschutz – Closer!",
  description: "Welche Daten das Spiel Closer! verarbeitet",
});

export const viewport = { themeColor: "#5ec4f2" };

export default function Page() {
  return <CloserPrivacyPage locale="de" />;
}
