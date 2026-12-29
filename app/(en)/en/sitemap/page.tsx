import { SitemapPage } from "@/components/sitemap-page";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "en",
  route: "sitemap",
  brand: "studio",
  title: "Sitemap – Zero Studios",
  description: "All pages of Zero Studios and Closer! at a glance",
});

export default function Page() {
  return <SitemapPage locale="en" />;
}
