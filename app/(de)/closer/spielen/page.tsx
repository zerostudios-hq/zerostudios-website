import { CloserPlayPage } from "@/components/closer/play-page";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  locale: "de",
  route: "closerPlay",
  brand: "closer",
  title: "Closer! kostenlos im Browser spielen",
  description: "Closer! direkt im Browser spielen, kostenlos und ohne Anmeldung: Ziele und lass deine Kugeln zwischen den Blöcken abprallen.",
});

export const viewport = { themeColor: "#5ec4f2", viewportFit: "cover" as const };

export default function Page() {
  return <CloserPlayPage locale="de" />;
}
