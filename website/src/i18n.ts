export type Lang = 'en' | 'de' | 'es';

export const LANGS: { code: Lang; short: string; label: string; home: string; updates: string }[] = [
  { code: 'en', short: 'EN', label: 'English', home: '/', updates: '/updates' },
  { code: 'de', short: 'DE', label: 'Deutsch', home: '/de/', updates: '/de/updates' },
  { code: 'es', short: 'ES', label: 'Español', home: '/es/', updates: '/es/updates' },
];

export const APP = 'https://app.ovavis.com';
export const GH = 'https://github.com/philipphofmann/ovavis';
export const SITE = 'https://ovavis.com';

type Item = { t: string; d: string };
type Phone = Item & { file: string; alt: string };
type SwitchApp = { name: string; file: string; steps: string[]; note: string; src: { label: string; href: string } };

export interface Dict {
  htmlLang: string;
  path: string;
  title: string;
  description: string;
  ogLocale: string;
  skip: string;
  menu: string;
  close: string;
  mainNav: string;
  footerNav: string;
  nav: { privacy: string; features: string; switch: string; install: string; openSource: string; faq: string };
  openApp: string;
  langLabel: string;
  hero: { icon: string; pre: string; grad: string; lede: string; install: string; note: string };
  privacy: { pre: string; grad: string; lede: string; items: Item[] };
  bgSec: { h: string; lede: string; bgLabel: string; modeLabel: string; light: string; dark: string; names: string[]; alt: string };
  share: { h: string; lede: string; note: string; phones: Phone[] };
  features: { h: string; lede: string; phones: Phone[]; items: Item[]; noticeStrong: string; notice: string };
  switchSec: { pre: string; grad: string; lede: string; apps: SwitchApp[]; note: string };
  install: { h: string; lede: string; ios: { h: string; steps: string[] }; android: { h: string; steps: string[] }; note: string };
  openSource: { h: string; lede: string; view: string; issue: string };
  faq: { h: string; items: { q: string; a: string; href?: string; link?: string }[] };
  footer: { tagline: string; github: string; roadmap: { label: string; href: string }; imprint: { label: string; href: string }; privacy: { label: string; href: string } };
}

