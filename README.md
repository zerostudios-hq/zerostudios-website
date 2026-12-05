# zerostudios.de

Webseite von **Zero Studios**: ein Onepager (Next.js) unter `/` und daneben die
Rechtsseiten des Spiels **Closer!** als statische HTML-Dateien in `public/`.

- `app/page.tsx`: Onepager (Hero, Abschnitt „Our games“ mit Closer!, Footer mit Kontakt und Rechtslinks)
- `app/layout.tsx`: Metadaten, Schrift Fredoka lokal über `next/font/local`
- `app/globals.css`: Farben und Stile (Tailwind)
- `app/icon.svg`, `app/apple-icon.tsx`, `app/opengraph-image.tsx`: Favicon, Home-Bildschirm-Icon
  und Vorschaubild für geteilte Links (die beiden PNGs werden beim Build erzeugt)
- `public/de/`, `public/en/`, `public/style.css`, `public/fonts/`, `public/favicon.svg`:
  Rechtsseiten aus dem Spiel-Repo mit eigenem Stil

Fredoka liegt in `public/fonts/` und wird von der eigenen Domain ausgeliefert.
Kein Tracking, keine Cookies, kein Cookie-Banner, keine Anfragen an fremde Server.

Inhalt bewusst knapp: nur, was App Store und Google Play verlangen (Support, Kontakt,
Datenschutz) und was in Deutschland Pflicht ist (Impressum).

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

Sobald Closer! im App Store ist, auch auf dem Onepager den Link und das offizielle
Apple-Badge ergänzen (siehe `TODO` in `app/page.tsx`).
