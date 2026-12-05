import localFont from "next/font/local";

// Fredoka liegt selbst in public/fonts/ (Lizenz: public/fonts/OFL.txt).
// next/font/local liefert sie von dieser Domain aus, kein Aufruf an Google Fonts.
// Genutzt für das Zero-Studios-Logo und alles rund um Closer!.
export const fredoka = localFont({
  src: [
    { path: "../public/fonts/Fredoka-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/Fredoka-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-fredoka-file",
  display: "swap",
});
