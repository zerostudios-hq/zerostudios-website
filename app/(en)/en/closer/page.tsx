import { CloserPage } from "@/components/closer/closer-page";
import { closerContent } from "@/content/closer";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "en",
  route: "closer",
  brand: "closer",
  title: closerContent.en.title,
  description: closerContent.en.description,
});

export const viewport = { themeColor: "#5ec4f2" };

export default function Page() {
  return <CloserPage locale="en" />;
}
