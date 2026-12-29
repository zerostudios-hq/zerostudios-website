# zerostudios.de

Webseite von **Zero Studios** (Next.js):

- `/`: Studio-Startseite. Dunkler Rahmen, oben ein Hero für Zero Studios,
  darunter alle Spiele als Kacheln und der Footer mit Kontakt, Support und Rechtslinks.
- `/closer`: eigene Seite für **Closer!**, aufgebaut wie das Hauptmenü im Spiel.
- `/de/…`, `/en/…`: Rechtsseiten von Closer! als statische HTML-Dateien in `public/`.

## Aufbau

| Datei | Inhalt |
|---|---|
| `app/page.tsx` | Startseite. Spiele-Liste `games` oben in der Datei |
| `app/layout.tsx` | Metadaten der Startseite, Schriften |
| `app/fonts.ts` | Fredoka (Logo, Closer!) und Lilita One (Titel und Knöpfe von Closer!) |
| `app/shared.tsx` | E-Mail, Rechtslinks, ©-Jahr, Logo-Zeichen |
| `app/globals.css` | Farben und Stile (Tailwind) |
| `app/icon.svg`, `app/apple-icon.tsx`, `app/opengraph-image.tsx` | Icons und Vorschaubild der Startseite |
| `app/not-found.tsx`, `app/robots.ts`, `app/sitemap.ts` | 404-Seite und Angaben für Suchmaschinen |
| `app/closer/` | Closer!-Seite, Icons und Vorschaubild. `art.tsx` zeichnet Blöcke, Kanone und Himmel als SVG, mit den Maßen und Farben aus `ArtFactory.cs` und `Palette.cs` im Spiel-Repo |
| `public/games/closer/texts/` | Texte fürs Spiel, je App-Version eine Datei. Das Spiel lädt sie beim Start. **Nie von Hand ändern, löschen oder verschieben**: kommt aus `tools/publish-texts.py` im Spiel-Repo |
| `public/games/closer/` | Grafiken aus dem Spiel: Kugeln, Pickups, Upgrades, Tagesregeln und der Screenshot `gameplay.webp` (Alpha) |
| `public/de/`, `public/en/`, `public/style.css`, `public/fonts/`, `public/favicon.svg` | Rechtsseiten aus dem Spiel-Repo mit eigenem Stil |

Die Startseite nutzt die Systemschrift des Geräts, Fredoka nur für Logo und Überschriften.
Fredoka liegt in `public/fonts/`. Lilita One lädt `next/font` einmal **beim Build** herunter und legt
sie zu den eigenen Dateien; beim Besuch der Seite geht nichts an Google.
Kein Tracking, keine Cookies, kein Cookie-Banner, keine Anfragen an fremde Server.

**Grafik aus „GUI Pro“ (Asset Store) nicht einzeln in dieses Repo legen**, alles in `public/` ist im Netz abrufbar. Knöpfe und Kacheln
sind deshalb in CSS nachgebaut, Screenshots vom Spiel sind in Ordnung.

Inhalt der Startseite bewusst knapp: nur, was App Store und Google Play verlangen (Support, Kontakt,
Datenschutz) und was in Deutschland Pflicht ist (Impressum).

### Neues Spiel hinzufügen

1. Ordner `app/<spiel>/` mit `page.tsx` im eigenen Look anlegen, dazu `art.tsx` mit der
   Kachel-Grafik, `icon.svg`, `apple-icon.png` und `opengraph-image.png` (Vorlage: `app/closer/`).
2. Grafiken nach `public/games/<spiel>/`.
3. Eintrag in `games` in `app/page.tsx` ergänzen. Die Kachel erscheint dann auf der Startseite und im Footer.
4. Seite in `app/sitemap.ts` eintragen.

## Lokal starten

Voraussetzung: Node.js 20 oder neuer.

```bash
npm install
npm run dev        # Entwicklung: http://localhost:3000
npm run lint
npm run build && npm run start   # Produktionsstand lokal ansehen
```

## Veröffentlichen über Vercel

Das Projekt braucht keine Umgebungsvariablen und keine `vercel.json`.

**1. Projekt anlegen**

