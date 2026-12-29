import { WebsitePrivacyPage } from "@/components/studio-legal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "en",
  route: "privacy",
  brand: "studio",
  title: "Privacy policy – Zero Studios",
  description: "Which data the website zerostudios.de processes",
});

export default function Page() {
  return <WebsitePrivacyPage locale="en" />;
}
