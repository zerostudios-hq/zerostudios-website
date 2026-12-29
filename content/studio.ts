import type { Locale } from "@/lib/routes";

const de = {
  title: "Zero Studios – Kleines Studio. Knackige Handyspiele.",
  description:
    "Zero Studios ist ein unabhängiges Studio für Handyspiele aus Deutschland. Unser erstes Spiel Closer! kommt bald in den App Store.",
  claim: "Kleines Studio. Knackige Handyspiele.",
  about: "Zero Studios ist ein unabhängiges Studio für Handyspiele aus Deutschland.",
  home: "Zero Studios, Startseite",
  mainNav: "Hauptmenü",
  games: "Spiele",
  ourGames: "Unsere Spiele",
  contact: "Kontakt",
  legal: "Rechtliches",
  imprint: "Impressum",
  privacy: "Datenschutz",
  comingSoon: "Bald da",
  sitemap: "Sitemap",
};

export const studioContent: Record<Locale, typeof de> = {
  de,
  en: {
    title: "Zero Studios – Small studio. Snappy mobile games.",
    description:
      "Zero Studios is an independent mobile game studio from Germany. Our first game, Closer!, is coming soon to the App Store.",
    claim: "Small studio. Snappy mobile games.",
    about: "Zero Studios is an independent mobile game studio from Germany.",
    home: "Zero Studios home",
    mainNav: "Main",
    games: "Games",
    ourGames: "Our games",
    contact: "Contact",
    legal: "Legal",
    imprint: "Imprint",
    privacy: "Privacy",
    comingSoon: "Coming soon",
    sitemap: "Sitemap",
  },
};
