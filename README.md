# zerostudios.de

Webseite von **Zero Studios** (Next.js, React, TypeScript, Tailwind CSS). Deutsch läuft ohne Kürzel, Englisch unter `/en`:

| Seite | Deutsch | Englisch |
|---|---|---|
| Zero Studios | `/` | `/en` |
| Impressum | `/impressum` | `/en/imprint` |
| Datenschutz der Webseite | `/datenschutz` | `/en/privacy` |
| Closer! | `/closer` | `/en/closer` |
| Support | `/closer/support` | `/en/closer/support` |
| Datenschutz des Spiels | `/closer/datenschutz` | `/en/closer/privacy` |
| Lizenzen | `/closer/lizenzen` | `/en/closer/licenses` |

Die Liste steht in `lib/routes.ts`. Sprachumschalter, hreflang, Sitemap und der Adresstest lesen sie von dort.

Sitemaps gibt es wie bei Apple doppelt:

- Für Menschen: `/sitemap` und `/en/sitemap`, Inhalt in `content/sitemap.ts`. Neue Seiten dort eintragen, der Adresstest meldet fehlende.
- Für Suchmaschinen: `/sitemap.xml` verweist auf `/sitemap-de.xml` und `/sitemap-en.xml`, entsteht von selbst aus `lib/routes.ts`.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `app/(de)/`, `app/(en)/en/` | Die Adressen, je Sprache ein Root-Layout. Jede `page.tsx` setzt nur Metadaten und ruft eine Komponente auf |
| `components/` | Die Seiten selbst, einmal für beide Sprachen. `components/closer/art.tsx` zeichnet Blöcke, Kanone und Himmel als SVG, mit den Maßen und Farben aus `ArtFactory.cs` und `Palette.cs` im Spiel-Repo |
| `content/` | Alle Texte, Deutsch und Englisch nebeneinander. `games.ts`: Liste der Spiele |
| `lib/` | Adressen, Metadaten, Schriften |
| `public/games/closer/texts/` | Texte fürs Spiel, je App-Version eine Datei. Das Spiel lädt sie beim Start. **Nie von Hand ändern, löschen oder verschieben**: kommt aus `tools/publish-texts.py` im Spiel-Repo |
| `public/games/closer/`, `public/icons/` | Grafiken aus dem Spiel, Icons, Vorschaubild |

Die Startseite nutzt die Systemschrift des Geräts, Fredoka nur für Logo und Überschriften.
Fredoka liegt in `assets/fonts/`. Lilita One lädt `next/font` einmal **beim Build** herunter und legt
sie zu den eigenen Dateien; beim Besuch der Seite geht nichts an Google.
Kein Tracking, keine Cookies, kein Cookie-Banner, keine Anfragen an fremde Server.

**Grafik aus „GUI Pro“ (Asset Store) nicht einzeln in dieses Repo legen**, alles in `public/` ist im Netz abrufbar. Knöpfe und Kacheln
sind deshalb in CSS nachgebaut, Screenshots vom Spiel sind in Ordnung.

Inhalt der Startseite bewusst knapp: nur, was App Store und Google Play verlangen (Support, Kontakt,
Datenschutz) und was in Deutschland Pflicht ist (Impressum).

### Neues Spiel hinzufügen

1. Adressen in `lib/routes.ts` eintragen, Deutsch und Englisch.
2. Seite in `components/<spiel>/` bauen, Texte nach `content/`, Grafiken nach `public/games/<spiel>/`.
3. Je Sprache eine `page.tsx` unter `app/` anlegen (Vorlage: `closer`).
4. Eintrag in `content/games.ts`. Die Kachel erscheint dann auf der Startseite und in der Fußzeile.

### Neue Web-Version von Closer!

Gespielt wird unter `/closer/spielen` und `/en/closer/play`. Der Bau entsteht im Spiel-Repo (`tools/build-web.sh`, dort
`docs/web.md`), danach hier:

```bash
npm run import:game -- <Ordner des Web-Builds> <Version>
```

Das ersetzt `public/games/closer/web` und `content/closer-build.json`. Beides nie von Hand ändern: Die Dateinamen
enthalten einen Hash, weil Browser sie ein Jahr lang behalten dürfen. Nur der fertige Bau gehört hierher, nie einzelne
Grafiken aus dem Spiel (Asset-Store-Lizenz, das Repo ist öffentlich).

## Lokal starten

Voraussetzung: Node.js 22 oder neuer.

```bash
npm install
npm run dev        # Entwicklung: http://localhost:3000
npm run lint && npm run typecheck
npm run build && npm run start   # Produktionsstand lokal ansehen
npm run start:lan                # in einem zweiten Terminal: im Heimnetz testen, zeigt die Adresse an
npm run check:routes             # in einem zweiten Terminal: alle Seiten, Links und alten Adressen prüfen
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
- `npm run check:routes -- https://zerostudios.de` meldet keine Fehler
- `https://zerostudios.de/games/closer/texts/1.0.0.json` öffnet (von dort lädt das Spiel seine Texte)
- Testmail an `support@zerostudios.de` und `privacy@zerostudios.de` kommt an

Jeder Push auf `main` wird danach automatisch veröffentlicht. Das Repo ist seit 29.12.2026 bewusst **öffentlich**
(Khaled): Bei privaten Repos veröffentlicht Vercel nur Commits von Mitgliedern des Vercel-Teams, und jedes
weitere Mitglied kostet extra. Deshalb hier nie Zugangsdaten oder gekaufte Grafiken ablegen, auch nicht kurz:
Die Historie bleibt sichtbar.

## ⚠️ Alte Adressen: Umleitungen nie entfernen

Bis Dezember 2026 waren die Rechtsseiten HTML-Dateien wie `/de/datenschutz.html`. Die App Closer! (ab Build 1) und
App Store Connect verlinken fest darauf. Die Umleitungen in `lib/routes.ts` (`legacyRedirects`) müssen deshalb bleiben,
solange jemand eine alte App-Version hat. `npm run check:routes` prüft sie.

**Warum der Umbau (29.12.2026, Khaled):** Closer! war dreimal da, unter `/closer`, `/de` und `/en`, jedes Mal anders. Jetzt gibt
es jede Seite einmal je Sprache. Verworfen: `/de` als eigenes Kürzel (Deutsch ist die Hauptsprache) und englische Wörter in
deutschen Adressen (`/closer/privacy`).

## Rechtstexte

Impressum, Datenschutz und Lizenzen von Closer! liest die Webseite aus der neuesten Textdatei in `public/games/closer/texts/`,
also aus derselben Datei wie das Spiel. Sie stehen damit immer wortgleich da. Ändern: im Spiel-Repo, dann `tools/publish-texts.py`.
Bei einer neuen App-Version den Dateinamen in `content/legal.ts` anpassen.

Der Datenschutz der **Webseite** steht in `content/website-privacy.ts`. Er sagt zu, dass die Seite keine Cookies setzt und nichts im Browser
speichert. Wer das ändert (auch eine spielbare Version unter `/closer/spielen`), ändert zuerst diesen Text.

### Nach dem Release von Closer!

- In `components/closer/closer-page.tsx` den App-Store-Link mit offiziellem Apple-Badge statt „Bald im App Store“ einsetzen (`TODO`)
- In `content/games.ts` `comingSoon` auf `false` setzen und die Beschreibungen in `content/` anpassen
