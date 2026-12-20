// Partner link page. Format: docs/partner-link.md, version 1.
export type Lang = 'en' | 'de';
export const PHASES = ['period', 'follicular', 'fertile', 'ovulation', 'luteal', 'late'] as const;
export const FEELINGS = ['sensitive', 'irritable', 'anxious', 'sad', 'tired', 'cramps', 'headache', 'bloated', 'calm', 'happy', 'energized'] as const;
export const WISHES = ['quiet', 'space', 'company', 'hug', 'warmth', 'help', 'patience', 'fewer_plans', 'talk', 'snacks', 'walk'] as const;
export type Phase = (typeof PHASES)[number];
export type Feeling = (typeof FEELINGS)[number];
export type Wish = (typeof WISHES)[number];

export interface Shared {
  s: string;
  p?: Phase;
  d?: number;
  n?: number;
  m: Feeling[];
  w: Wish[];
}

const DAY = 86400000;
const OLD_AFTER_DAYS = 14;

function parseDay(s: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  const back = new Date(t).toISOString().slice(0, 10);
  return back === s ? t : null;
}

function int(v: string | null, lo: number, hi: number): number | undefined {
  if (v === null || !/^-?\d+$/.test(v)) return undefined;
  const n = Number(v);
  return n >= lo && n <= hi ? n : undefined;
}

function list<T extends string>(v: string | null, allowed: readonly T[]): T[] {
  if (!v) return [];
  const out: T[] = [];
  for (const x of v.split(',')) {
    if ((allowed as readonly string[]).includes(x) && !out.includes(x as T)) out.push(x as T);
  }
  return out;
}

