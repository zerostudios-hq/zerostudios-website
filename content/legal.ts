// Neueste Textdatei des Spiels. Bei einer neuen App-Version hier den Dateinamen ändern (npm run check:routes erinnert daran).
import pack from "@/public/games/closer/texts/1.0.0.json";
import type { Locale } from "@/lib/routes";

// Impressum, Datenschutz und Lizenzen von Closer! kommen aus der Textdatei, die auch das Spiel lädt
// (tools/publish-texts.py im Spiel-Repo). So steht auf der Webseite immer Wort für Wort dasselbe wie in der App.
export type LegalPage = "imprint" | "privacy" | "licenses";

export type LegalBlock = { type: "heading" | "text" | "pre"; text: string };

// Zwischenüberschriften sind in der reinen Textdatei nicht markiert: nummerierte Zeilen und diese hier
const headings = new Set([
  "Kontakt",
  "Verbraucherstreitbeilegung",
  "Contact",
  "Consumer dispute resolution",
  "Schriften / Fonts: Fredoka, Lilita One",
  "Fonts: Fredoka, Lilita One",
  "Nice Vibrations, Lofelt Haptics",
]);
const isHeading = (line: string) => /^\d+\. /.test(line) || headings.has(line);

// Die Schriftlizenz bleibt mit ihren festen Zeilenumbrüchen stehen
const fontLicense = /-{20,}\nSIL OPEN FONT LICENSE[\s\S]*?OTHER DEALINGS IN THE FONT SOFTWARE\.\n/;

function parse(text: string): LegalBlock[] {
  return text
    .trim()
    .split(/\n{2,}/)
    .flatMap((paragraph): LegalBlock[] => {
      const [first, ...rest] = paragraph.split("\n");
      if (!isHeading(first)) return [{ type: "text", text: paragraph }];
      const heading: LegalBlock = { type: "heading", text: first };
      return rest.length ? [heading, { type: "text", text: rest.join("\n") }] : [heading];
    });
}

export function legalText(page: LegalPage, locale: Locale): { title: string; blocks: LegalBlock[] } {
  const text = pack.legal.find((entry) => entry.name === `${page}_${locale}`)?.text;
  if (!text) throw new Error(`Rechtstext fehlt: ${page}_${locale}`);

  const [title, ...lines] = text.trim().split("\n");
  const body = lines.join("\n") + "\n";
  const license = body.match(fontLicense);
  if (!license) return { title, blocks: parse(body) };

  const [before, after] = body.split(license[0]);
  return { title, blocks: [...parse(before), { type: "pre", text: license[0].trim() }, ...parse(after)] };
}
