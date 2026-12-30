import type { Locale } from "@/lib/routes";
import type { LegalBlock } from "./legal";

// Datenschutzerklärung der Webseite. Bis Dezember 2026 war das Abschnitt 11 der Erklärung zum Spiel, Hosting,
// Cookies und Links sind wörtlich übernommen. Setzt die Webseite einmal Cookies, speichert sie etwas im Browser
// oder kommt Statistik dazu: zuerst hier ändern.
const h = (text: string): LegalBlock => ({ type: "heading", text });
const p = (text: string): LegalBlock => ({ type: "text", text });

export const websitePrivacy: Record<Locale, { title: string; blocks: LegalBlock[]; gameLink: string }> = {
  de: {
    title: "Datenschutzerklärung für diese Webseite",
    gameLink: "Zur Datenschutzerklärung von Closer!",
    blocks: [
      p("Stand: 29.12.2026"),
      p("Diese Erklärung gilt für die Webseite zerostudios.de. Für unsere Spiele gibt es eigene Datenschutzerklärungen."),
      h("1. Verantwortlicher"),
      p("Khaled Abuhaltam, Zero Studios, Albert-Schweitzer-Straße 2a, 35390 Gießen, E-Mail: privacy@zerostudios.de"),
      h("2. Hosting und Server-Logdateien"),
      p(
        "Die Webseite liegt bei Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. Bei jedem Aufruf verarbeitet der Hoster technisch nötige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, übertragene Datenmenge, Browser und Betriebssystem (User-Agent) und die zuvor besuchte Seite (Referrer). Das ist nötig, um die Seite auszuliefern und vor Missbrauch und Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist ein sicherer und stabiler Betrieb. Wir werten diese Logdateien nicht aus und führen sie nicht mit anderen Daten zusammen. Sie werden nach den Fristen des Hosters gelöscht. Mit dem Hoster besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO). Sitzt der Hoster außerhalb der EU, stützt sich die Übermittlung auf einen Angemessenheitsbeschluss (EU-US Data Privacy Framework) oder auf Standardvertragsklauseln der EU-Kommission.",
      ),
      h("3. Keine Cookies, kein Tracking"),
      p(
        "Die Webseite setzt keine Cookies und nutzt keine Analyse-, Tracking- oder Werbedienste. In deinem Browser speichert nur das Spiel etwas, siehe Abschnitt 4.",
      ),
      h("4. Closer! im Browser spielen"),
      p(
        "Startest du Closer! auf dieser Webseite, speichert das Spiel deinen Spielstand (zum Beispiel Bestwert, Münzen, Upgrades und Einstellungen) im Speicher deines Browsers (localStorage). Das ist nötig, damit dein Fortschritt erhalten bleibt (§ 25 Abs. 2 Nr. 2 TDDDG). Außerdem legt es Spieldateien und Spieltexte dort ab (Cache, IndexedDB), damit sie nicht bei jedem Besuch neu geladen werden. Der Spielstand bleibt auf deinem Gerät, wir erhalten ihn nicht. Du löschst ihn, indem du in deinem Browser die Daten dieser Webseite löschst. Die Web-Version hat keine Bestenliste, keine Käufe und keine Werbung. Die Spieldateien kommen von dieser Webseite, Verbindungen zu anderen Anbietern baut das Spiel nicht auf.",
      ),
      h("5. Schriften"),
      p(
        "Alle Schriften liegen auf dieser Webseite selbst. Es werden keine Schriften oder andere Inhalte von fremden Servern wie Google Fonts oder Content-Delivery-Netzwerken geladen.",
      ),
      h("6. Links zu Apple und Google"),
      p(
        "Links zum App Store, zu Google Play und zu den Hilfeseiten der Stores führen auf Seiten von Apple oder Google. Erst wenn du sie anklickst, gelten dort deren Datenschutzbestimmungen.",
      ),
      h("7. Kontakt"),
      p(
        "Schreibst du uns eine E-Mail, verarbeiten wir deine Adresse und Nachricht nur, um zu antworten (Art. 6 Abs. 1 lit. b und f DSGVO), und löschen sie, wenn die Anfrage erledigt ist.",
      ),
      h("8. Deine Rechte"),
      p(
        "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO) sowie auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde. Schreib uns dazu an privacy@zerostudios.de.",
      ),
    ],
  },
  en: {
    title: "Privacy policy for this website",
    gameLink: "Go to the privacy policy for Closer!",
    blocks: [
      p("Last updated: 29 December 2026"),
      p("This policy applies to the website zerostudios.de. Our games have their own privacy policies."),
      h("1. Controller"),
      p(
        "Khaled Abuhaltam, Zero Studios, Albert-Schweitzer-Straße 2a, 35390 Gießen, Germany, email: privacy@zerostudios.de",
      ),
      h("2. Hosting and server log files"),
      p(
        "The website is hosted by Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. On every visit the host processes technically necessary data: IP address, date and time, page requested, amount of data transferred, browser and operating system (user agent) and the previously visited page (referrer). This is needed to deliver the site and to protect it against abuse and attacks. Legal basis: Art. 6(1)(f) GDPR; our legitimate interest is secure and stable operation. We do not analyse these log files or combine them with other data. They are deleted according to the host's retention periods. We have a data processing agreement with the host (Art. 28 GDPR). If the host is located outside the EU, the transfer is based on an adequacy decision (EU-US Data Privacy Framework) or on the European Commission's standard contractual clauses.",
      ),
      h("3. No cookies, no tracking"),
      p(
        "This website sets no cookies and uses no analytics, tracking or advertising services. Only the game stores something in your browser, see section 4.",
      ),
      h("4. Playing Closer! in the browser"),
      p(
        "If you start Closer! on this website, the game saves your progress (for example best score, coins, upgrades and settings) in your browser's storage (localStorage). This is necessary to keep your progress (Section 25(2) no. 2 of the German TDDDG). It also keeps game files and game texts there (cache, IndexedDB) so they do not load again on every visit. The save stays on your device and we do not receive it. You can delete it by clearing this website's data in your browser. The web version has no leaderboard, no purchases and no advertising. The game files come from this website, and the game does not connect to any other provider.",
      ),
      h("5. Fonts"),
      p(
        "All fonts are hosted on this website itself. No fonts or other content are loaded from third-party servers such as Google Fonts or content delivery networks.",
      ),
      h("6. Links to Apple and Google"),
      p(
        "Links to the App Store, to Google Play and to the stores' help pages lead to websites of Apple or Google. Only once you click them do their privacy policies apply there.",
      ),
      h("7. Contact"),
      p(
        "If you email us, we process your address and message only to reply (Art. 6(1)(b) and (f) GDPR) and delete them once your request is dealt with.",
      ),
      h("8. Your rights"),
      p(
        "You have the right of access, rectification, erasure, restriction, data portability and objection (Art. 15–21 GDPR) and the right to lodge a complaint with a data protection authority. To exercise them, write to privacy@zerostudios.de.",
      ),
    ],
  },
};
