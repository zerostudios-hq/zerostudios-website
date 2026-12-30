import type { Locale, RouteKey } from "@/lib/routes";
import { closerContent } from "./closer";
import { studioContent } from "./studio";

// Inhalt der sichtbaren Sitemap. npm run check:routes meldet, wenn hier eine Seite fehlt.
type SitemapLink = { label: string; route: RouteKey; hash?: string };
type SitemapGroup = { title: string; links: SitemapLink[] };

const words = {
  de: { home: "Startseite", overview: "Übersicht", game: "Das Spiel", websitePrivacy: "Datenschutz der Webseite", gamePrivacy: "Datenschutz des Spiels", faq: "Häufige Fragen" },
  en: { home: "Home", overview: "Overview", game: "The game", websitePrivacy: "Website privacy", gamePrivacy: "Game privacy", faq: "Frequently asked questions" },
};

export function sitemapContent(locale: Locale): { title: string; route: RouteKey; groups: SitemapGroup[] }[] {
  const w = words[locale];
  const studio = studioContent[locale];
  const closer = closerContent[locale];

  return [
    {
      title: "Zero Studios",
      route: "home",
      groups: [
        {
          title: "Zero Studios",
          links: [
            { label: w.home, route: "home" },
            { label: studio.ourGames, route: "home", hash: "games" },
          ],
        },
        {
          title: studio.legal,
          links: [
            { label: studio.imprint, route: "imprint" },
            { label: w.websitePrivacy, route: "privacy" },
          ],
        },
      ],
    },
    {
      title: "Closer!",
      route: "closer",
      groups: [
        {
          title: w.game,
          links: [
            { label: w.overview, route: "closer" },
            { label: closer.play.cta, route: "closerPlay" },
            { label: closer.howTo.title, route: "closer", hash: "how-to-play" },
            { label: closer.pickups.title, route: "closer", hash: "pickups" },
            { label: closer.balls.title, route: "closer", hash: "balls" },
            { label: closer.upgrades.title, route: "closer", hash: "upgrades" },
            { label: closer.daily.title, route: "closer", hash: "daily" },
          ],
        },
        {
          title: closer.footer.help,
          links: [
            { label: "Support", route: "closerSupport" },
            { label: w.faq, route: "closerSupport", hash: "faq" },
          ],
        },
        {
          title: closer.footer.legal,
          links: [
            { label: w.gamePrivacy, route: "closerPrivacy" },
            { label: closer.footer.licenses, route: "closerLicenses" },
          ],
        },
      ],
    },
  ];
}
