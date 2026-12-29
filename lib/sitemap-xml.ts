import { type Locale, locales, type RouteKey, routes } from "./routes";
import { SITE_URL } from "./site";

// Sitemaps für Suchmaschinen: /sitemap.xml ist das Verzeichnis, /sitemap-de.xml und /sitemap-en.xml listen die Seiten je Sprache.
// Ohne <lastmod>: Google wertet es nur, wenn es stimmt, und von Hand gepflegt stimmt es irgendwann nicht mehr.
const images: Partial<Record<RouteKey, string[]>> = {
  closer: ["/games/closer/og.png", "/games/closer/gameplay.webp"],
};

const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });

export function sitemapIndex() {
  const entries = locales.map((locale) => `  <sitemap><loc>${SITE_URL}/sitemap-${locale}.xml</loc></sitemap>`);
  return xml(
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</sitemapindex>`,
  );
}

export function languageSitemap(locale: Locale) {
  const entries = (Object.keys(routes) as RouteKey[]).map((key) =>
    [
      "  <url>",
      `    <loc>${SITE_URL}${routes[key][locale]}</loc>`,
      ...locales.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${routes[key][l]}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${routes[key].en}"/>`,
      ...(images[key] ?? []).map((src) => `    <image:image><image:loc>${SITE_URL}${src}</image:loc></image:image>`),
      "  </url>",
    ].join("\n"),
  );
  return xml(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.join("\n")}\n</urlset>`,
  );
}
