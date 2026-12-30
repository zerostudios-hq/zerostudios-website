import type { Locale } from "@/lib/routes";

// Texte der Closer!-Seite. Namen von Pickups, Kugeln, Upgrades und Tagesregeln stehen wörtlich so im Spiel
// (Tabelle in public/games/closer/texts/). Die Reihenfolge der Listen ist in beiden Sprachen gleich.
const de = {
  title: "Closer! – Arcade-Spiel fürs iPhone von Zero Studios",
  description:
    "Arcade-Spiel für einen Daumen: Ziele und lass deine Kugeln zwischen den Blöcken abprallen, bevor sie dich erreichen. Closer! kommt bald in den App Store.",
  by: "Ein Spiel von",
  claim: "Zielen, abprallen, überleben!",
  play: {
    title: "Closer! spielen",
    cta: "Jetzt im Browser spielen",
    start: "Spielen",
    size: (mb: number) => `Lädt beim ersten Mal rund ${mb} MB`,
    note: "Die Web-Version läuft ohne Bestenliste und Käufe. Dein Spielstand bleibt nur in diesem Browser.",
    loading: "Lädt …",
    error: "Das Spiel konnte nicht geladen werden. Prüfe deine Verbindung und versuche es noch einmal.",
    unsupported: "Dein Browser unterstützt WebGL 2 nicht. Aktualisiere ihn oder nimm einen anderen.",
    retry: "Noch einmal versuchen",
    fullscreen: "Vollbild",
    canvas: "Spielfeld von Closer!",
  },
  soon: ["Bald im", "App Store"],
  onThisPage: "Auf dieser Seite",
  playField:
    "Closer! in Aktion: Eine rosa Kanone in der Mitte feuert Kugeln, die zwischen nummerierten Blöcken mit grimmigen Gesichtern abprallen",
  howTo: {
    title: "So geht’s",
    intro: "Von allen Seiten rücken Blöcke näher. Du stehst in der Mitte, und deine Kanone feuert ohne Pause.",
    steps: [
      { title: "Ziele mit einem Daumen", text: "Die Kanone feuert von selbst, du bestimmst nur den Winkel. Zieh weiter nach außen, um feiner zu zielen." },
      {
        title: "Lass es abprallen",
        text: "Kugeln prallen an den Blöcken ab und fliegen weiter. Triff die Lücke zwischen zwei Reihen, und eine einzige Kugel trifft Dutzende Male.",
      },
      {
        title: "Lass sie nicht verschmelzen",
        text: "Die Zahl zeigt, wie viele Treffer ein Block aushält. Kommen sich Blöcke zu nah, verschmelzen sie und zählen zusammen. Erreicht einer deine Basis, ist die Runde vorbei.",
      },
    ],
    screenshot:
      "Screenshot von Closer!: Die rosa Kanone zielt auf einen Block mit der Zahl 27, blaue und gelbe Blöcke rücken von allen Seiten näher",
  },
  pickups: {
    title: "Pickups",
    intro: "Schieß sie ab, um sie einzusammeln.",
    items: [
      { image: "ball", name: "Level", text: "Ein dichterer Kugelstrom" },
      { image: "bolt", name: "Blitz", text: "Trifft die nächsten Blöcke" },
      { image: "hourglass", name: "Sanduhr", text: "Friert alles kurz ein" },
      { image: "ray", name: "Raygun", text: "Selten: Energieschüsse, die abprallen" },
    ],
  },
  balls: {
    title: "Kugeln",
    intro:
      "20 Designs zum Sammeln. Die Hälfte schaltest du mit höheren Leveln frei, manche kosten Münzen, die du beim Spielen verdienst, und ein paar kann man kaufen. Sie sehen nur anders aus: Alle Kugeln sind gleich groß und treffen gleich hart.",
    items: [
      { id: "lava", name: "Lava" },
      { id: "ice", name: "Eis" },
      { id: "diamond", name: "Diamant" },
      { id: "supernova", name: "Supernova" },
      { id: "blackhole", name: "Schwarzes Loch" },
      { id: "galaxy", name: "Galaxie" },
      { id: "rainbow", name: "Regenbogen" },
      { id: "neon", name: "Neon" },
    ],
  },
  upgrades: {
    title: "Upgrades",
    intro: "Jede Runde bringt Münzen. Hol dir dafür Upgrades, die dir bleiben.",
    items: [
      { image: "rapid", name: "Schnellfeuer", text: "Schießt mehr Kugeln pro Sekunde" },
      { image: "heavy", name: "Wuchtkugel", text: "Manche Kugeln treffen doppelt so hart" },
      { image: "blast", name: "Kettenexplosion", text: "Zerstörte Blöcke treffen ihre Nachbarn" },
      { image: "frost", name: "Frostring", text: "Blöcke nah an der Basis sind langsamer" },
      { image: "shield", name: "Schild", text: "Fängt einen tödlichen Treffer pro Runde ab" },
      { image: "coins", name: "Münzregen", text: "Mehr Münzen aus jeder Runde" },
    ],
  },
  daily: {
    title: "Tägliche Herausforderung",
    intro:
      "Jeden Tag eine neue Regel, für alle dieselben Blöcke und keine Upgrades. Schaff drei Ziele, halte deine Serie und klettere in der Bestenliste des Tages.",
    rules: [
      { image: "pickups/bolt", name: "Gewitter" },
      { image: "upgrades/frost", name: "Eiszeit" },
      { image: "pickups/ray", name: "Raygun-Tag" },
      { image: "rules/rush", name: "Eilzug" },
      { image: "rules/heavy", name: "Schwergewicht" },
      { image: "rules/twins", name: "Zange" },
    ],
  },
  footer: { help: "Hilfe", support: "Support & FAQ", licenses: "Lizenzen", legal: "Rechtliches", privacy: "Datenschutz", imprint: "Impressum" },
};

