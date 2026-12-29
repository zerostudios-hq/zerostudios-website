import { HomePage } from "@/components/home-page";
import { studioContent } from "@/content/studio";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "en",
  route: "home",
  brand: "studio",
  title: studioContent.en.title,
  description: studioContent.en.description,
});

export default function Page() {
  return <HomePage locale="en" />;
}
