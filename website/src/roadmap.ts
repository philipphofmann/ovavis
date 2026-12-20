// All roadmap content lives in this file. Edit it, then build.
// Add a new release at the top of `released`. Use a "YYYY-MM-DD" date.
// Do not promise dates for items under `coming` or `later`.

export type Lang = 'en' | 'de';
type Text = { t: string; d: string };
export type Entry = { en: Text; de: Text };
export type Release = { date: string; items: Entry[] };

export const copy = {
  en: {
    path: '/updates',
    feedPath: '/updates.xml',
    title: 'What is new',
    metaTitle: 'What is new | Ovavis',
    description: 'New features and updates in Ovavis, newest first.',
    lede: 'New features and updates in the app, newest first. Your installed app updates itself.',
    feed: 'Follow updates with a feed reader',
    feedTitle: 'What is new in Ovavis',
    feedIntro: 'New in Ovavis on',
    back: 'Back to Ovavis',
    sections: { coming: 'Coming next', later: 'Later', released: 'Released', notPlanned: 'Not planned' },
    intro: {
      coming: 'Work that is on the test version or planned soon.',
      later: 'Ideas that may come. Nothing here is a promise.',
      released: 'What you can do in the app now, newest first.',
      notPlanned: 'Things we leave out, with the reason.',
    },
  },
  de: {
    path: '/de/updates',
    feedPath: '/de/updates.xml',
    title: 'Neuigkeiten',
    metaTitle: 'Neuigkeiten | Ovavis',
    description: 'Neue Funktionen und Updates in Ovavis, das Neueste zuerst.',
    lede: 'Neue Funktionen und Updates der App, das Neueste zuerst. Deine installierte App aktualisiert sich selbst.',
    feed: 'Updates im Feedreader verfolgen',
    feedTitle: 'Neuigkeiten in Ovavis',
    feedIntro: 'Neu in Ovavis am',
    back: 'Zurück zu Ovavis',
    sections: { coming: 'Als Nächstes', later: 'Später', released: 'Veröffentlicht', notPlanned: 'Nicht geplant' },
    intro: {
      coming: 'Arbeit, die in der Testversion steckt oder bald ansteht.',
      later: 'Ideen, die kommen können. Nichts davon ist ein Versprechen.',
      released: 'Das kannst du jetzt in der App tun, das Neueste zuerst.',
      notPlanned: 'Das lassen wir weg, jeweils mit Begründung.',
    },
  },
} as const;

export const coming: Entry[] = [
  {
    en: { t: 'Better status bar on iPhone in light mode', d: 'We check that the text in the status bar stays easy to read on a real iPhone.' },
    de: { t: 'Bessere Statusleiste auf dem iPhone im hellen Modus', d: 'Wir prüfen auf einem echten iPhone, ob der Text in der Statusleiste gut lesbar bleibt.' },
  },
  {
    en: { t: 'Expert review of the phase tips', d: 'A professional reads the tips and the wording of the sentences you can share with others.' },
    de: { t: 'Fachliche Prüfung der Phasentipps', d: 'Eine Fachperson liest die Tipps und die Formulierungen der Sätze, die du anderen sagen kannst.' },
  },
];

export const later: Entry[] = [
  {
    en: { t: 'Skin photo diary', d: 'Take photos of your skin and keep them on your phone, encrypted like the rest of your data. Compare two days side by side. The app does not analyze the photos.' },
    de: { t: 'Hauttagebuch mit Fotos', d: 'Mach Fotos deiner Haut und bewahre sie verschlüsselt auf deinem Handy auf, so wie deine übrigen Daten. Vergleiche zwei Tage nebeneinander. Die App wertet die Fotos nicht aus.' },
  },
];

