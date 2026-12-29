import { CloserSupportPage } from "@/components/closer/closer-subpages";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "en",
  route: "closerSupport",
  brand: "closer",
  title: "Support – Closer!",
  description: "Help for Closer!: restore purchases, refunds, language, deleting data and contact",
});

export const viewport = { themeColor: "#5ec4f2" };

export default function Page() {
  return <CloserSupportPage locale="en" />;
}
