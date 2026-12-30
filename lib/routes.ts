// Alle Seiten der Webseite. Deutsch läuft ohne Kürzel, Englisch unter /en, jeweils mit eigenen Adressen.
// Der Sprachumschalter, hreflang und die Sitemap lesen diese Liste. Neue Seite: hier eintragen.
export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];

export const routes = {
  home: { de: "/", en: "/en" },
  imprint: { de: "/impressum", en: "/en/imprint" },
  privacy: { de: "/datenschutz", en: "/en/privacy" },
  sitemap: { de: "/sitemap", en: "/en/sitemap" },
  closer: { de: "/closer", en: "/en/closer" },
  closerPlay: { de: "/closer/spielen", en: "/en/closer/play" },
  closerSupport: { de: "/closer/support", en: "/en/closer/support" },
  closerPrivacy: { de: "/closer/datenschutz", en: "/en/closer/privacy" },
  closerLicenses: { de: "/closer/lizenzen", en: "/en/closer/licenses" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

// Adressen bis Dezember 2026. Die App Closer! (ab Build 1) und App Store Connect verlinken fest darauf:
// Diese Umleitungen nie entfernen, sonst führen Links in installierten Apps ins Leere.
export const legacyRedirects: { source: string; destination: string }[] = [
  { source: "/de", destination: routes.home.de },
  { source: "/index.html", destination: routes.home.de },
  { source: "/de/index.html", destination: routes.closer.de },
  { source: "/de/impressum.html", destination: routes.imprint.de },
  { source: "/de/datenschutz.html", destination: routes.closerPrivacy.de },
  { source: "/de/support.html", destination: routes.closerSupport.de },
  { source: "/de/licenses.html", destination: routes.closerLicenses.de },
  { source: "/en/index.html", destination: routes.closer.en },
  { source: "/en/imprint.html", destination: routes.imprint.en },
  { source: "/en/privacy.html", destination: routes.closerPrivacy.en },
  { source: "/en/support.html", destination: routes.closerSupport.en },
  { source: "/en/licenses.html", destination: routes.closerLicenses.en },
];