1. **Pro-Plan** nehmen. Der kostenlose Hobby-Plan ist laut Vercels Bedingungen nur für private, nicht
   kommerzielle Seiten, und den Vertrag zur Auftragsverarbeitung (DPA), den unsere Datenschutzerklärung
   nennt, gibt es erst ab Pro.
2. vercel.com → Add New → Project → `zerostudios-hq/zerostudios-website` → Import. Next.js wird
   erkannt, nichts umstellen → Deploy.
3. **Web Analytics und Speed Insights ausgeschaltet lassen**, sonst stimmt die Datenschutzerklärung nicht mehr.

**2. Domain eintragen** (Settings → Domains)

1. `zerostudios.de` hinzufügen. Vercel schlägt vor, auf `www` weiterzuleiten: **ablehnen**.
   Hauptdomain ist `zerostudios.de` ohne `www`, denn die App verlinkt fest darauf und lädt von dort Texte.
2. `www.zerostudios.de` hinzufügen, mit Weiterleitung auf `zerostudios.de`.

**3. DNS bei netcup** (CCP → Domains → zerostudios.de → DNS)

| Host | Typ | Was tun |
|---|---|---|
| `@` | `A` | auf den Wert ändern, den Vercel anzeigt (bisher `202.61.233.93`) |
| `@` | `AAAA` | **löschen**, sonst landen Besucher mit IPv6 weiter auf dem alten Server |
| `www` | `CNAME` | auf den Wert ändern, den Vercel anzeigt |
| `MX`, `TXT`, `mail`, `webmail`, `autoconfig`, `*._domainkey` | | **nicht anfassen**, daran hängen die E-Mails |

Nameserver bei netcup lassen. Die Einträge gelten bis zu 24 Stunden (TTL 86400), so lange kann der
Wechsel dauern. Das Zertifikat für HTTPS holt Vercel danach von selbst.

**4. Danach prüfen**

- `https://zerostudios.de` und `https://zerostudios.de/closer` öffnen
- `https://zerostudios.de/en/privacy.html` öffnet ohne Umleitung auf `www`
- `https://zerostudios.de/games/closer/texts/1.0.0.json` öffnet (von dort lädt das Spiel seine Texte)
- Testmail an `support@zerostudios.de` und `privacy@zerostudios.de` kommt an

Jeder Push auf `main` wird danach automatisch veröffentlicht. Das Repo ist privat, deshalb veröffentlicht
Vercel nur Commits von **Mitgliedern des Vercel-Teams**. Wer hier pusht (auch die Spieltexte aus
`tools/publish-texts.py`), braucht also ein Vercel-Konto, das mit GitHub verbunden und im Team ist.
Jedes weitere Mitglied kostet extra. Ob neue Mitglieder von selbst dazukommen oder erst bestätigt
werden müssen, steht in den Team-Einstellungen unter Members → „Manual Approval“.

## ⚠️ Rechtsseiten: nicht umbenennen, nicht verschieben

Die App Closer! verlinkt fest auf diese zehn URLs. Sie müssen **immer genau so**
erreichbar bleiben:

```
/de/index.html  /de/impressum.html  /de/datenschutz.html  /de/support.html  /de/licenses.html
/en/index.html  /en/imprint.html    /en/privacy.html      /en/support.html  /en/licenses.html
```

- Dateien in `public/de/` und `public/en/` nie umbenennen oder verschieben, keine
  Weiterleitungen oder Rewrites darüberlegen.
- Impressum und Datenschutz müssen **wortgleich mit den Texten in der App** bleiben.
  Ändert sich ein Text, an beiden Stellen gleich ändern. Quelle und Ablauf:
  `docs/website.md` im Repo `zerostudios-hq/closer`.

### Nach dem Release von Closer!

Platzhalter gibt es keine mehr. In `/de/index.html` und `/en/index.html` steht bis zum Release
„Bald im App Store“, danach kommt dort der Store-Link hin (zuerst im Spiel-Repo ändern).

Sobald Closer! im App Store ist, auch auf `/closer` den Link und das offizielle
Apple-Badge ergänzen (siehe `TODO` in `app/closer/page.tsx`) und auf der Startseite
das Badge „Coming soon“ in `games` entfernen.
