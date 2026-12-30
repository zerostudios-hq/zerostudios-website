// Webseite im Heimnetz testen, auch auf Android: npm run build && npm run start, dann in einem zweiten Terminal
//   npm run start:lan
// Ohne HTTPS nimmt Chrome keine Brotli-Dateien an, das Spiel würde nicht laden. Dieser Vorschalter entpackt sie.
import { createServer, request } from "node:http";
import { networkInterfaces } from "node:os";
import { createBrotliDecompress } from "node:zlib";

const target = Number(process.argv[2] ?? 3000);
const port = Number(process.argv[3] ?? target + 1);

createServer((incoming, outgoing) => {
  // Ergebnis der Messung im Spiel (/closer/spielen?messen)
  if (incoming.method === "POST" && incoming.url === "/__messung") {
    let text = "";
    incoming.on("data", (chunk) => { if (text.length < 10_000) text += chunk; });
    incoming.on("end", () => { console.log(`\nMessung ${new Date().toLocaleTimeString("de-DE")}\n${text}`); outgoing.writeHead(204).end(); });
    return;
  }
  const forward = request(
    { host: "127.0.0.1", port: target, path: incoming.url, method: incoming.method, headers: incoming.headers },
    (response) => {
      const headers = { ...response.headers };
      const unpack = headers["content-encoding"] === "br" && !/\bbr\b/.test(incoming.headers["accept-encoding"] ?? "");
      if (unpack) {
        delete headers["content-encoding"];
        delete headers["content-length"];
      }
      outgoing.writeHead(response.statusCode, headers);
      if (unpack && incoming.method !== "HEAD") response.pipe(createBrotliDecompress()).pipe(outgoing);
      else response.pipe(outgoing);
    },
  );
  forward.on("error", () => outgoing.writeHead(502).end(`Auf Port ${target} läuft keine Webseite`));
  incoming.pipe(forward);
}).listen(port, () => {
  for (const address of Object.values(networkInterfaces()).flat())
    if (address?.family === "IPv4" && !address.internal) console.log(`http://${address.address}:${port}/closer/spielen`);
});