export type CloserContent = typeof de;

const en: CloserContent = {
  title: "Closer! – arcade game for iPhone by Zero Studios",
  description:
    "Closer! is a one-thumb arcade game by Zero Studios. Aim, and send your balls bouncing between the blocks before they reach you. Coming soon to the App Store.",
  by: "A game by",
  claim: "Aim, bounce, survive!",
  play: {
    title: "Play Closer!",
    cta: "Play in your browser",
    start: "Play",
    size: (mb: number) => `Loads about ${mb} MB the first time`,
    note: "The web version has no leaderboard and no purchases. Your progress stays in this browser only.",
    loading: "Loading …",
    error: "The game could not be loaded. Check your connection and try again.",
    unsupported: "Your browser does not support WebGL 2. Update it or try another one.",
    retry: "Try again",
    fullscreen: "Full screen",
    canvas: "Closer! playing field",
  },
  soon: ["Coming soon to the", "App Store"],
  onThisPage: "On this page",
  playField:
    "Closer! in action: a pink cannon in the middle fires balls that bounce between numbered blocks with grumpy faces",
  howTo: {
    title: "How to play",
    intro: "Blocks close in from every side. You stand in the middle, and your cannon never stops firing.",
    steps: [
      { title: "Aim with one thumb", text: "The cannon fires on its own, you just pick the angle. Drag further out to aim finer." },
      {
        title: "Make it bounce",
        text: "Balls bounce off the blocks and keep going. Find the gap between two rows and a single ball hits dozens of times.",
      },
      {
        title: "Don't let them merge",
        text: "The number is how many hits a block can take. Blocks that get too close merge and add up. If one reaches your base, the run is over.",
      },
    ],
    screenshot:
      "Screenshot of Closer!: the pink cannon aims at a block with the number 27, blue and yellow blocks close in from all sides",
  },
  pickups: {
    title: "Pickups",
    intro: "Shoot them to collect them.",
    items: [
      { image: "ball", name: "Level", text: "A denser stream of balls" },
      { image: "bolt", name: "Lightning", text: "Strikes the nearest blocks" },
      { image: "hourglass", name: "Hourglass", text: "Freezes everything for a moment" },
      { image: "ray", name: "Raygun", text: "Rare: bouncing energy shots" },
    ],
  },
  balls: {
    title: "Balls",
    intro:
      "20 designs to collect. Half unlock as you reach higher levels, some cost coins you earn by playing, and a few are for sale. They only look different: every ball is the same size and hits just as hard.",
    items: [
      { id: "lava", name: "Lava" },
      { id: "ice", name: "Ice" },
      { id: "diamond", name: "Diamond" },
      { id: "supernova", name: "Supernova" },
      { id: "blackhole", name: "Black Hole" },
      { id: "galaxy", name: "Galaxy" },
      { id: "rainbow", name: "Rainbow" },
      { id: "neon", name: "Neon" },
    ],
  },
  upgrades: {
    title: "Upgrades",
    intro: "Every run earns coins. Spend them on upgrades that stay with you.",
    items: [
      { image: "rapid", name: "Rapid Fire", text: "Shoots more balls per second" },
      { image: "heavy", name: "Heavy Ball", text: "Some balls hit twice as hard" },
      { image: "blast", name: "Chain Blast", text: "Destroyed blocks damage their neighbors" },
      { image: "frost", name: "Frost Ring", text: "Blocks near the base move slower" },
      { image: "shield", name: "Shield", text: "Blocks one deadly hit per run" },
      { image: "coins", name: "Coin Rush", text: "More coins from every run" },
    ],
  },
  daily: {
    title: "Daily Challenge",
    intro:
      "A new rule every day, the same blocks for everyone, and no upgrades. Reach three goals, keep your streak going and climb the daily leaderboard.",
    rules: [
      { image: "pickups/bolt", name: "Thunderstorm" },
      { image: "upgrades/frost", name: "Ice Age" },
      { image: "pickups/ray", name: "Raygun Day" },
      { image: "rules/rush", name: "Express" },
      { image: "rules/heavy", name: "Heavyweight" },
      { image: "rules/twins", name: "Pincer" },
    ],
  },
  footer: { help: "Help", support: "Support & FAQ", licenses: "Licenses", legal: "Legal", privacy: "Privacy Policy", imprint: "Imprint" },
};

export const closerContent: Record<Locale, CloserContent> = { de, en };
