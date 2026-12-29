// All roadmap content lives in this file. Edit it, then build.
// Add a new release at the top of `released`. Use a "YYYY-MM-DD" date.
// Do not promise dates for items under `coming` or `later`.

export type Lang = 'en' | 'de' | 'es';
type Text = { t: string; d: string };
export type Entry = { en: Text; de: Text; es: Text };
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
  es: {
    path: '/es/updates',
    feedPath: '/es/updates.xml',
    title: 'Novedades',
    metaTitle: 'Novedades | Ovavis',
    description: 'Funciones nuevas y actualizaciones de Ovavis, lo más reciente primero.',
    lede: 'Funciones nuevas y actualizaciones de la app, lo más reciente primero. Tu app instalada se actualiza sola.',
    feed: 'Seguir las novedades con un lector de feeds',
    feedTitle: 'Novedades de Ovavis',
    feedIntro: 'Novedades de Ovavis del',
    back: 'Volver a Ovavis',
    sections: { coming: 'Próximamente', later: 'Más adelante', released: 'Publicado', notPlanned: 'No previsto' },
    intro: {
      coming: 'Trabajo que ya está en la versión de prueba o que llegará pronto.',
      later: 'Ideas que pueden llegar. Nada de esto es una promesa.',
      released: 'Lo que ya puedes hacer en la app, lo más reciente primero.',
      notPlanned: 'Lo que dejamos fuera, con el motivo.',
    },
  },
} as const;

export const coming: Entry[] = [
  {
    en: { t: 'Better status bar on iPhone in light mode', d: 'We check that the text in the status bar stays easy to read on a real iPhone.' },
    de: { t: 'Bessere Statusleiste auf dem iPhone im hellen Modus', d: 'Wir prüfen auf einem echten iPhone, ob der Text in der Statusleiste gut lesbar bleibt.' },
    es: { t: 'Mejor barra de estado en iPhone en modo claro', d: 'Comprobamos en un iPhone real que el texto de la barra de estado se siga leyendo bien.' },
  },
  {
    en: { t: 'Expert review of the phase tips', d: 'A professional reads the tips and the wording of the sentences you can share with others.' },
    de: { t: 'Fachliche Prüfung der Phasentipps', d: 'Eine Fachperson liest die Tipps und die Formulierungen der Sätze, die du anderen sagen kannst.' },
    es: { t: 'Revisión de los consejos de cada fase por una persona experta', d: 'Una profesional lee los consejos y la redacción de las frases que puedes compartir con otras personas.' },
  },
];

export const later: Entry[] = [
  {
    en: { t: 'Skin photo diary', d: 'Take photos of your skin and keep them on your phone, encrypted like the rest of your data. Compare two days side by side. The app does not analyze the photos.' },
    de: { t: 'Hauttagebuch mit Fotos', d: 'Mach Fotos deiner Haut und bewahre sie verschlüsselt auf deinem Handy auf, so wie deine übrigen Daten. Vergleiche zwei Tage nebeneinander. Die App wertet die Fotos nicht aus.' },
    es: { t: 'Diario fotográfico de la piel', d: 'Haz fotos de tu piel y guárdalas en tu móvil, cifradas como el resto de tus datos. Compara dos días lado a lado. La app no analiza las fotos.' },
  },
];

