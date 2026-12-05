import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fredoka liegt selbst in public/fonts/ (Lizenz: public/fonts/OFL.txt).
// next/font/local liefert sie von dieser Domain aus, kein Aufruf an Google Fonts.
const fredoka = localFont({
  src: [
    { path: "../public/fonts/Fredoka-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/Fredoka-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-fredoka",
  display: "swap",
});

// Favicon: app/icon.svg, Apple-Icon: app/apple-icon.tsx, Vorschaubild: app/opengraph-image.tsx.
// Next.js bindet alle drei selbst ein.

const description =
  "Zero Studios is an independent mobile game studio from Germany. Our first game, Closer!, is coming soon to the App Store.";

export const metadata: Metadata = {
  metadataBase: new URL("https://zerostudios.de"),
  title: "Zero Studios – Small studio. Snappy mobile games.",
  description,
  applicationName: "Zero Studios",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Zero Studios",
    title: "Zero Studios",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zero Studios",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#5ec4f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fredoka.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
