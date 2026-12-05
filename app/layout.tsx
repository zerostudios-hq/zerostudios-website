import type { Metadata, Viewport } from "next";
import "./globals.css";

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
  themeColor: "#070a12",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
