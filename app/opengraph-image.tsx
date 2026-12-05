import { ImageResponse } from "next/og";

// Vorschaubild für geteilte Links (WhatsApp, iMessage, Slack …). Wird beim Build erzeugt.
// Schrift: die in next/og eingebaute Standardschrift, nichts wird nachgeladen.
export const alt = "Zero Studios – Small studio. Snappy mobile games.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><rect x="7.5" y="3.5" width="17" height="25" rx="8.5" stroke="#fff" stroke-width="3.5"/><path d="M12 20 20 12" stroke="#4cc3f5" stroke-width="3.5" stroke-linecap="round"/></svg>`;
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
          justifyContent: "flex-end",
          padding: "72px 80px",
          color: "#ffffff",
          backgroundColor: "#070a12",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(76,195,245,0.45), rgba(7,10,18,0) 55%), radial-gradient(circle at 5% 100%, rgba(255,210,63,0.18), rgba(7,10,18,0) 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img src={markSrc} width={96} height={96} alt="" />
          <div style={{ fontSize: 40, letterSpacing: 10, textTransform: "uppercase" }}>Zero Studios</div>
        </div>
        <div style={{ marginTop: 40, fontSize: 84, lineHeight: 1.02, letterSpacing: -2 }}>Small studio.</div>
        <div style={{ fontSize: 84, lineHeight: 1.02, letterSpacing: -2, color: "#4cc3f5" }}>
          Snappy mobile games.
        </div>
      </div>
    ),
    size,
  );
}
