import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Vorschaubild der Closer!-Seite für geteilte Links. Wird beim Build erzeugt.
export const alt = "Closer! – coming soon to the App Store";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fredokaBold = await readFile(join(process.cwd(), "public/fonts/Fredoka-Bold.ttf"));
const icon = await readFile(join(process.cwd(), "public/games/closer/icon.png"), "base64");
const iconSrc = `data:image/png;base64,${icon}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 64,
          background: "#5ec4f2",
          color: "#2b2d42",
          fontFamily: "Fredoka",
        }}
      >
        <img
          src={iconSrc}
          width={300}
          height={300}
          alt=""
          style={{ borderRadius: 66, border: "8px solid #2b2d42", transform: "rotate(-6deg)" }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 168,
              color: "#ffffff",
              WebkitTextStroke: "8px #2b2d42",
              textShadow: "0 12px 0 #2b2d42",
              letterSpacing: -2,
            }}
          >
            Closer!
          </div>
          <div style={{ marginTop: 24, fontSize: 46 }}>Coming soon to the App Store</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Fredoka", data: fredokaBold, style: "normal", weight: 700 }],
    },
  );
}
