import { CloserLicensesPage } from "@/components/closer/closer-subpages";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "en",
  route: "closerLicenses",
  brand: "closer",
  title: "Licenses – Closer!",
  description: "Licenses of the fonts and libraries used in Closer!",
});

export const viewport = { themeColor: "#5ec4f2" };

export default function Page() {
  return <CloserLicensesPage locale="en" />;
}