/** Reads the fragment. Returns null when it is empty, broken or not version 1. */
export function decode(hash: string): Shared | null {
  const q = new URLSearchParams(hash.replace(/^#/, ''));
  if (q.get('v') !== '1') return null;
  const s = q.get('s');
  if (!s || parseDay(s) === null) return null;
  const p = q.get('p');
  const out: Shared = {
    s,
    p: (PHASES as readonly string[]).includes(p ?? '') ? (p as Phase) : undefined,
    d: int(q.get('d'), 1, 99),
    n: int(q.get('n'), -60, 99),
    m: list(q.get('m'), FEELINGS),
    w: list(q.get('w'), WISHES),
  };
  return out;
}

export interface View {
  days: number | undefined; // days until period, counted forward from s. Negative means late.
  since: number; // days since s
  old: boolean;
}

/** today is "YYYY-MM-DD" in the viewer's time zone. */
export function view(data: Shared, today: string): View {
  const t = parseDay(today) ?? parseDay(data.s)!;
  const since = Math.max(0, Math.round((t - parseDay(data.s)!) / DAY));
  return {
    days: data.n === undefined ? undefined : data.n - since,
    since,
    old: since > OLD_AFTER_DAYS,
  };
}

export function localToday(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}

export function formatDay(s: string, lang: Lang): string {
  const t = parseDay(s);
  if (t === null) return s;
  return new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(t);
}

export interface Copy {
  htmlLang: string;
  title: string;
  description: string;
  switchLabel: string;
  switchTo: string;
  heading: string;
  lede: string;
  phaseLabel: string;
  phases: Record<Phase, { name: string; text: string }>;
  period: string;
  inDays: (n: number) => string;
  today: string;
  late: (n: number) => string;
  feelingsLabel: string;
  feelings: Record<Feeling, string>;
  wishesLabel: string;
  wishes: Record<Wish, string>;
  tipsLabel: string;
  tips: Record<Phase, string[]>;
  shared: (date: string) => string;
  old: (days: number) => string;
  private: string;
  emptyTitle: string;
  emptyText: string;
  home: string;
  homeHref: string;
  about: string;
  noscript: string;
  imprint: [string, string];
  privacy: [string, string];
}

export const copy: Record<Lang, Copy> = {
  en: {
    htmlLang: 'en',
    title: 'Someone shared how they are doing',
    description: 'A private note from a person who uses Ovavis. The content sits in the link and never reaches a server.',
    switchLabel: 'Language',
    switchTo: 'Deutsch',
    heading: 'Someone shared how they are doing',
    lede: 'They chose what to show. This is a snapshot, so it can change from day to day.',
    phaseLabel: 'Where they are in their cycle',
    phases: {
      period: { name: 'Period', text: 'Their period is going on. Energy and mood can be low, and some people have cramps.' },
      follicular: { name: 'After the period', text: 'Their period is over. Many people feel lighter and more energetic in this phase.' },
      fertile: { name: 'Fertile days', text: 'This is the middle of their cycle. Mood and energy are often good.' },
      ovulation: { name: 'Ovulation', text: 'This is the middle of their cycle. Mood and energy are often good.' },
      luteal: { name: 'Before the period', text: 'Their period is getting closer. Some people feel more sensitive, tired or irritable now.' },
      late: { name: 'Period is late', text: 'Their period has not started yet. Cycles vary, so a few days of delay are common.' },
    },
    period: 'Period expected',
    inDays: (n) => (n === 1 ? 'in 1 day' : 'in ' + n + ' days'),
    today: 'around today',
    late: (n) => (n === 1 ? '1 day later than expected' : n + ' days later than expected'),
    feelingsLabel: 'How they feel',
    feelings: {
      sensitive: 'Sensitive', irritable: 'Irritable', anxious: 'Anxious', sad: 'Sad', tired: 'Tired', cramps: 'Cramps',
      headache: 'Headache', bloated: 'Bloated', calm: 'Calm', happy: 'Happy', energized: 'Energized',
    },
    wishesLabel: 'What helps right now',
    wishes: {
      quiet: 'Some quiet', space: 'Some space', company: 'Company', hug: 'A hug', warmth: 'Something warm',
      help: 'A helping hand', patience: 'Patience', fewer_plans: 'Fewer plans', talk: 'A talk', snacks: 'Snacks', walk: 'A walk',
    },
    tipsLabel: 'Ideas for you',
    tips: {
      period: [
        'Ask what would help instead of guessing.',
        'Offer to take over a task, such as cooking or an errand.',
        'A hot water bottle or a cup of tea is a small gesture that often lands well.',
      ],
      follicular: [
        'Ask if they want to plan something together.',
        'Say thank you for the small things. It keeps the mood warm.',
      ],
      fertile: [
        'Ask how they would like to spend the time together.',
        'Check in on plans. Do not assume what they want.',
      ],
      ovulation: [
        'Ask how they would like to spend the time together.',
        'Check in on plans. Do not assume what they want.',
      ],
      luteal: [
        'Ask what would help instead of guessing.',
        'Keep plans light. Fewer commitments can take pressure off.',
        'If a talk gets tense, take a break and come back to it later.',
        'Do not take a short answer personally. Ask again later.',
      ],
      late: [
        'Ask how they are doing and listen first.',
        'Let them set the pace. Some people want to talk, others want quiet.',
      ],
    },
    shared: (d) => 'Shared on ' + d,
    old: (n) => 'This is ' + n + ' days old. It may not match how they feel today.',
    private: 'This page reads the link in your browser. Nothing is sent to a server.',
    emptyTitle: 'This link does not show anything',
    emptyText: 'The link is empty or incomplete. Ask the person to send it again.',
    home: 'Go to the Ovavis home page',
    homeHref: '/',
    about: 'Ovavis is a private period tracker.',
    noscript: 'This page needs JavaScript to read the link in your browser.',
    imprint: ['/imprint', 'Imprint'],
    privacy: ['/privacy', 'Privacy'],
  },
  de: {
    htmlLang: 'de',
    title: 'Jemand teilt mit dir, wie es gerade geht',
    description: 'Eine private Nachricht von einer Person, die Ovavis nutzt. Der Inhalt steckt im Link und erreicht nie einen Server.',
    switchLabel: 'Sprache',
    switchTo: 'English',
    heading: 'Jemand teilt mit dir, wie es gerade geht',
    lede: 'Die Person hat selbst gewählt, was du siehst. Es ist eine Momentaufnahme und kann sich von Tag zu Tag ändern.',
    phaseLabel: 'Wo die Person im Zyklus steht',
    phases: {
      period: { name: 'Periode', text: 'Die Periode läuft. Energie und Stimmung können niedrig sein, und manche haben Krämpfe.' },
      follicular: { name: 'Nach der Periode', text: 'Die Periode ist vorbei. Viele fühlen sich in dieser Phase leichter und energiegeladener.' },
      fertile: { name: 'Fruchtbare Tage', text: 'Das ist die Zyklusmitte. Stimmung und Energie sind oft gut.' },
      ovulation: { name: 'Eisprung', text: 'Das ist die Zyklusmitte. Stimmung und Energie sind oft gut.' },
      luteal: { name: 'Vor der Periode', text: 'Die Periode rückt näher. Manche sind jetzt empfindlicher, müder oder gereizter.' },
      late: { name: 'Periode verspätet', text: 'Die Periode hat noch nicht begonnen. Zyklen schwanken, ein paar Tage Verspätung sind häufig.' },
    },
    period: 'Periode erwartet',
    inDays: (n) => (n === 1 ? 'in 1 Tag' : 'in ' + n + ' Tagen'),
    today: 'etwa heute',
    late: (n) => (n === 1 ? '1 Tag später als erwartet' : n + ' Tage später als erwartet'),
    feelingsLabel: 'Wie die Person sich fühlt',
    feelings: {
      sensitive: 'Empfindlich', irritable: 'Gereizt', anxious: 'Ängstlich', sad: 'Traurig', tired: 'Müde', cramps: 'Krämpfe',
      headache: 'Kopfschmerzen', bloated: 'Blähbauch', calm: 'Ruhig', happy: 'Glücklich', energized: 'Voller Energie',
    },
    wishesLabel: 'Was jetzt guttut',
    wishes: {
      quiet: 'Ruhe', space: 'Freiraum', company: 'Gesellschaft', hug: 'Eine Umarmung', warmth: 'Etwas Warmes',
      help: 'Eine helfende Hand', patience: 'Geduld', fewer_plans: 'Weniger Pläne', talk: 'Ein Gespräch', snacks: 'Snacks', walk: 'Ein Spaziergang',
    },
    tipsLabel: 'Ideen für dich',
    tips: {
      period: [
        'Frag nach, was helfen würde, statt zu raten.',
        'Biete an, eine Aufgabe zu übernehmen, zum Beispiel Kochen oder eine Besorgung.',
        'Eine Wärmflasche oder ein Tee ist eine kleine Geste, die oft gut ankommt.',
      ],
      follicular: [
        'Frag, ob ihr zusammen etwas unternehmen wollt.',
        'Sag danke für die kleinen Dinge. Das hält die Stimmung warm.',
      ],
      fertile: [
        'Frag, wie die Person die gemeinsame Zeit verbringen möchte.',
        'Sprich Pläne ab und nimm nichts als gegeben hin.',
      ],
      ovulation: [
        'Frag, wie die Person die gemeinsame Zeit verbringen möchte.',
        'Sprich Pläne ab und nimm nichts als gegeben hin.',
      ],
      luteal: [
        'Frag nach, was helfen würde, statt zu raten.',
        'Halte die Pläne leicht. Weniger Verpflichtungen nehmen Druck raus.',
        'Wird ein Gespräch angespannt, macht eine Pause und nehmt es später wieder auf.',
        'Nimm eine kurze Antwort nicht persönlich. Frag später noch einmal.',
      ],
      late: [
        'Frag, wie es der Person geht, und hör zuerst zu.',
        'Lass die Person das Tempo bestimmen. Manche wollen reden, andere brauchen Ruhe.',
      ],
    },
    shared: (d) => 'Geteilt am ' + d,
    old: (n) => 'Das ist ' + n + ' Tage alt. Es muss heute nicht mehr stimmen.',
    private: 'Diese Seite liest den Link in deinem Browser. Es wird nichts an einen Server gesendet.',
    emptyTitle: 'Dieser Link zeigt nichts an',
    emptyText: 'Der Link ist leer oder unvollständig. Bitte die Person, ihn noch einmal zu schicken.',
    home: 'Zur Startseite von Ovavis',
    homeHref: '/de/',
    about: 'Ovavis ist ein privater Periodentracker.',
    noscript: 'Diese Seite braucht JavaScript, um den Link in deinem Browser zu lesen.',
    imprint: ['/impressum', 'Impressum'],
    privacy: ['/datenschutz', 'Datenschutz'],
  },
};
