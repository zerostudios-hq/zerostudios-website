import { HomePage } from "@/components/home-page";
import { studioContent } from "@/content/studio";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "de",
  route: "home",
  brand: "studio",
  title: studioContent.de.title,
  description: studioContent.de.description,
});

export default function Page() {
  return <HomePage locale="de" />;
}
