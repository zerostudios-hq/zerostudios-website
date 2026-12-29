import { type Locale, type RouteKey, routes } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

/** Strukturierte Daten für Suchmaschinen (schema.org). */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Pfad der Seite für die Anzeige in Suchergebnissen: Zero Studios › Closer! › Support */
export function Breadcrumbs({ locale, trail }: { locale: Locale; trail: [name: string, route: RouteKey][] }) {
  const path: typeof trail = [["Zero Studios", "home"], ...trail];
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: path.map(([name, route], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: SITE_URL + routes[route][locale],
        })),
      }}
    />
  );
}
