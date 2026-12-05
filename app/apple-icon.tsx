import { ImageResponse } from "next/og";

// Icon für „Zum Home-Bildschirm“ auf iPhone und iPad. Wird beim Build erzeugt.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><rect x="9" y="5" width="14" height="22" rx="7" stroke="#fff" stroke-width="3.2"/><path d="M12.8 19.2 19.2 12.8" stroke="#4cc3f5" stroke-width="3.2" stroke-linecap="round"/></svg>`;
const markSrc = `data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070a12",
        }}
      >
        <img src={markSrc} width={150} height={150} alt="" />
      </div>
    ),
    size,
  );
}
