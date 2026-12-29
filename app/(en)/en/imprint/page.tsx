import { ImprintPage } from "@/components/studio-legal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "en",
  route: "imprint",
  brand: "studio",
  title: "Imprint – Zero Studios",
  description: "Legal notice for Zero Studios and Closer!",
});

export default function Page() {
  return <ImprintPage locale="en" />;
}
