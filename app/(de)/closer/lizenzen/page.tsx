import { CloserLicensesPage } from "@/components/closer/closer-subpages";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "de",
  route: "closerLicenses",
  brand: "closer",
  title: "Lizenzen – Closer!",
  description: "Lizenzen der Schriften und Bibliotheken in Closer!",
});

export const viewport = { themeColor: "#5ec4f2" };

export default function Page() {
  return <CloserLicensesPage locale="de" />;
}
