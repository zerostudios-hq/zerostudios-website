import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { type Locale, type RouteKey, routes } from "./routes";

export const SITE_URL = "https://zerostudios.de";
export const EMAIL = "support@zerostudios.de";

// Jahr für das ©. Wird beim Build vorgerendert und täglich neu erzeugt,
// damit es nach Silvester ohne neuen Deploy stimmt.
export async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const brands = {
  studio: {
    icons: { icon: { url: "/icons/studio.svg", type: "image/svg+xml" }, apple: "/icons/studio-apple.png" },
    image: (locale: Locale) => ({ url: `/og/${locale}`, width: 1200, height: 630, alt: "Zero Studios" }),
  },
  closer: {
    icons: { icon: { url: "/icons/closer.svg", type: "image/svg+xml" }, apple: "/icons/closer-apple.png" },
    image: () => ({ url: "/games/closer/og.png", width: 1200, height: 630, alt: "Closer!" }),
  },
};

/** Metadaten einer Seite: Titel, Vorschaubild, Icons und der Verweis auf die andere Sprache. */
export function pageMetadata({
  locale,
  route,
  brand,
  title,
  description,
}: {
  locale: Locale;
  route: RouteKey;
  brand: keyof typeof brands;
  title: string;
  description: string;
}): Metadata {
  const { icons, image } = brands[brand];
  const url = routes[route][locale];
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: "Zero Studios",
    icons,
    // Bestätigung für die Google Search Console. Muss bleiben, sonst verfällt die Bestätigung
    verification: { google: "1oJorTeOXNXGLJcjz-gn-e-ChnzBHiPybqJV5YJiblM" },
    // Google darf große Vorschaubilder und ganze Textauszüge zeigen
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    alternates: {
      canonical: url,
      languages: { de: routes[route].de, en: routes[route].en, "x-default": routes[route].en },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Zero Studios",
      title,
      description,
      locale: locale === "de" ? "de_DE" : "en_US",
      alternateLocale: locale === "de" ? "en_US" : "de_DE",
      images: [image(locale)],
    },
    twitter: { card: "summary_large_image", title, description, images: [image(locale)] },
  };
}