const en: Dict = {
  htmlLang: 'en',
  path: '/',
  title: 'Ovavis, a private period tracker',
  description: 'Ovavis is a private period tracker for iPhone and Android. All data stays on your phone. No account, no server, open source.',
  ogLocale: 'en_US',
  skip: 'Skip to content',
  menu: 'Menu',
  close: 'Close',
  mainNav: 'Main',
  footerNav: 'Footer',
  langLabel: 'Language',
  nav: { privacy: 'Privacy', features: 'Features', switch: 'Import', install: 'Install', openSource: 'Open source', faq: 'FAQ' },
  openApp: 'Open the app',
  hero: {
    icon: 'The Ovavis icon, a satin ring with a pink V',
    pre: 'A period tracker that keeps your data ',
    grad: 'on your phone',
    lede: 'Ovavis tracks your cycle, predicts your next period and shows patterns in your history. It has no account and no server. Your data never leaves the device.',
    install: 'Install on your phone',
    note: 'Free and open source. Works on iPhone and Android. Predictions are estimates and are not birth control.',
  },
  privacy: {
    pre: 'Your data stays ',
    grad: 'with you',
    lede: 'Cycle data is some of the most personal data there is. Ovavis keeps it in one place, on your phone.',
    items: [
      { t: 'No account', d: 'Open the app and start. It asks for no sign-up and no email.' },
      { t: 'No server', d: 'After you install it, the app only checks its own address for updates. A Content Security Policy allows connections only to that address.' },
      { t: 'Encrypted on the device', d: 'Your data sits in IndexedDB, encrypted with WebCrypto. A passphrase or a passkey locks it.' },
      { t: 'Backups you hold', d: 'You export a backup file and keep it where you want. Backups can be encrypted.' },
    ],
  },
  features: {
    h: 'Everything you need to follow your cycle',
    lede: 'These are real screens from the app, with demo data.',
    phones: [
      { file: 'today.png', t: 'Today', d: 'Drag along the cycle ring to see any day of your cycle, past or ahead. Tap the phase to learn what happens in your body.', alt: 'The Today screen with the cycle ring on day 12 in the fertile window and a day card below' },
      { file: 'calendar.png', t: 'Calendar', d: 'Look 12 months ahead. Swipe between months, hold a day for a preview and drag across days to mark a period.', alt: 'The Calendar screen with colored days for period, fertile window and ovulation' },
      { file: 'insights.png', t: 'Insights', d: 'See cycle history, flow and pain by day, symptom patterns and everything you track by phase.', alt: 'The Insights screen with average cycle length and a cycle history chart' },
      { file: 'today-light.png', t: 'Light and dark', d: 'Follow your phone setting or choose a mode. Pick one of six backgrounds, from Aurora to Night.', alt: 'The Today screen in light mode on the pink Rosé background' },
    ],
    items: [
      { t: 'Log your day', d: 'Record flow, symptoms and mood with icons and intensity. Choose which categories you track.' },
      { t: 'Understand your cycle', d: 'Insights show cycle length, symptom patterns and cycle health notes.' },
      { t: 'Fit your stage of life', d: 'Switch to conceive, pregnancy or perimenopause mode.' },
      { t: 'Track birth control', d: 'Follow the pill, ring, patch, injection, implant or IUD with reminders for each change.' },
      { t: 'Set your own reminders', d: 'Add reminders with your own title and time, and send them to your calendar.' },
      { t: 'Make it yours', d: 'Choose light or dark mode and one of six backgrounds. Use it in English, German or Spanish.' },
      { t: 'Share with your doctor', d: 'Create a doctor report as a PDF on your phone.' },
      { t: 'Move in from another app', d: 'Import your history from Clue, Flo, drip and Mensinator.' },
      { t: 'Lock it', d: 'Use a passphrase or a passkey. Export encrypted backups.' },
      { t: 'Use it offline', d: 'The app loads once and then works without a connection.' },
    ],
    noticeStrong: 'Predictions are estimates.',
    notice: 'Ovavis is not birth control. Do not use it to avoid pregnancy.',
  },
  bgSec: {
    h: "A background for every mood",
    lede: "Pick one of six backgrounds, then choose light or dark mode to match your mood. Ovavis can also follow your phone setting.",
    bgLabel: "Background",
    modeLabel: "Appearance",
    light: "Light",
    dark: "Dark",
    names: ["Aurora","Rosé","Mint","Iris","Dusk","Night"],
    alt: "The Today screen on the {bg} background in {mode} mode",
  },
  share: {
    h: "Share with your partner, privately",
    lede: "Choose what goes in, then send it as text, image or link. Your partner sees only that.",
    note: "A link keeps the data after the # mark. Browsers never send that part to a server, so only the person who gets the link can read it.",
    phones: [
      { file: "share.png", t: "You choose", d: "Pick your phase, how you feel and what helps. Nothing else is shared.", alt: "The Share with partner sheet with chips for how you feel and what helps, a preview text and buttons to share text, image or link" },
      { file: "partner.png", t: "Your partner sees", d: "A calm page with ideas for the day. It opens in any browser and needs no app.", alt: "The partner page that says Someone shared how they are doing, with the phase, days until the period and ideas" },
    ],
  },
  switchSec: {
    pre: 'Bring your ',
    grad: 'history',
    lede: 'Switching from another app does not mean starting over. Export your data there and import the file in Ovavis. The file is read on your phone and goes nowhere else.',
    apps: [
      {
        name: 'Clue', file: 'ZIP with JSON',
        steps: [
          'In Clue, tap More, then Settings, then Download my data, then Request data.',
          'Copy the password that the app shows. The email does not include it.',
          'Open the email from Clue and download the file. The link expires after 72 hours.',
          'In Ovavis, choose the ZIP file and type the password. Ovavis opens it on your phone.',
        ],
        note: 'You do not need to unzip anything. The file never leaves your phone.',
        src: { label: 'Clue help', href: 'https://support.helloclue.com/hc/en-us/articles/17320910724125-How-do-I-get-a-copy-of-my-Clue-data' },
      },
      {
        name: 'Flo', file: 'JSON',
        steps: [
          'In Flo, tap your avatar, then Help, then Contact us.',
          'Send a message that asks for a data export as JSON.',
          'Flo sends the file by email. It may send a password in a second email.',
          'Flo does not publish how long this takes.',
        ],
        note: 'If you get a ZIP file, you can choose it in Ovavis. Menus can differ between app versions.',
        src: { label: 'Flo help', href: 'https://help.flo.health/hc/en-us/articles/360054973811-How-do-I-get-a-copy-of-my-data' },
      },
      {
        name: 'drip', file: 'CSV',
        steps: [
          'In drip, open Settings and find the Data section.',
          'Export your data. drip gives you a CSV file.',
          'Choose Signal as the destination and send the file to your Note to Self chat.',
          'Open that chat and save the file on your phone.',
        ],
        note: 'The export menu name can differ between versions. The drip FAQ describes the Signal route.',
        src: { label: 'drip FAQ', href: 'https://dripapp.org/faq.html' },
      },
      {
        name: 'Mensinator', file: 'JSON',
        steps: [
          'In Mensinator, open Settings and find the export option.',
          'Export your data. Mensinator gives you a JSON file.',
          'Save the file where you can find it on your phone.',
        ],
        note: 'The exact menu name can differ between versions.',
        src: { label: 'Mensinator on F-Droid', href: 'https://fdroid.gitlab.io/jekyll-fdroid/en/packages/com.mensinator.app/' },
      },
    ],
    note: 'Then open Ovavis and tap Import from another app on the first screen. If you already use Ovavis, go to You and open Restore or import. Ovavis also reads a CSV from any other app when it has a date column and a flow or period column.',
  },
  install: {
    h: 'Install Ovavis in a minute',
    lede: 'Ovavis runs in the browser and installs to your Home Screen. It needs no app store.',
    ios: { h: 'iPhone', steps: ['Open app.ovavis.com in Safari.', 'Tap the Share button.', 'Tap Add to Home Screen.', 'Open Ovavis from the Home Screen.'] },
    android: { h: 'Android', steps: ['Open app.ovavis.com in Chrome.', 'Tap the menu button with three dots.', 'Tap Install app or Add to Home screen.', 'Open Ovavis from the Home Screen.'] },
    note: 'Data in the browser tab and in the Home Screen app are separate. Use the Home Screen app from the start. Save a backup file in You now and then, because your phone holds the only copy.',
  },
  openSource: {
    h: 'Open source, so you can check',
    lede: 'You do not have to trust our word on privacy. The full code is public on GitHub. Read it, search it for network calls and build it yourself.',
    view: 'View the source',
    issue: 'Report an issue',
  },
  faq: {
    h: 'Questions',
    items: [
      { q: 'Does Ovavis send my data anywhere?', a: 'No. All data stays on your phone. The app has no account and no server. After you install it, the app only checks its own address for updates and sends no data with it.' },
      { q: 'What happens if I lose my phone?', a: 'Your phone holds the only copy. Export a backup in You now and then and store the file somewhere safe. You can import it on a new phone.' },
      { q: 'Can I use Ovavis as birth control?', a: 'No. Predictions are estimates. Ovavis cannot prevent pregnancy.' },
      { q: 'Can I bring my data from another app?', a: 'Yes. Ovavis imports files from Clue, Flo, drip and Mensinator.', href: '#switch', link: 'See how to export from each app.' },
      { q: 'Can I share how I feel with my partner?', a: 'Yes, if you want to. The app makes a text, an image or a link. You choose what goes in. The link keeps the data after the # mark. Browsers never send that part to a server, so the website never sees it. Anyone who has the link can read it, like any message you forward.' },
      { q: 'Why is it a web app?', a: 'It installs from the browser, so it needs no app store account. It runs on iPhone and Android.' },
      { q: 'Why do I need to use the Home Screen app?', a: 'Data in the browser tab and in the Home Screen app are separate. Add Ovavis to the Home Screen first and use only that copy.' },
    ],
  },
  footer: {
    tagline: 'A private period tracker. Predictions are estimates and are not birth control.',
    github: 'GitHub',
    roadmap: { label: 'What is new', href: '/updates' },
    imprint: { label: 'Imprint', href: '/imprint' },
    privacy: { label: 'Privacy', href: '/privacy' },
  },
};

