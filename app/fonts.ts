import { Lilita_One } from "next/font/google";
import localFont from "next/font/local";

// Beide Schriften kommen beim Besuch von dieser Domain, kein Aufruf an Google.

// Fredoka: Logo von Zero Studios, Fließtext und Blockzahlen bei Closer!.
// Liegt in public/fonts/ (Lizenz: public/fonts/OFL.txt).
export const fredoka = localFont({
  src: [
    { path: "../public/fonts/Fredoka-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/Fredoka-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-fredoka-file",
  display: "swap",
});

// Lilita One: Titel und Knöpfe von Closer!, dieselbe Schrift wie im Spiel (OFL, Text auf /en/licenses.html).
// next/font lädt sie einmal beim Build herunter und legt sie zu den eigenen Dateien.
export const lilita = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lilita-file",
  display: "swap",
});
