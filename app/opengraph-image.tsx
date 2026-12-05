import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Vorschaubild für geteilte Links (WhatsApp, iMessage, Slack …). Wird beim Build erzeugt.
export const alt = "Zero Studios – Small studio. Snappy mobile games.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fredokaBold = await readFile(join(process.cwd(), "public/fonts/Fredoka-Bold.ttf"));

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#5ec4f2",
          color: "#2b2d42",
          fontFamily: "Fredoka",
        }}
      >
        <div
          style={{
            fontSize: 150,
            color: "#ffffff",
            textShadow: "0 10px 0 #2b2d42",
            WebkitTextStroke: "7px #2b2d42",
            letterSpacing: -2,
          }}
        >
          Zero Studios
        </div>
        <div style={{ marginTop: 36, fontSize: 48 }}>Small studio. Snappy mobile games.</div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Fredoka", data: fredokaBold, style: "normal", weight: 700 }],
    },
  );
}
