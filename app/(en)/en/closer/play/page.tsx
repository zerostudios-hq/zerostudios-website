import { CloserPlayPage } from "@/components/closer/play-page";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "en",
  route: "closerPlay",
  brand: "closer",
  title: "Play Closer! free in your browser",
  description: "Play Closer! right in your browser, free and without an account: aim and send your balls bouncing between the blocks.",
});

export const viewport = { themeColor: "#5ec4f2", viewportFit: "cover" as const };

export default function Page() {
  return <CloserPlayPage locale="en" />;
}
