import { ImprintPage } from "@/components/studio-legal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "de",
  route: "imprint",
  brand: "studio",
  title: "Impressum – Zero Studios",
  description: "Impressum von Zero Studios und Closer!",
});

export default function Page() {
  return <ImprintPage locale="de" />;
}
