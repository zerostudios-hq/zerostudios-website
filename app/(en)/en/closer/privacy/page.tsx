import { CloserPrivacyPage } from "@/components/closer/closer-subpages";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "en",
  route: "closerPrivacy",
  brand: "closer",
  title: "Privacy policy – Closer!",
  description: "Which data the game Closer! processes",
});

export const viewport = { themeColor: "#5ec4f2" };

export default function Page() {
  return <CloserPrivacyPage locale="en" />;
}
