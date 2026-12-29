import { SitemapPage } from "@/components/sitemap-page";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "de",
  route: "sitemap",
  brand: "studio",
  title: "Sitemap – Zero Studios",
  description: "Alle Seiten von Zero Studios und Closer! auf einen Blick",
});

export default function Page() {
  return <SitemapPage locale="de" />;
}
