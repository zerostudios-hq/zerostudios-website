import type { Locale } from "@/lib/routes";

type Support = {
  title: string;
  lead: string;
  button: string;
  hint: string;
  faqTitle: string;
  faq: { question: string; answer: string }[];
};

export const supportContent: Record<Locale, Support> = {
  de: {
    title: "Support & Kontakt",
    lead: "Ein Problem, eine Frage oder eine Idee? Schreib uns:",
    button: "E-Mail an support@zerostudios.de",
    hint: "Hilfreich: dein Handy-Modell, die iOS- oder Android-Version und die App-Version (steht unten in den Einstellungen des Spiels).",
    faqTitle: "Häufige Fragen",
    faq: [
      {
        question: "Wie stelle ich meine Käufe wieder her?",
        answer: "Im Spiel: Einstellungen → Käufe wiederherstellen. Melde dich vorher im Store mit dem Konto an, mit dem du gekauft hast (Apple-ID oder Google-Konto). Gekaufte Münzen lassen sich nicht wiederherstellen; sie gehören zum Spielstand auf deinem Gerät. Gekaufte Kugeln gehören zu diesem Konto und lassen sich auf jedem deiner Geräte mit demselben Store und nach einer Neuinstallation wiederherstellen. Zwischen iPhone und Android wandern Käufe nicht."
      },
      {
        question: "Wie bekomme ich mein Geld zurück?",
        answer: "Käufe in der App rechnet der Store ab, nicht wir. Erstattungen beantragst du direkt dort: bei Apple unter reportaproblem.apple.com, bei Google unter play.google.com/store/account/orderhistory."
      },
      {
        question: "Wie ändere ich die Sprache?",
        answer: "Standardmäßig spricht das Spiel die Sprache deines Handys. Unter Einstellungen → Sprache kannst du eine andere festlegen oder zurück auf „Automatisch“ stellen."
      },
      {
        question: "Wie lösche ich meine Daten?",
        answer: "Spielstand und Einstellungen liegen nur auf deinem Gerät und verschwinden, wenn du die App löschst. Auf einem Server stehen nur deine Einträge in der Bestenliste. Willst du auch die löschen lassen, tippe vorher im Spiel auf Einstellungen → Einträge der Bestenliste löschen und schick die fertige E-Mail ab. Gekaufte Kugeln bleiben im Store mit deinem Konto verknüpft und lassen sich nach einer Neuinstallation wiederherstellen."
      },
      {
        question: "Machen gekaufte Kugeln das Spiel leichter?",
        answer: "Nein. Alle Kugeln sehen nur anders aus. Größe, Trefferfläche und Tempo sind bei allen gleich."
      },
      {
        question: "Gibt es Werbung? Brauche ich Internet?",
        answer: "Keine Werbung, kein Konto. Das Spiel läuft offline. Internet brauchst du nur für die Bestenliste, Käufe und zum Wiederherstellen."
      }
    ]
  },
  en: {
    title: "Support & contact",
    lead: "A problem, a question or an idea? Write to us:",
    button: "Email support@zerostudios.de",
    hint: "Helpful: your phone model, the iOS or Android version and the app version (shown at the bottom of the game's settings).",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "How do I restore my purchases?",
        answer: "In the game: Settings → Restore purchases. First sign in to the store with the account you bought with (Apple ID or Google account). Purchased coins cannot be restored; they are part of the progress on your device. Purchased balls belong to that account and can be restored on all your devices with the same store and after reinstalling. Purchases do not move between iPhone and Android."
      },
      {
        question: "How do I get a refund?",
        answer: "In-app purchases are billed by the store, not by us. Request refunds directly there: from Apple at reportaproblem.apple.com, from Google at play.google.com/store/account/orderhistory."
      },
      {
        question: "How do I change the language?",
        answer: "By default the game uses your phone's language. Under Settings → Language you can pick another one or switch back to “Automatic”."
      },
      {
        question: "How do I delete my data?",
        answer: "Progress and settings are stored only on your device and are removed when you delete the app. The only data on a server are your leaderboard entries. To have those deleted too, first tap Settings → Delete leaderboard entries in the game and send the prepared email. Purchased balls stay linked to your account in the store and can be restored after reinstalling."
      },
      {
        question: "Do purchased balls make the game easier?",
        answer: "No. All balls only look different. Size, hitbox and speed are the same for every ball."
      },
      {
        question: "Are there ads? Do I need internet?",
        answer: "No ads, no account. The game works offline. You only need internet for the leaderboard, purchases and restoring them."
      }
    ]
  }
};
