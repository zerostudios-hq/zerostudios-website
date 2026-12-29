import { CloserSupportPage } from "@/components/closer/closer-subpages";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "de",
  route: "closerSupport",
  brand: "closer",
  title: "Support – Closer!",
  description: "Hilfe zu Closer!: Käufe wiederherstellen, Erstattungen, Sprache, Daten löschen und Kontakt",
});

export const viewport = { themeColor: "#5ec4f2" };

export default function Page() {
  return <CloserSupportPage locale="de" />;
}
