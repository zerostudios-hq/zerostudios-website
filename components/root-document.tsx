import type { ReactNode } from "react";
import type { Locale } from "@/lib/routes";
import { fredoka, lilita } from "@/lib/fonts";
import "@/app/globals.css";

/** Gerüst aller Seiten. Je Sprache gibt es ein eigenes Root-Layout, damit <html lang> stimmt. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={`${fredoka.variable} ${lilita.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
