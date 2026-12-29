import type { MetadataRoute } from "next";
import { locales, routes } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(routes).flatMap((route) =>
    locales.map((locale) => ({
      url: SITE_URL + route[locale],
      alternates: { languages: { de: SITE_URL + route.de, en: SITE_URL + route.en } },
    })),
  );
}