const de: Dict = {
  htmlLang: 'de',
  path: '/de/',
  title: 'Ovavis, ein privater Periodentracker',
  description: 'Ovavis ist ein privater Periodentracker für iPhone und Android. Alle Daten bleiben auf deinem Handy. Kein Konto, kein Server, Open Source.',
  ogLocale: 'de_DE',
  skip: 'Zum Inhalt springen',
  menu: 'Menü',
  close: 'Schließen',
  mainNav: 'Hauptnavigation',
  footerNav: 'Fußbereich',
  langLabel: 'Sprache',
  nav: { privacy: 'Datenschutz', features: 'Funktionen', switch: 'Import', install: 'Installieren', openSource: 'Open Source', faq: 'Fragen' },
  openApp: 'App öffnen',
  hero: {
    icon: 'Das Ovavis-Symbol, ein Ring aus Satin mit einem rosa V',
    pre: 'Ein Periodentracker, bei dem deine Daten ',
    grad: 'auf dem Handy bleiben',
    lede: 'Ovavis zeichnet deinen Zyklus auf, sagt deine nächste Periode voraus und zeigt Muster in deinem Verlauf. Es gibt kein Konto und keinen Server. Deine Daten verlassen das Gerät nie.',
    install: 'Auf dem Handy installieren',
    note: 'Kostenlos und Open Source. Läuft auf iPhone und Android. Die Vorhersagen sind Schätzungen und kein Verhütungsmittel.',
  },
  privacy: {
    pre: 'Deine Daten bleiben ',
    grad: 'bei dir',
    lede: 'Zyklusdaten gehören zu den persönlichsten Daten überhaupt. Ovavis bewahrt sie an einem einzigen Ort auf, auf deinem Handy.',
    items: [
      { t: 'Kein Konto', d: 'Öffne die App und leg los. Sie verlangt weder eine Anmeldung noch eine E-Mail-Adresse.' },
      { t: 'Kein Server', d: 'Nach dem Installieren fragt die App nur noch bei ihrer eigenen Adresse nach Updates. Eine Content Security Policy erlaubt Verbindungen nur zu dieser Adresse.' },
      { t: 'Verschlüsselt auf dem Gerät', d: 'Deine Daten liegen in IndexedDB und sind mit WebCrypto verschlüsselt. Eine Passphrase oder ein Passkey sperrt sie.' },
      { t: 'Backups in deiner Hand', d: 'Du exportierst eine Backup-Datei und legst sie ab, wo du möchtest. Backups lassen sich verschlüsseln.' },
    ],
  },
  features: {
    h: 'Alles, was du für deinen Zyklus brauchst',
    lede: 'Das sind echte Bildschirme der App, mit Demodaten.',
    phones: [
      { file: 'today.png', t: 'Heute', d: 'Ziehe am Zyklusring und sieh jeden Tag deines Zyklus, vergangene wie kommende. Tippe auf die Phase und erfahre, was in deinem Körper passiert.', alt: 'Der Bildschirm Heute mit dem Zyklusring an Zyklustag 12 im fruchtbaren Fenster und einer Tageskarte darunter' },
      { file: 'calendar.png', t: 'Kalender', d: 'Schau 12 Monate voraus. Wische zwischen den Monaten, halte einen Tag für eine Vorschau und ziehe über mehrere Tage, um eine Periode zu markieren.', alt: 'Der Bildschirm Kalender mit farbigen Tagen für Periode, fruchtbares Fenster und Eisprung' },
      { file: 'insights.png', t: 'Auswertung', d: 'Sieh Zyklusverlauf, Blutung und Schmerzen pro Tag, Symptommuster und alles, was du einträgst, nach Phase sortiert.', alt: 'Der Bildschirm Auswertung mit der durchschnittlichen Zykluslänge und einer Grafik zum Zyklusverlauf' },
      { file: 'today-light.png', t: 'Hell und dunkel', d: 'Folge der Einstellung deines Handys oder wähle einen Modus. Such dir einen von sechs Hintergründen aus, von Aurora bis Nacht.', alt: 'Der Bildschirm Heute im hellen Modus auf dem rosa Hintergrund Rosé' },
    ],
    items: [
      { t: 'Trag deinen Tag ein', d: 'Halte Blutung, Symptome und Stimmung mit Symbolen und Stärke fest. Du wählst selbst, welche Kategorien du erfasst.' },
      { t: 'Versteh deinen Zyklus', d: 'Die Auswertung zeigt Zykluslänge, Symptommuster und Hinweise zur Zyklusgesundheit.' },
      { t: 'Passend zu deiner Lebensphase', d: 'Wechsle in den Modus für Kinderwunsch, Schwangerschaft oder Perimenopause.' },
      { t: 'Verhütung im Blick', d: 'Verfolge Pille, Ring, Pflaster, Spritze, Implantat oder Spirale mit Erinnerungen für jeden Wechsel.' },
      { t: 'Eigene Erinnerungen', d: 'Lege Erinnerungen mit eigenem Titel und eigener Uhrzeit an und schick sie in deinen Kalender.' },
      { t: 'Ganz nach deinem Geschmack', d: 'Wähle den hellen oder dunklen Modus und einen von sechs Hintergründen. Die App gibt es auf Deutsch, Englisch und Spanisch.' },
      { t: 'Für deine Ärztin oder deinen Arzt', d: 'Erstelle auf dem Handy einen Bericht als PDF.' },
      { t: 'Von einer anderen App umziehen', d: 'Importiere deinen Verlauf aus Clue, Flo, drip und Mensinator.' },
      { t: 'Mit Sperre', d: 'Nutze eine Passphrase oder einen Passkey. Exportiere verschlüsselte Backups.' },
      { t: 'Auch offline', d: 'Die App lädt einmal und läuft dann ohne Verbindung.' },
    ],
    noticeStrong: 'Die Vorhersagen sind Schätzungen.',
    notice: 'Ovavis ist kein Verhütungsmittel. Nutze es nicht, um eine Schwangerschaft zu vermeiden.',
  },
  bgSec: {
    h: "Ein Hintergrund für jede Stimmung",
    lede: "Wähle einen von sechs Hintergründen und stelle Hell oder Dunkel passend zu deiner Stimmung ein. Ovavis kann auch der Einstellung deines Handys folgen.",
    bgLabel: "Hintergrund",
    modeLabel: "Darstellung",
    light: "Hell",
    dark: "Dunkel",
    names: ["Aurora","Rosé","Minze","Iris","Abend","Nacht"],
    alt: "Die Ansicht Heute mit dem Hintergrund {bg} im Modus {mode}",
  },
  share: {
    h: "Mit Partner:in teilen, ganz privat",
    lede: "Du wählst, was hineinkommt, und schickst es als Text, Bild oder Link. Dein Gegenüber sieht nur das.",
    note: "Der Link trägt die Daten hinter dem #-Zeichen. Browser senden diesen Teil nie an einen Server. Nur wer den Link bekommt, kann ihn lesen.",
    phones: [
      { file: "share.png", t: "Du wählst aus", d: "Such Phase, Gefühl und das, was dir guttut. Mehr wird nicht geteilt.", alt: "Das Blatt Mit Partner:in teilen mit Feldern für Gefühle und was hilft, einem Vorschautext und Schaltflächen für Text, Bild und Link" },
      { file: "partner.png", t: "Dein Gegenüber sieht", d: "Eine ruhige Seite mit Ideen für den Tag. Sie öffnet sich in jedem Browser und braucht keine App.", alt: "Die Seite für Partner:innen mit dem Titel Jemand teilt mit dir, wie es gerade geht, mit Phase, Tagen bis zur Periode und Ideen" },
    ],
  },
  switchSec: {
    pre: 'Nimm deinen ',
    grad: 'Verlauf mit',
    lede: 'Der Wechsel von einer anderen App heißt nicht, bei null anzufangen. Exportiere dort deine Daten und importiere die Datei in Ovavis. Die Datei wird auf deinem Handy gelesen und geht nirgendwohin sonst.',
    apps: [
      {
        name: 'Clue', file: 'ZIP mit JSON',
        steps: [
          'Tippe in Clue auf More, dann auf Settings, dann auf Download my data und auf Request data.',
          'Kopiere das Passwort, das die App anzeigt. Die E-Mail enthält es nicht.',
          'Öffne die E-Mail von Clue und lade die Datei herunter. Der Link läuft nach 72 Stunden ab.',
          'Wähle in Ovavis die ZIP-Datei und gib das Passwort ein. Ovavis öffnet sie auf deinem Handy.',
        ],
        note: 'Du musst nichts entpacken. Die Datei verlässt dein Handy nie. Die Menünamen in der deutschen Clue-App können anders lauten.',
        src: { label: 'Clue-Hilfe auf Englisch', href: 'https://support.helloclue.com/hc/en-us/articles/17320910724125-How-do-I-get-a-copy-of-my-Clue-data' },
      },
      {
        name: 'Flo', file: 'JSON',
        steps: [
          'Tippe in Flo auf dein Profilbild, dann auf Hilfe und auf Kontakt.',
          'Schick eine Nachricht, in der du einen Datenexport als JSON anfragst.',
          'Flo schickt die Datei per E-Mail. Das Passwort kommt möglicherweise in einer zweiten E-Mail.',
          'Flo gibt nicht an, wie lange das dauert.',
        ],
        note: 'Bekommst du eine ZIP-Datei, kannst du sie in Ovavis auswählen. Die Menüs können sich je nach App-Version unterscheiden.',
        src: { label: 'Flo-Hilfe auf Englisch', href: 'https://help.flo.health/hc/en-us/articles/360054973811-How-do-I-get-a-copy-of-my-data' },
      },
      {
        name: 'drip', file: 'CSV',
        steps: [
          'Öffne in drip die Einstellungen und such den Bereich Daten.',
          'Exportiere deine Daten. drip liefert eine CSV-Datei.',
          'Wähle Signal als Ziel und schick die Datei an deinen Chat Notiz an mich.',
          'Öffne diesen Chat und speichere die Datei auf deinem Handy.',
        ],
        note: 'Der Name des Exportmenüs kann sich je nach Version unterscheiden. Die drip-FAQ beschreibt den Weg über Signal.',
        src: { label: 'drip-FAQ auf Englisch', href: 'https://dripapp.org/faq.html' },
      },
      {
        name: 'Mensinator', file: 'JSON',
        steps: [
          'Öffne in Mensinator die Einstellungen und such die Exportfunktion.',
          'Exportiere deine Daten. Mensinator liefert eine JSON-Datei.',
          'Speichere die Datei an einem Ort, an dem du sie auf dem Handy wiederfindest.',
        ],
        note: 'Der genaue Name des Menüs kann sich je nach Version unterscheiden.',
        src: { label: 'Mensinator auf F-Droid', href: 'https://fdroid.gitlab.io/jekyll-fdroid/en/packages/com.mensinator.app/' },
      },
    ],
    note: 'Öffne danach Ovavis und tippe auf dem ersten Bildschirm auf den Import aus einer anderen App. Nutzt du Ovavis schon, geh in den Tab Du und öffne die Wiederherstellung oder den Import. Ovavis liest auch eine CSV-Datei aus jeder anderen App, wenn sie eine Datumsspalte und eine Spalte für Blutung oder Periode hat.',
  },
  install: {
    h: 'Ovavis in einer Minute installieren',
    lede: 'Ovavis läuft im Browser und lässt sich auf dem Home-Bildschirm installieren. Du brauchst keinen App-Store.',
    ios: { h: 'iPhone', steps: ['Öffne app.ovavis.com in Safari.', 'Tippe auf Teilen.', 'Tippe auf „Zum Home-Bildschirm“.', 'Öffne Ovavis vom Home-Bildschirm.'] },
    android: { h: 'Android', steps: ['Öffne app.ovavis.com in Chrome.', 'Tippe auf die Menütaste mit den drei Punkten.', 'Tippe auf „App installieren“ oder „Zum Startbildschirm hinzufügen“.', 'Öffne Ovavis vom Startbildschirm.'] },
    note: 'Die Daten im Browser-Tab und in der App auf dem Home-Bildschirm sind getrennt. Nutze von Anfang an die App auf dem Home-Bildschirm. Speichere ab und zu im Tab Du eine Backup-Datei, denn dein Handy hält die einzige Kopie.',
  },
  openSource: {
    h: 'Open Source, damit du nachprüfen kannst',
    lede: 'Du musst uns beim Datenschutz nicht aufs Wort glauben. Der gesamte Code liegt öffentlich auf GitHub. Lies ihn, such ihn nach Netzwerkaufrufen durch und bau die App selbst.',
    view: 'Quellcode ansehen',
    issue: 'Problem melden',
  },
  faq: {
    h: 'Fragen',
    items: [
      { q: 'Schickt Ovavis meine Daten irgendwohin?', a: 'Nein. Alle Daten bleiben auf deinem Handy. Die App hat kein Konto und keinen Server. Nach dem Installieren fragt sie nur noch bei ihrer eigenen Adresse nach Updates und schickt dabei keine Daten mit.' },
      { q: 'Was passiert, wenn ich mein Handy verliere?', a: 'Dein Handy hält die einzige Kopie. Exportiere ab und zu im Tab Du ein Backup und bewahre die Datei sicher auf. Auf einem neuen Handy kannst du sie importieren.' },
      { q: 'Kann ich mit Ovavis verhüten?', a: 'Nein. Die Vorhersagen sind Schätzungen. Ovavis kann eine Schwangerschaft nicht verhindern.' },
      { q: 'Kann ich meine Daten aus einer anderen App mitnehmen?', a: 'Ja. Ovavis importiert Dateien aus Clue, Flo, drip und Mensinator.', href: '#switch', link: 'So exportierst du aus jeder App.' },
      { q: 'Kann ich mit meinem Partner teilen, wie es mir geht?', a: 'Ja, wenn du das möchtest. Die App erstellt einen Text, ein Bild oder einen Link. Du wählst, was darin steht. Der Link trägt die Daten hinter dem #-Zeichen. Browser senden diesen Teil nie an einen Server, deshalb sieht die Website ihn nie. Jeder mit dem Link kann ihn lesen, wie bei jeder weitergeleiteten Nachricht.' },
      { q: 'Warum ist es eine Web-App?', a: 'Sie lässt sich aus dem Browser installieren und braucht daher kein Konto in einem App-Store. Sie läuft auf iPhone und Android.' },
      { q: 'Warum soll ich die App vom Home-Bildschirm nutzen?', a: 'Die Daten im Browser-Tab und in der App auf dem Home-Bildschirm sind getrennt. Füge Ovavis zuerst dem Home-Bildschirm hinzu und nutze nur diese Kopie.' },
    ],
  },
  footer: {
    tagline: 'Ein privater Periodentracker. Die Vorhersagen sind Schätzungen und kein Verhütungsmittel.',
    github: 'GitHub',
    roadmap: { label: 'Neuigkeiten', href: '/de/updates' },
    imprint: { label: 'Impressum', href: '/impressum' },
    privacy: { label: 'Datenschutz', href: '/datenschutz' },
  },
};