export const released: Release[] = [
  {
    date: '2026-12-20',
    items: [
      {
        en: { t: 'Quieter backup reminder', d: 'The backup hint left Today. A dot on You shows when a backup is due, and with reminders on, a notification asks about once a month. Notifications show the Ovavis logo in the status bar.' },
        de: { t: 'Leiserer Backup-Hinweis', d: 'Der Backup-Hinweis ist nicht mehr auf Heute. Ein Punkt auf Du zeigt, wann ein Backup fällig ist, und mit Erinnerungen fragt etwa einmal im Monat eine Mitteilung. Mitteilungen zeigen das Ovavis-Logo in der Statusleiste.' },
      },
      {
        en: { t: 'Shorter source links', d: 'Each tip shows its source as a small chip with the year. Tap it to open the study.' },
        de: { t: 'Kürzere Quellenangaben', d: 'Jeder Tipp zeigt seine Quelle als kleinen Chip mit Jahr. Tipp darauf, um die Studie zu öffnen.' },
      },
      {
        en: { t: 'Tips and sharing on Today', d: 'Two buttons below the day card open the tips for today and the sharing screen for your partner.' },
        de: { t: 'Tipps und Teilen auf Heute', d: 'Zwei Knöpfe unter der Tageskarte öffnen die Tipps für heute und das Teilen mit Partner:in.' },
      },
      {
        en: { t: 'Share with your partner', d: 'Choose what to share, such as your phase, how you feel and what helps you. Send it as text, as an image or as a link. The link keeps the data after the # mark, which browsers do not send to any server.' },
        de: { t: 'Mit Partner:in teilen', d: 'Wähle, was du teilst, etwa deine Phase, wie du dich fühlst und was dir hilft. Schick es als Text, als Bild oder als Link. Der Link legt die Daten hinter dem #-Zeichen ab, und Browser schicken diesen Teil an keinen Server.' },
      },
      {
        en: { t: 'Phase tips with sources', d: 'Get sentences that tell others how you feel, at three levels of detail. Get self-care tips for your phase, each with a scientific source. A card on Today shows them after you log a mood or cramps.' },
        de: { t: 'Phasentipps mit Quellen', d: 'Bekomm Sätze, mit denen du anderen sagst, wie es dir geht, in drei Detailstufen. Bekomm Selbstfürsorge-Tipps für deine Phase, jeweils mit wissenschaftlicher Quelle. Eine Karte auf Heute zeigt sie, nachdem du eine Stimmung oder Krämpfe einträgst.' },
      },
      {
        en: { t: 'Longer onboarding', d: 'Choose what you want to track and take a short tour of the tabs. You can open the tour again under You.' },
        de: { t: 'Längere Einführung', d: 'Wähle, was du erfassen möchtest, und mach eine kurze Tour durch die Tabs. Die Tour kannst du unter Du jederzeit erneut öffnen.' },
      },
      {
        en: { t: 'More skin tags', d: 'Log redness, blackheads, sensitive skin and chin or jaw breakouts. Skin breakout has an intensity now.' },
        de: { t: 'Mehr Hauttags', d: 'Trag Rötungen, Mitesser, empfindliche Haut und Unreinheiten an Kinn oder Kiefer ein. Hautunreinheiten haben jetzt eine Stärke.' },
      },
      {
        en: { t: 'German website', d: 'The Ovavis website is now also available in German.' },
        de: { t: 'Website auf Deutsch', d: 'Die Website von Ovavis gibt es jetzt auch auf Deutsch.' },
      },
    ],
  },
  {
    date: '2026-12-18',
    items: [
      {
        en: { t: 'Light mode and six backgrounds', d: 'Follow your phone setting or choose light or dark. Pick a background from Aurora to Night.' },
        de: { t: 'Heller Modus und sechs Hintergründe', d: 'Folge der Einstellung deines Handys oder wähle hell oder dunkel. Such dir einen Hintergrund von Aurora bis Nacht aus.' },
      },
      {
        en: { t: 'Import from other apps', d: 'Bring your history from Clue, Flo, drip and Mensinator. Ovavis opens the password-protected Clue ZIP file directly. Step-by-step guides are in the app and on this website.' },
        de: { t: 'Import aus anderen Apps', d: 'Nimm deinen Verlauf aus Clue, Flo, drip und Mensinator mit. Ovavis öffnet die passwortgeschützte ZIP-Datei von Clue direkt. Anleitungen findest du in der App und auf dieser Website.' },
      },
      {
        en: { t: 'German app', d: 'Ovavis follows your phone language. You can switch the language under You.' },
        de: { t: 'App auf Deutsch', d: 'Ovavis richtet sich nach der Sprache deines Handys. Unter Du kannst du die Sprache wechseln.' },
      },
      {
        en: { t: 'Birth control tracking', d: 'Follow the pill, ring, patch, injection, implant or IUD. Get reminders for each change.' },
        de: { t: 'Verhütung im Blick', d: 'Verfolge Pille, Ring, Pflaster, Spritze, Implantat oder Spirale. Lass dich an jeden Wechsel erinnern.' },
      },
      {
        en: { t: 'Your own reminders', d: 'Set a title, a time and weekdays, and add the reminder to your calendar.' },
        de: { t: 'Eigene Erinnerungen', d: 'Lege Titel, Uhrzeit und Wochentage fest und füge die Erinnerung deinem Kalender hinzu.' },
      },
      {
        en: { t: 'Pregnancy week by week', d: 'Read about size, development and common experiences for weeks 4 to 40.' },
        de: { t: 'Schwangerschaft Woche für Woche', d: 'Lies zu den Wochen 4 bis 40 über Größe, Entwicklung und typische Erfahrungen.' },
      },
      {
        en: { t: 'More ways to see your cycle', d: 'Drag along the cycle ring to see any day. Open a day card for its entries or predictions. Swipe through days and months, hold a calendar day for a preview and drag to mark a period.' },
        de: { t: 'Mehr Einblick in deinen Zyklus', d: 'Zieh am Zyklusring und sieh jeden Tag. Öffne eine Tageskarte mit den Einträgen oder Vorhersagen. Wisch durch Tage und Monate, halte einen Kalendertag für eine Vorschau und zieh über Tage, um eine Periode zu markieren.' },
      },
      {
        en: { t: 'More in Insights', d: 'See flow and pain by day, symptom patterns, mood, energy and sleep trends, cycle health notes and an overview of everything you track. Phase explainers tell you what happens in your body.' },
        de: { t: 'Mehr in der Auswertung', d: 'Sieh Blutung und Schmerzen pro Tag, Symptommuster, Verläufe für Stimmung, Energie und Schlaf, Hinweise zur Zyklusgesundheit und eine Übersicht über alles, was du erfasst. Phasenerklärungen sagen dir, was in deinem Körper passiert.' },
      },
      {
        en: { t: 'More to log', d: 'Log with icons and intensity for pain and body symptoms. Choose which categories you track. New optional categories cover period products, skin, mind, ailments, sleep duration, supplements, vulva and vagina, and urine.' },
        de: { t: 'Mehr zum Eintragen', d: 'Trag mit Symbolen und Stärke für Schmerzen und Körpersymptome ein. Wähle, welche Kategorien du erfasst. Neue optionale Kategorien betreffen Periodenprodukte, Haut, Psyche, Beschwerden, Schlafdauer, Nahrungsergänzung, Vulva und Vagina sowie Urin.' },
      },
      {
        en: { t: 'The new name and icon', d: 'The app and website are now called Ovavis. The code is open source under GPL-3.0.' },
        de: { t: 'Neuer Name und neues Symbol', d: 'App und Website heißen jetzt Ovavis. Der Code ist Open Source unter der GPL-3.0.' },
      },
    ],
  },
  {
    date: '2026-12-17',
    items: [
      {
        en: { t: 'First version', d: 'Track your cycle and get a forecast for the next 12 months in the calendar. All data stays on your phone.' },
        de: { t: 'Erste Version', d: 'Verfolge deinen Zyklus und sieh im Kalender eine Vorhersage für die nächsten 12 Monate. Alle Daten bleiben auf deinem Handy.' },
      },
      {
        en: { t: 'Ovulation detection and symptom forecast', d: 'Ovavis detects ovulation from your entries and forecasts symptoms from your own history.' },
        de: { t: 'Eisprung-Erkennung und Symptomvorhersage', d: 'Ovavis erkennt den Eisprung aus deinen Einträgen und sagt Symptome anhand deines eigenen Verlaufs voraus.' },
      },
      {
        en: { t: 'Unlock with a passkey', d: 'Lock the app with a passphrase or a passkey.' },
        de: { t: 'Entsperren mit Passkey', d: 'Sperre die App mit einer Passphrase oder einem Passkey.' },
      },
      {
        en: { t: 'Update button', d: 'The app tells you when a new version is ready and lets you update. Scrolling is smoother too.' },
        de: { t: 'Update-Knopf', d: 'Die App sagt dir, wenn eine neue Version bereitsteht, und lässt dich aktualisieren. Das Scrollen läuft außerdem flüssiger.' },
      },
    ],
  },
];

