import type { MetadataRoute } from "next";

// Neue Spielseite: hier ergänzen.
const paths = [
  "/",
  "/closer",
  "/en/support.html",
  "/en/privacy.html",
  "/en/imprint.html",
  "/de/support.html",
  "/de/datenschutz.html",
  "/de/impressum.html",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `https://zerostudios.de${path}` }));
}