export const released: Release[] = [
  {
    date: '2026-12-29',
    items: [
      {
        en: { t: 'Late periods', d: 'When your period does not start on the expected day, Ovavis shows how many days it is late.' },
        de: { t: 'Verspätete Periode', d: 'Beginnt deine Periode nicht am erwarteten Tag, zeigt Ovavis, seit wie vielen Tagen sie überfällig ist.' },
        es: { t: 'Retrasos del periodo', d: 'Si tu periodo no empieza el día previsto, Ovavis muestra cuántos días de retraso lleva.' },
      },
      {
        en: { t: 'Safer backup restore', d: 'Replace now keeps your data when an import fails, and removes old settings when it succeeds.' },
        de: { t: 'Sicherere Wiederherstellung', d: 'Ersetzen behält jetzt deine Daten, wenn ein Import fehlschlägt, und entfernt alte Einstellungen, wenn er gelingt.' },
        es: { t: 'Restauración más segura', d: 'Reemplazar ahora conserva tus datos si la importación falla y elimina los ajustes antiguos si termina bien.' },
      },
      {
        en: { t: 'Passkey stays on', d: 'Your passkey keeps working when you change your passphrase.' },
        de: { t: 'Passkey bleibt aktiv', d: 'Dein Passkey funktioniert weiter, wenn du deine Passphrase änderst.' },
        es: { t: 'La llave de acceso sigue activa', d: 'Tu llave de acceso sigue funcionando cuando cambias la frase de contraseña.' },
      },
      {
        en: { t: 'Smaller fixes', d: 'The symptom forecast works with a long history, the fertile window is rounded at month edges, and Today moves on after midnight.' },
        de: { t: 'Kleinere Korrekturen', d: 'Die Symptomvorhersage funktioniert auch bei langem Verlauf, das fruchtbare Fenster ist an Monatsgrenzen abgerundet und Heute springt nach Mitternacht weiter.' },
        es: { t: 'Pequeñas correcciones', d: 'La previsión de síntomas funciona con un historial largo, la ventana fértil se redondea al cambiar de mes y Hoy avanza pasada la medianoche.' },
      },
    ],
  },
  {
    date: '2026-12-20',
    items: [
      {
        en: { t: 'Skin tracking on by default', d: 'New users see the skin category in the log sheet. You can turn it off during setup or under You.' },
        de: { t: 'Haut standardmäßig dabei', d: 'Neue Nutzerinnen und Nutzer sehen die Kategorie Haut beim Eintragen. Du kannst sie bei der Einrichtung oder unter Du ausschalten.' },
        es: { t: 'Piel activada por defecto', d: 'Quienes empiezan ven la categoría Piel al registrar. Puedes desactivarla durante la configuración o en Tú.' },
      },
      {
        en: { t: 'Quieter backup reminder', d: 'The backup hint left Today. A dot on You shows when a backup is due, and with reminders on, a notification asks about once a month. Notifications show the Ovavis logo in the status bar.' },
        de: { t: 'Leiserer Backup-Hinweis', d: 'Der Backup-Hinweis ist nicht mehr auf Heute. Ein Punkt auf Du zeigt, wann ein Backup fällig ist, und mit Erinnerungen fragt etwa einmal im Monat eine Mitteilung. Mitteilungen zeigen das Ovavis-Logo in der Statusleiste.' },
        es: { t: 'Aviso de copia de seguridad más discreto', d: 'El aviso de copia de seguridad ya no aparece en Hoy. Un punto en Tú indica cuándo toca hacer una copia y, con los recordatorios activados, una notificación te lo recuerda más o menos una vez al mes. Las notificaciones muestran el logotipo de Ovavis en la barra de estado.' },
      },
      {
        en: { t: 'Shorter source links', d: 'Each tip shows its source as a small chip with the year. Tap it to open the study.' },
        de: { t: 'Kürzere Quellenangaben', d: 'Jeder Tipp zeigt seine Quelle als kleinen Chip mit Jahr. Tipp darauf, um die Studie zu öffnen.' },
        es: { t: 'Enlaces a fuentes más cortos', d: 'Cada consejo muestra su fuente como una pequeña etiqueta con el año. Tócala para abrir el estudio.' },
      },
      {
        en: { t: 'Tips and sharing on Today', d: 'Two buttons below the day card open the tips for today and the sharing screen for your partner.' },
        de: { t: 'Tipps und Teilen auf Heute', d: 'Zwei Knöpfe unter der Tageskarte öffnen die Tipps für heute und das Teilen mit Partner:in.' },
        es: { t: 'Consejos y compartir en Hoy', d: 'Dos botones bajo la tarjeta del día abren los consejos para hoy y la pantalla para compartir con tu pareja.' },
      },
      {
        en: { t: 'Share with your partner', d: 'Choose what to share, such as your phase, how you feel and what helps you. Send it as text, as an image or as a link. The link keeps the data after the # mark, which browsers do not send to any server.' },
        de: { t: 'Mit Partner:in teilen', d: 'Wähle, was du teilst, etwa deine Phase, wie du dich fühlst und was dir hilft. Schick es als Text, als Bild oder als Link. Der Link legt die Daten hinter dem #-Zeichen ab, und Browser schicken diesen Teil an keinen Server.' },
        es: { t: 'Compartir con tu pareja', d: 'Elige qué compartir, por ejemplo tu fase, cómo te sientes y qué te ayuda. Envíalo como texto, como imagen o como enlace. El enlace guarda los datos después del símbolo #, y los navegadores no envían esa parte a ningún servidor.' },
      },
      {
        en: { t: 'Phase tips with sources', d: 'Get sentences that tell others how you feel, at three levels of detail. Get self-care tips for your phase, each with a scientific source. A card on Today shows them after you log a mood or cramps.' },
        de: { t: 'Phasentipps mit Quellen', d: 'Bekomm Sätze, mit denen du anderen sagst, wie es dir geht, in drei Detailstufen. Bekomm Selbstfürsorge-Tipps für deine Phase, jeweils mit wissenschaftlicher Quelle. Eine Karte auf Heute zeigt sie, nachdem du eine Stimmung oder Krämpfe einträgst.' },
        es: { t: 'Consejos por fase con fuentes', d: 'Recibe frases para contarle a otras personas cómo te sientes, en tres niveles de detalle. Recibe consejos de autocuidado para tu fase, cada uno con una fuente científica. Una tarjeta en Hoy los muestra cuando registras un estado de ánimo o cólicos.' },
      },
      {
        en: { t: 'Longer onboarding', d: 'Choose what you want to track and take a short tour of the tabs. You can open the tour again under You.' },
        de: { t: 'Längere Einführung', d: 'Wähle, was du erfassen möchtest, und mach eine kurze Tour durch die Tabs. Die Tour kannst du unter Du jederzeit erneut öffnen.' },
        es: { t: 'Introducción más completa', d: 'Elige qué quieres registrar y haz un breve recorrido por las pestañas. Puedes volver a abrir el recorrido en Tú.' },
      },
      {
        en: { t: 'More skin tags', d: 'Log redness, blackheads, sensitive skin and chin or jaw breakouts. Skin breakout has an intensity now.' },
        de: { t: 'Mehr Hauttags', d: 'Trag Rötungen, Mitesser, empfindliche Haut und Unreinheiten an Kinn oder Kiefer ein. Hautunreinheiten haben jetzt eine Stärke.' },
        es: { t: 'Más etiquetas para la piel', d: 'Registra enrojecimiento, puntos negros, piel sensible y granos en la barbilla o la mandíbula. Los brotes en la piel ahora tienen intensidad.' },
      },
      {
        en: { t: 'Spanish app and website', d: 'Ovavis now speaks Spanish. The app follows your phone language, and you can switch it under You. The website is also available in Spanish.' },
        de: { t: 'App und Website auf Spanisch', d: 'Ovavis spricht jetzt auch Spanisch. Die App folgt der Sprache deines Handys, und unter Du kannst du sie wechseln. Auch die Website gibt es auf Spanisch.' },
        es: { t: 'App y sitio web en español', d: 'Ovavis ya está en español. La app sigue el idioma de tu teléfono y puedes cambiarlo en Tú. El sitio web también está disponible en español.' },
      },
      {
        en: { t: 'German website', d: 'The Ovavis website is now also available in German.' },
        de: { t: 'Website auf Deutsch', d: 'Die Website von Ovavis gibt es jetzt auch auf Deutsch.' },
        es: { t: 'Sitio web en alemán', d: 'El sitio web de Ovavis ahora también está disponible en alemán.' },
      },
    ],
  },
  {
    date: '2026-12-18',
    items: [
      {
        en: { t: 'Light mode and six backgrounds', d: 'Follow your phone setting or choose light or dark. Pick a background from Aurora to Night.' },
        de: { t: 'Heller Modus und sechs Hintergründe', d: 'Folge der Einstellung deines Handys oder wähle hell oder dunkel. Such dir einen Hintergrund von Aurora bis Nacht aus.' },
        es: { t: 'Modo claro y seis fondos', d: 'Sigue el ajuste de tu móvil o elige claro u oscuro. Escoge un fondo de Aurora a Noche.' },
      },
      {
        en: { t: 'Import from other apps', d: 'Bring your history from Clue, Flo, drip and Mensinator. Ovavis opens the password-protected Clue ZIP file directly. Step-by-step guides are in the app and on this website.' },
        de: { t: 'Import aus anderen Apps', d: 'Nimm deinen Verlauf aus Clue, Flo, drip und Mensinator mit. Ovavis öffnet die passwortgeschützte ZIP-Datei von Clue direkt. Anleitungen findest du in der App und auf dieser Website.' },
        es: { t: 'Importar desde otras apps', d: 'Trae tu historial de Clue, Flo, drip y Mensinator. Ovavis abre directamente el archivo ZIP de Clue protegido con contraseña. Encontrarás guías paso a paso en la app y en este sitio web.' },
      },
      {
        en: { t: 'German app', d: 'Ovavis follows your phone language. You can switch the language under You.' },
        de: { t: 'App auf Deutsch', d: 'Ovavis richtet sich nach der Sprache deines Handys. Unter Du kannst du die Sprache wechseln.' },
        es: { t: 'App en alemán', d: 'Ovavis sigue el idioma de tu móvil. Puedes cambiar el idioma en Tú.' },
      },
      {
        en: { t: 'Birth control tracking', d: 'Follow the pill, ring, patch, injection, implant or IUD. Get reminders for each change.' },
        de: { t: 'Verhütung im Blick', d: 'Verfolge Pille, Ring, Pflaster, Spritze, Implantat oder Spirale. Lass dich an jeden Wechsel erinnern.' },
        es: { t: 'Anticonceptivos al día', d: 'Sigue la píldora, el anillo, el parche, la inyección, el implante o el DIU. Recibe recordatorios para cada cambio.' },
      },
      {
        en: { t: 'Your own reminders', d: 'Set a title, a time and weekdays, and add the reminder to your calendar.' },
        de: { t: 'Eigene Erinnerungen', d: 'Lege Titel, Uhrzeit und Wochentage fest und füge die Erinnerung deinem Kalender hinzu.' },
        es: { t: 'Tus propios recordatorios', d: 'Define un título, una hora y los días de la semana, y añade el recordatorio a tu calendario.' },
      },
      {
        en: { t: 'Pregnancy week by week', d: 'Read about size, development and common experiences for weeks 4 to 40.' },
        de: { t: 'Schwangerschaft Woche für Woche', d: 'Lies zu den Wochen 4 bis 40 über Größe, Entwicklung und typische Erfahrungen.' },
        es: { t: 'Embarazo semana a semana', d: 'Lee sobre el tamaño, el desarrollo y las experiencias habituales de las semanas 4 a 40.' },
      },
      {
        en: { t: 'More ways to see your cycle', d: 'Drag along the cycle ring to see any day. Open a day card for its entries or predictions. Swipe through days and months, hold a calendar day for a preview and drag to mark a period.' },
        de: { t: 'Mehr Einblick in deinen Zyklus', d: 'Zieh am Zyklusring und sieh jeden Tag. Öffne eine Tageskarte mit den Einträgen oder Vorhersagen. Wisch durch Tage und Monate, halte einen Kalendertag für eine Vorschau und zieh über Tage, um eine Periode zu markieren.' },
        es: { t: 'Más formas de ver tu ciclo', d: 'Desliza por el anillo del ciclo para ver cualquier día. Abre la tarjeta de un día para ver sus registros o predicciones. Pasa por días y meses, mantén pulsado un día del calendario para una vista previa y arrastra para marcar un periodo.' },
      },
      {
        en: { t: 'More in Insights', d: 'See flow and pain by day, symptom patterns, mood, energy and sleep trends, cycle health notes and an overview of everything you track. Phase explainers tell you what happens in your body.' },
        de: { t: 'Mehr in der Auswertung', d: 'Sieh Blutung und Schmerzen pro Tag, Symptommuster, Verläufe für Stimmung, Energie und Schlaf, Hinweise zur Zyklusgesundheit und eine Übersicht über alles, was du erfasst. Phasenerklärungen sagen dir, was in deinem Körper passiert.' },
        es: { t: 'Más en Análisis', d: 'Consulta el flujo menstrual y el dolor por día, patrones de síntomas, tendencias de ánimo, energía y sueño, notas sobre la salud del ciclo y un resumen de todo lo que registras. Las explicaciones de cada fase te cuentan qué ocurre en tu cuerpo.' },
      },
      {
        en: { t: 'More to log', d: 'Log with icons and intensity for pain and body symptoms. Choose which categories you track. New optional categories cover period products, skin, mind, ailments, sleep duration, supplements, vulva and vagina, and urine.' },
        de: { t: 'Mehr zum Eintragen', d: 'Trag mit Symbolen und Stärke für Schmerzen und Körpersymptome ein. Wähle, welche Kategorien du erfasst. Neue optionale Kategorien betreffen Periodenprodukte, Haut, Psyche, Beschwerden, Schlafdauer, Nahrungsergänzung, Vulva und Vagina sowie Urin.' },
        es: { t: 'Más cosas que registrar', d: 'Registra con iconos e intensidad el dolor y los síntomas físicos. Elige qué categorías quieres registrar. Las nuevas categorías opcionales cubren productos para el periodo, piel, mente, molestias, horas de sueño, suplementos, vulva y vagina, y orina.' },
      },
      {
        en: { t: 'The new name and icon', d: 'The app and website are now called Ovavis. The code is open source under GPL-3.0.' },
        de: { t: 'Neuer Name und neues Symbol', d: 'App und Website heißen jetzt Ovavis. Der Code ist Open Source unter der GPL-3.0.' },
        es: { t: 'Nuevo nombre y nuevo icono', d: 'La app y el sitio web ahora se llaman Ovavis. El código es de código abierto bajo la GPL-3.0.' },
      },
    ],
  },
  {
    date: '2026-12-17',
    items: [
      {
        en: { t: 'First version', d: 'Track your cycle and get a forecast for the next 12 months in the calendar. All data stays on your phone.' },
        de: { t: 'Erste Version', d: 'Verfolge deinen Zyklus und sieh im Kalender eine Vorhersage für die nächsten 12 Monate. Alle Daten bleiben auf deinem Handy.' },
        es: { t: 'Primera versión', d: 'Registra tu ciclo y consulta en el calendario una previsión de los próximos 12 meses. Todos los datos se quedan en tu móvil.' },
      },
      {
        en: { t: 'Ovulation detection and symptom forecast', d: 'Ovavis detects ovulation from your entries and forecasts symptoms from your own history.' },
        de: { t: 'Eisprung-Erkennung und Symptomvorhersage', d: 'Ovavis erkennt den Eisprung aus deinen Einträgen und sagt Symptome anhand deines eigenen Verlaufs voraus.' },
        es: { t: 'Detección de la ovulación y previsión de síntomas', d: 'Ovavis detecta la ovulación a partir de tus registros y prevé los síntomas según tu propio historial.' },
      },
      {
        en: { t: 'Unlock with a passkey', d: 'Lock the app with a passphrase or a passkey.' },
        de: { t: 'Entsperren mit Passkey', d: 'Sperre die App mit einer Passphrase oder einem Passkey.' },
        es: { t: 'Desbloqueo con llave de acceso', d: 'Bloquea la app con una frase de contraseña o una llave de acceso.' },
      },
      {
        en: { t: 'Update button', d: 'The app tells you when a new version is ready and lets you update. Scrolling is smoother too.' },
        de: { t: 'Update-Knopf', d: 'Die App sagt dir, wenn eine neue Version bereitsteht, und lässt dich aktualisieren. Das Scrollen läuft außerdem flüssiger.' },
        es: { t: 'Botón de actualización', d: 'La app te avisa cuando hay una versión nueva y te deja actualizar. Además, el desplazamiento es más fluido.' },
      },
    ],
  },
];

