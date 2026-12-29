// Prüft einen laufenden Server: alle Seiten, alle alten Adressen aus der App, interne Links, Sprachumschalter, Textdatei.
//   npm run build && npm run start    und in einem zweiten Terminal:
//   npm run check:routes [-- https://zerostudios.de]
import { readdirSync, readFileSync } from "node:fs";
import { legacyRedirects, locales, routes } from "../lib/routes.ts";

const base = process.argv[2] ?? "http://localhost:3000";
const errors = [];
const check = (ok, message) => ok || errors.push(message);
const get = (path) => fetch(base + path, { redirect: "manual" });

const pages = Object.values(routes);
const known = new Set(pages.flatMap((page) => Object.values(page)));

for (const page of pages) {
  for (const locale of locales) {
    const path = page[locale];
    const response = await get(path);
    const html = await response.text();
    check(response.status === 200, `${path}: ${response.status} statt 200`);
    check(html.includes(`<html lang="${locale}"`), `${path}: falsche Sprache in <html lang>`);
    for (const other of locales) {
      check(new RegExp(`<a[^>]*hreflang="${other}"[^>]*href="${page[other]}"`, "i").test(html), `${path}: Sprachumschalter führt nicht auf ${page[other]}`);
    }
    for (const [, href] of html.matchAll(/<a[^>]*\shref="(\/[^"#]*)/g)) {
      check(known.has(href), `${path}: Link ins Leere ${href}`);
    }
    for (const [, src] of html.matchAll(/(?:src|href)="(\/(?:icons|games|og)\/[^"]*)"/g)) {
      check((await get(src)).status === 200, `${path}: Datei fehlt ${src}`);
    }
  }
}

for (const { source, destination } of legacyRedirects) {
  const response = await get(source);
  const target = response.headers.get("location")?.replace(base, "");
  check(response.status === 308 && target === destination, `${source}: ${response.status} → ${target} statt ${destination}`);
  check((await get(destination)).status === 200, `${source}: Ziel ${destination} fehlt`);
}

// Das Spiel lädt diese Dateien beim Start, ohne Umleitung
const packs = readdirSync("public/games/closer/texts").sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
for (const pack of packs) {
  const response = await get(`/games/closer/texts/${pack}`);
  check(response.status === 200, `Textdatei ${pack}: ${response.status}`);
  check(typeof (await response.json()).rev === "number", `Textdatei ${pack}: kein gültiges Paket`);
}
check(readFileSync("content/legal.ts", "utf8").includes(`/texts/${packs.at(-1)}"`), `content/legal.ts nutzt nicht die neueste Textdatei ${packs.at(-1)}`);

check((await get("/gibt-es-nicht")).status === 404, "Unbekannte Adresse liefert nicht 404");

if (errors.length) {
  console.error([...new Set(errors)].join("\n"));
  process.exit(1);
}
console.log(`${known.size} Seiten, ${legacyRedirects.length} alte Adressen und ${packs.length} Textdatei(en) in Ordnung.`);
