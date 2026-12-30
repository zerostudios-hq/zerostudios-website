// Übernimmt einen Web-Build von Closer! (tools/build-web.sh im Spiel-Repo) in die Webseite:
//   npm run import:game -- <Ordner des Web-Builds> <Version>
// Ersetzt public/games/closer/web und schreibt die Dateinamen nach content/closer-build.json.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { brotliDecompressSync } from "node:zlib";

const [source, version] = process.argv.slice(2);
if (!source || !version) throw new Error("Aufruf: npm run import:game -- <Ordner des Web-Builds> <Version>");

const files = readdirSync(join(source, "Build"));
const find = (ending) => {
  const matches = files.filter((file) => file.endsWith(ending));
  if (matches.length !== 1) throw new Error(`${ending}: ${matches.length} Dateien statt einer, Ordner vor dem Bau leeren`);
  return matches[0];
};
const build = {
  loader: files.find((file) => file.endsWith(".loader.js")) ?? find(".js"),
  data: find(".data.br"),
  framework: files.find((file) => file.endsWith(".framework.js.br")) ?? find(".js.br"),
  code: find(".wasm.br"),
};

const target = "public/games/closer/web";
rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
let bytes = 0;
for (const file of Object.values(build)) {
  copyFileSync(join(source, "Build", file), join(target, file));
  bytes += statSync(join(target, file)).size;
}
// Entpackte Größe für den Ladebalken: Der Browser zählt nur entpackte Bytes
const unpacked = (file) => brotliDecompressSync(readFileSync(join(target, file))).length;
const codeBytes = unpacked(build.code);
const dataBytes = unpacked(build.data);
const megabytes = Math.ceil(bytes / 1e6);
writeFileSync("content/closer-build.json", JSON.stringify({ version, megabytes, codeBytes, dataBytes, ...build }, null, 2) + "\n");
console.log(`Closer! ${version}: ${megabytes} MB nach ${target}`);
