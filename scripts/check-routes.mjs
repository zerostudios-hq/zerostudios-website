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
const titles = new Map();
const known = new Set(pages.flatMap((page) => Object.values(page)));

for (const page of pages) {
  for (const locale of locales) {
    const path = page[locale];
    const response = await get(path);
    const html = await response.text();
    check(response.status === 200, `${path}: ${response.status} statt 200`);
    check(new RegExp(`<html[^>]* lang="${locale}"`).test(html), `${path}: falsche Sprache in <html lang>`);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "";
    check(title && !titles.has(locale + title), `${path}: Titel fehlt oder doppelt`);
    titles.set(locale + title, path);
    check(description.length >= 30 && description.length <= 165, `${path}: Beschreibung mit ${description.length} Zeichen`);
    check((html.match(/<h1[\s>]/g) ?? []).length === 1, `${path}: nicht genau eine <h1>`);
    check(html.includes(`<link rel="canonical" href="https://zerostudios.de${path === "/" ? "" : path}"`), `${path}: canonical falsch`);
    check(!/<meta name="robots" content="[^"]*noindex/.test(html), `${path}: noindex gesetzt`);
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json);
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

// Beide Sitemaps müssen jede Seite nennen
check((await (await get("/sitemap.xml")).text()).match(/<sitemap>/g)?.length === locales.length, "/sitemap.xml: Sprachen fehlen");
for (const locale of locales) {
  const xml = await (await get(`/sitemap-${locale}.xml`)).text();
  const visible = (await (await get(routes.sitemap[locale])).text()).match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  for (const page of pages) {
    check(xml.includes(`<loc>https://zerostudios.de${page[locale]}</loc>`), `/sitemap-${locale}.xml: ${page[locale]} fehlt`);
    check(visible.includes(`href="${page[locale]}"`), `${routes.sitemap[locale]}: Link auf ${page[locale]} fehlt`);
  }
  for (const [, path, id] of visible.matchAll(/href="(\/[^"#]*)#([^"]+)"/g)) {
    check((await (await get(path)).text()).includes(`id="${id}"`), `${routes.sitemap[locale]}: Sprungziel ${path}#${id} fehlt`);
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
