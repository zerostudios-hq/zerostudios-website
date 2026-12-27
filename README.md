# zerostudios.de

Webseite von **Zero Studios** (Next.js):

- `/`: Studio-Startseite. Dunkler Rahmen, oben ein Hero für Zero Studios,
  darunter alle Spiele als Kacheln und der Footer mit Kontakt, Support und Rechtslinks.
- `/closer`: eigene Seite für **Closer!** im Look des Spiels.
- `/de/…`, `/en/…`: Rechtsseiten von Closer! als statische HTML-Dateien in `public/`.

## Aufbau

| Datei | Inhalt |
|---|---|
| `app/page.tsx` | Startseite. Spiele-Liste `games` oben in der Datei |
| `app/layout.tsx` | Metadaten der Startseite, Schrift Fredoka |
| `app/fonts.ts` | Fredoka lokal über `next/font/local` (Logo und Closer!) |
| `app/shared.tsx` | E-Mail, Rechtslinks, ©-Jahr, Logo-Zeichen |
| `app/globals.css` | Farben und Stile (Tailwind) |
| `app/icon.svg`, `app/apple-icon.tsx`, `app/opengraph-image.tsx` | Icons und Vorschaubild der Startseite |
| `app/closer/` | Closer!-Seite mit eigener Grafik (`art.tsx`), Icons und Vorschaubild |
| `public/games/closer/texts/` | Texte fürs Spiel, je App-Version eine Datei. Das Spiel lädt sie beim Start. **Nie von Hand ändern, löschen oder verschieben**: kommt aus `tools/publish-texts.py` im Spiel-Repo |
| `public/games/closer/` | Grafiken aus dem Spiel: Himmel, Bälle, Pickups, App-Icon |
| `public/de/`, `public/en/`, `public/style.css`, `public/fonts/`, `public/favicon.svg` | Rechtsseiten aus dem Spiel-Repo mit eigenem Stil |

Die Startseite nutzt die Systemschrift des Geräts, Fredoka nur für das Logo und für
Closer!. Fredoka liegt in `public/fonts/` und wird von der eigenen Domain ausgeliefert.
Kein Tracking, keine Cookies, kein Cookie-Banner, keine Anfragen an fremde Server.

Inhalt bewusst knapp: nur, was App Store und Google Play verlangen (Support, Kontakt,
Datenschutz) und was in Deutschland Pflicht ist (Impressum).

### Neues Spiel hinzufügen

1. Ordner `app/<spiel>/` mit `page.tsx` im eigenen Look anlegen, dazu `art.tsx` mit der
   Kachel-Grafik, `icon.svg`, `apple-icon.png` und `opengraph-image.tsx` (Vorlage: `app/closer/`).
2. Grafiken nach `public/games/<spiel>/`.
3. Eintrag in `games` in `app/page.tsx` ergänzen. Die Kachel erscheint dann auf der Startseite und im Footer.

## Lokal starten

Voraussetzung: Node.js 20 oder neuer.

```bash
npm install
npm run dev        # Entwicklung: http://localhost:3000
npm run lint
npm run build && npm run start   # Produktionsstand lokal ansehen
```

## Deploy über Vercel

1. vercel.com → Add New → Project → dieses Repo wählen
2. Next.js wird erkannt, Einstellungen so lassen → Deploy
3. Settings → Domains: `zerostudios.de` und `www.zerostudios.de` eintragen und die
   DNS-Einträge, die Vercel anzeigt, beim Registrar setzen

Jeder Push auf `main` wird danach automatisch veröffentlicht.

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

### Noch offene Platzhalter

Gelb markiert auf den Seiten, finden mit `grep -rn "{{" public/`. Beim Ersetzen das
ganze `<span class="ph">…</span>` ersetzen.

| Platzhalter | Wo | Wer |
|---|---|---|
| `{{ADRESSE}}` | Impressum, Datenschutz (de/en) | Khaled |
| `{{TELEFON}}` | Impressum (de/en) | Khaled |
| `{{USTID_ZEILE}}` | Impressum (de/en) | Khaled |
| `{{APPSTORE_URL}}` | `/de/index.html`, `/en/index.html` | nach dem Release |

Sobald Closer! im App Store ist, auch auf `/closer` den Link und das offizielle
Apple-Badge ergänzen (siehe `TODO` in `app/closer/page.tsx`) und auf der Startseite
das Badge „Coming soon“ in `games` entfernen.