export const notPlanned: { en: Text; de: Text }[] = [
  {
    en: { t: 'Live sharing with a partner', d: 'It needs a server, and Ovavis keeps your data on your phone. The phase tips already give you sentences to share.' },
    de: { t: 'Live-Teilen mit Partner oder Partnerin', d: 'Dafür braucht es einen Server, und Ovavis hält deine Daten auf deinem Handy. Die Phasentipps geben dir schon Sätze zum Weitergeben.' },
  },
  {
    en: { t: 'Wearables and Apple Health', d: 'They need a native app. Ovavis is a web app that installs from the browser.' },
    de: { t: 'Wearables und Apple Health', d: 'Dafür braucht es eine native App. Ovavis ist eine Web-App, die sich aus dem Browser installieren lässt.' },
  },
  {
    en: { t: 'Community', d: 'It needs a server and would put your posts outside your phone.' },
    de: { t: 'Community', d: 'Dafür braucht es einen Server, und deine Beiträge lägen außerhalb deines Handys.' },
  },
  {
    en: { t: 'Birth control claims', d: 'Predictions are estimates. Ovavis cannot prevent pregnancy.' },
    de: { t: 'Verhütung durch die App', d: 'Die Vorhersagen sind Schätzungen. Ovavis kann eine Schwangerschaft nicht verhindern.' },
  },
];

export function formatDate(date: string, lang: Lang): string {
  return new Date(date + 'T00:00:00Z').toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
