import { CloserPage } from "@/components/closer/closer-page";
import { closerContent } from "@/content/closer";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "de",
  route: "closer",
  brand: "closer",
  title: closerContent.de.title,
  description: closerContent.de.description,
});

export const viewport = { themeColor: "#5ec4f2" };

export default function Page() {
  return <CloserPage locale="de" />;
}