export const notPlanned: Entry[] = [
  {
    en: { t: 'Live sharing with a partner', d: 'It needs a server, and Ovavis keeps your data on your phone. The phase tips already give you sentences to share.' },
    de: { t: 'Live-Teilen mit Partner oder Partnerin', d: 'Dafür braucht es einen Server, und Ovavis hält deine Daten auf deinem Handy. Die Phasentipps geben dir schon Sätze zum Weitergeben.' },
    es: { t: 'Compartir en directo con tu pareja', d: 'Hace falta un servidor, y Ovavis guarda tus datos en tu móvil. Los consejos por fase ya te dan frases para compartir.' },
  },
  {
    en: { t: 'Wearables and Apple Health', d: 'They need a native app. Ovavis is a web app that installs from the browser.' },
    de: { t: 'Wearables und Apple Health', d: 'Dafür braucht es eine native App. Ovavis ist eine Web-App, die sich aus dem Browser installieren lässt.' },
    es: { t: 'Wearables y Apple Health', d: 'Necesitan una app nativa. Ovavis es una app web que se instala desde el navegador.' },
  },
  {
    en: { t: 'Community', d: 'It needs a server and would put your posts outside your phone.' },
    de: { t: 'Community', d: 'Dafür braucht es einen Server, und deine Beiträge lägen außerhalb deines Handys.' },
    es: { t: 'Comunidad', d: 'Hace falta un servidor y tus publicaciones saldrían de tu móvil.' },
  },
  {
    en: { t: 'Birth control claims', d: 'Predictions are estimates. Ovavis cannot prevent pregnancy.' },
    de: { t: 'Verhütung durch die App', d: 'Die Vorhersagen sind Schätzungen. Ovavis kann eine Schwangerschaft nicht verhindern.' },
    es: { t: 'Anticoncepción con la app', d: 'Las predicciones son estimaciones. Ovavis no puede evitar un embarazo.' },
  },
];

export function formatDate(date: string, lang: Lang): string {
  return new Date(date + 'T00:00:00Z').toLocaleDateString(lang === 'de' ? 'de-DE' : lang === 'es' ? 'es-ES' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
