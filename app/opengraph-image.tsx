import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Vorschaubild der Startseite für geteilte Links (WhatsApp, iMessage, Slack …). Wird beim Build erzeugt.
export const alt = "Zero Studios – Small studio. Snappy mobile games.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fredokaBold = await readFile(join(process.cwd(), "public/fonts/Fredoka-Bold.ttf"));

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><rect x="9" y="5" width="14" height="22" rx="7" stroke="#2b2d42" stroke-width="3.6"/><path d="M12.8 19.2 19.2 12.8" stroke="#ff5d8f" stroke-width="3.6" stroke-linecap="round"/></svg>`;
const markSrc = `data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#0d1017",
          color: "#ffffff",
          fontFamily: "Fredoka",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 140,
              height: 140,
              borderRadius: 32,
              background: "#ffffff",
            }}
          >
            <img src={markSrc} width={100} height={100} alt="" />
          </div>
          <div style={{ fontSize: 128, letterSpacing: -2 }}>Zero Studios</div>
        </div>
        <div style={{ marginTop: 44, fontSize: 48, color: "#9aa3b2" }}>Small studio. Snappy mobile games.</div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Fredoka", data: fredokaBold, style: "normal", weight: 700 }],
    },
  );
}