const es: Dict = {
  htmlLang: 'es',
  path: '/es/',
  title: 'Ovavis, un registro de periodo privado',
  description: 'Ovavis es un registro de periodo privado para iPhone y Android. Todos los datos se quedan en tu móvil. Sin cuenta, sin servidor, de código abierto.',
  ogLocale: 'es_ES',
  skip: 'Saltar al contenido',
  menu: 'Menú',
  close: 'Cerrar',
  mainNav: 'Principal',
  footerNav: 'Pie de página',
  langLabel: 'Idioma',
  nav: { privacy: 'Privacidad', features: 'Funciones', switch: 'Importar', install: 'Instalar', openSource: 'Código abierto', faq: 'Preguntas' },
  openApp: 'Abrir la app',
  hero: {
    icon: 'El icono de Ovavis, un anillo de satén con una V rosa',
    pre: 'Un registro de periodo que guarda tus datos ',
    grad: 'en tu móvil',
    lede: 'Ovavis registra tu ciclo, predice tu próximo periodo y te muestra patrones en tu historial. No tiene cuenta ni servidor. Tus datos nunca salen del dispositivo.',
    install: 'Instalar en tu móvil',
    note: 'Gratis y de código abierto. Funciona en iPhone y Android. Las predicciones son estimaciones y no sirven como anticonceptivos.',
  },
  privacy: {
    pre: 'Tus datos se quedan ',
    grad: 'contigo',
    lede: 'Los datos del ciclo están entre los más personales que existen. Ovavis los guarda en un solo lugar, tu móvil.',
    items: [
      { t: 'Sin cuenta', d: 'Abre la app y empieza. No pide registro ni correo electrónico.' },
      { t: 'Sin servidor', d: 'Después de instalarla, la app solo consulta su propia dirección para buscar actualizaciones. Una Content Security Policy solo permite conexiones a esa dirección.' },
      { t: 'Cifrado en el dispositivo', d: 'Tus datos están en IndexedDB y cifrados con WebCrypto. Una frase de contraseña o una llave de acceso los protege.' },
      { t: 'Copias de seguridad en tus manos', d: 'Exportas un archivo de copia de seguridad y lo guardas donde quieras. Puedes cifrarlo.' },
    ],
  },
  features: {
    h: 'Todo lo que necesitas para seguir tu ciclo',
    lede: 'Estas son pantallas reales de la app, con datos de ejemplo.',
    phones: [
      { file: 'today.png', t: 'Hoy', d: 'Desliza por el anillo del ciclo para ver cualquier día, pasado o futuro. Toca la fase para saber qué ocurre en tu cuerpo.', alt: 'La pantalla Hoy con el anillo del ciclo en el día 12 de la ventana fértil y una tarjeta del día debajo' },
      { file: 'calendar.png', t: 'Calendario', d: 'Mira 12 meses por delante. Desliza entre meses, mantén pulsado un día para ver una vista previa y arrastra por varios días para marcar un periodo.', alt: 'La pantalla Calendario con días de colores para el periodo, la ventana fértil y la ovulación' },
      { file: 'insights.png', t: 'Análisis', d: 'Consulta el historial del ciclo, el flujo menstrual y el dolor por día, los patrones de síntomas y todo lo que registras, ordenado por fase.', alt: 'La pantalla Análisis con la duración media del ciclo y un gráfico del historial' },
      { file: 'today-light.png', t: 'Claro y oscuro', d: 'Sigue el ajuste de tu móvil o elige un modo. Escoge uno de seis fondos, de Aurora a Noche.', alt: 'La pantalla Hoy en modo claro con el fondo rosa Rosé' },
    ],
    items: [
      { t: 'Registra tu día', d: 'Anota el flujo menstrual, los síntomas y el ánimo con iconos e intensidad. Tú eliges qué categorías registrar.' },
      { t: 'Entiende tu ciclo', d: 'Los análisis muestran la duración del ciclo, patrones de síntomas y notas sobre la salud del ciclo.' },
      { t: 'Se adapta a tu etapa', d: 'Cambia al modo de búsqueda de embarazo, embarazo o perimenopausia.' },
      { t: 'Anticonceptivos al día', d: 'Sigue la píldora, el anillo, el parche, la inyección, el implante o el DIU con recordatorios para cada cambio.' },
      { t: 'Tus propios recordatorios', d: 'Crea recordatorios con tu título y tu hora, y envíalos a tu calendario.' },
      { t: 'A tu manera', d: 'Elige el modo claro u oscuro y uno de seis fondos. Úsala en español, inglés o alemán.' },
      { t: 'Para tu consulta médica', d: 'Crea un informe en PDF en tu móvil para llevar a la consulta.' },
      { t: 'Cambia desde otra app', d: 'Importa tu historial de Clue, Flo, drip y Mensinator.' },
      { t: 'Con bloqueo', d: 'Usa una frase de contraseña o una llave de acceso. Exporta copias de seguridad cifradas.' },
      { t: 'También sin conexión', d: 'La app se carga una vez y después funciona sin conexión.' },
    ],
    noticeStrong: 'Las predicciones son estimaciones.',
    notice: 'Ovavis no sirve como anticonceptivo. No lo uses para evitar un embarazo.',
  },
  bgSec: {
    h: 'Un fondo para cada estado de ánimo',
    lede: 'Elige uno de seis fondos y ajusta el modo claro u oscuro a tu gusto. Ovavis también puede seguir el ajuste de tu móvil.',
    bgLabel: 'Fondo',
    modeLabel: 'Apariencia',
    light: 'Claro',
    dark: 'Oscuro',
    names: ['Aurora', 'Rosé', 'Menta', 'Iris', 'Atardecer', 'Noche'],
    alt: 'La pantalla Hoy con el fondo {bg} en modo {mode}',
  },
  share: {
    h: 'Compartir con tu pareja, en privado',
    lede: 'Elige qué incluir y envíalo como texto, imagen o enlace. Tu pareja solo ve eso.',
    note: 'El enlace guarda los datos después del símbolo #. Los navegadores nunca envían esa parte a un servidor, así que solo puede leerla quien reciba el enlace.',
    phones: [
      { file: 'share.png', t: 'Tú eliges', d: 'Escoge tu fase, cómo te sientes y qué te ayuda. No se comparte nada más.', alt: 'La hoja Compartir con tu pareja con opciones de cómo te sientes y qué te ayuda, un texto de vista previa y botones para compartir texto, imagen o enlace' },
      { file: 'partner.png', t: 'Tu pareja ve', d: 'Una página tranquila con ideas para el día. Se abre en cualquier navegador y no necesita la app.', alt: 'La página para la pareja con el título Alguien ha compartido cómo se encuentra, con la fase, los días que faltan para el periodo y varias ideas' },
    ],
  },
  switchSec: {
    pre: 'Trae tu ',
    grad: 'historial',
    lede: 'Cambiar de app no significa empezar de cero. Exporta tus datos allí e importa el archivo en Ovavis. El archivo se lee en tu móvil y no va a ningún otro sitio.',
    apps: [
      {
        name: 'Clue', file: 'ZIP con JSON',
        steps: [
          'En Clue, toca More, luego Settings, luego Download my data y después Request data.',
          'Copia la contraseña que muestra la app. El correo no la incluye.',
          'Abre el correo de Clue y descarga el archivo. El enlace caduca a las 72 horas.',
          'En Ovavis, elige el archivo ZIP y escribe la contraseña. Ovavis lo abre en tu móvil.',
        ],
        note: 'No hace falta descomprimir nada. El archivo nunca sale de tu móvil. Los nombres de los menús pueden ser distintos en la app de Clue en español.',
        src: { label: 'Ayuda de Clue en inglés', href: 'https://support.helloclue.com/hc/en-us/articles/17320910724125-How-do-I-get-a-copy-of-my-Clue-data' },
      },
      {
        name: 'Flo', file: 'JSON',
        steps: [
          'En Flo, toca tu avatar, luego Ayuda y después Contacto.',
          'Envía un mensaje en el que pidas una exportación de tus datos en JSON.',
          'Flo te manda el archivo por correo. Es posible que envíe la contraseña en un segundo correo.',
          'Flo no indica cuánto tarda.',
        ],
        note: 'Si recibes un archivo ZIP, también puedes elegirlo en Ovavis. Los menús pueden cambiar según la versión de la app.',
        src: { label: 'Ayuda de Flo en inglés', href: 'https://help.flo.health/hc/en-us/articles/360054973811-How-do-I-get-a-copy-of-my-data' },
      },
      {
        name: 'drip', file: 'CSV',
        steps: [
          'En drip, abre los ajustes y busca la sección de datos.',
          'Exporta tus datos. drip te da un archivo CSV.',
          'Elige Signal como destino y envía el archivo a tu chat Nota para mí.',
          'Abre ese chat y guarda el archivo en tu móvil.',
        ],
        note: 'El nombre del menú de exportación puede variar según la versión. Las preguntas frecuentes de drip describen el camino a través de Signal.',
        src: { label: 'Preguntas frecuentes de drip, en inglés', href: 'https://dripapp.org/faq.html' },
      },
      {
        name: 'Mensinator', file: 'JSON',
        steps: [
          'En Mensinator, abre los ajustes y busca la opción de exportar.',
          'Exporta tus datos. Mensinator te da un archivo JSON.',
          'Guarda el archivo en un sitio donde lo encuentres en tu móvil.',
        ],
        note: 'El nombre exacto del menú puede variar según la versión.',
        src: { label: 'Mensinator en F-Droid', href: 'https://fdroid.gitlab.io/jekyll-fdroid/en/packages/com.mensinator.app/' },
      },
    ],
    note: 'Después abre Ovavis y toca la opción de importar desde otra app en la primera pantalla. Si ya usas Ovavis, ve a Tú y abre Restaurar o importar. Ovavis también lee un CSV de cualquier otra app si tiene una columna de fecha y otra de flujo menstrual o periodo.',
  },
  install: {
    h: 'Instala Ovavis en un minuto',
    lede: 'Ovavis funciona en el navegador y se instala en tu pantalla de inicio. No necesita tienda de aplicaciones.',
    ios: { h: 'iPhone', steps: ['Abre app.ovavis.com en Safari.', 'Toca el botón Compartir.', 'Toca Añadir a pantalla de inicio.', 'Abre Ovavis desde la pantalla de inicio.'] },
    android: { h: 'Android', steps: ['Abre app.ovavis.com en Chrome.', 'Toca el botón de menú con tres puntos.', 'Toca Instalar app o Añadir a pantalla de inicio.', 'Abre Ovavis desde la pantalla de inicio.'] },
    note: 'Los datos de la pestaña del navegador y los de la app en la pantalla de inicio están separados. Usa la app de la pantalla de inicio desde el principio. Guarda de vez en cuando una copia de seguridad en Tú, porque tu móvil tiene la única copia.',
  },
  openSource: {
    h: 'Código abierto, para que lo compruebes',
    lede: 'No tienes que fiarte de nuestra palabra sobre la privacidad. Todo el código es público en GitHub. Léelo, busca en él llamadas de red y compila la app por tu cuenta.',
    view: 'Ver el código',
    issue: 'Informar de un problema',
  },
  faq: {
    h: 'Preguntas',
    items: [
      { q: '¿Ovavis envía mis datos a algún sitio?', a: 'No. Todos los datos se quedan en tu móvil. La app no tiene cuenta ni servidor. Después de instalarla, solo consulta su propia dirección para buscar actualizaciones y no envía ningún dato.' },
      { q: '¿Qué pasa si pierdo el móvil?', a: 'Tu móvil tiene la única copia. Exporta de vez en cuando una copia de seguridad en Tú y guarda el archivo en un lugar seguro. Podrás importarlo en un móvil nuevo.' },
      { q: '¿Puedo usar Ovavis como anticonceptivo?', a: 'No. Las predicciones son estimaciones. Ovavis no puede evitar un embarazo.' },
      { q: '¿Puedo traer mis datos de otra app?', a: 'Sí. Ovavis importa archivos de Clue, Flo, drip y Mensinator.', href: '#switch', link: 'Mira cómo exportar desde cada app.' },
      { q: '¿Puedo compartir cómo me siento con mi pareja?', a: 'Sí, si quieres. La app crea un texto, una imagen o un enlace. Tú eliges qué incluye. El enlace guarda los datos después del símbolo #. Los navegadores nunca envían esa parte a un servidor, así que la web nunca la ve. Cualquiera que tenga el enlace puede leerlo, como con cualquier mensaje que reenvíes.' },
      { q: '¿Por qué es una app web?', a: 'Se instala desde el navegador, así que no necesitas una cuenta en una tienda de aplicaciones. Funciona en iPhone y Android.' },
      { q: '¿Por qué debo usar la app de la pantalla de inicio?', a: 'Los datos de la pestaña del navegador y los de la app en la pantalla de inicio están separados. Añade primero Ovavis a la pantalla de inicio y usa solo esa copia.' },
    ],
  },
  footer: {
    tagline: 'Un registro de periodo privado. Las predicciones son estimaciones y no sirven como anticonceptivos.',
    github: 'GitHub',
    roadmap: { label: 'Novedades', href: '/es/updates' },
    imprint: { label: 'Aviso legal (en inglés)', href: '/imprint' },
    privacy: { label: 'Privacidad (en inglés)', href: '/privacy' },
  },
};

export const dicts: Record<Lang, Dict> = { en, de, es };
