/**
 * Phase tips. Pure data, no side effects.
 * Communication tips give ready sentences at three levels of sharing.
 * Self-care tips each link to a scientific source. The app never fetches a source.
 * The user taps a plain link and the browser opens it.
 * The strings are English keys. Views wrap them with t().
 * The texts are general ideas for self-care and talking with others. They are no medical advice.
 */
import type { Phase } from "../core/cycles";

export type TipPhase = "period" | "follicular" | "fertile" | "ovulation" | "luteal";
export type TipTopic = "sensitive" | "irritable" | "anxious" | "sad" | "pms" | "pain";

/** A scientific source. The url always starts with https://doi.org/. */
export interface TipSource {
  title: string;
  year: number;
  url: string;
}

export interface CommTip {
  id: string;
  title: string;
  phases: TipPhase[];
  topics: TipTopic[];
  /** Level 1 shares nothing about the cycle. Level 2 names the feeling. Level 3 names the cycle. */
  levels: [string, string, string];
}

export interface CareTip {
  id: string;
  title: string;
  body: string;
  phases: TipPhase[];
  topics: TipTopic[];
  source: TipSource;
}

/** Every source was found with the scite and OpenAlex tools and its DOI was checked. */
export const SOURCES = {
  heat: {
    title: "Heat therapy for primary dysmenorrhea: A systematic review and meta-analysis of its effects on pain relief and quality of life",
    year: 2018,
    url: "https://doi.org/10.1038/s41598-018-34303-z",
  },
  exerciseCramps: {
    title: "Therapeutic Exercise in the Treatment of Primary Dysmenorrhea: A Systematic Review and Meta-Analysis",
    year: 2019,
    url: "https://doi.org/10.1093/ptj/pzz101",
  },
  exercisePms: {
    title: "Exercise for premenstrual syndrome: a systematic review and meta-analysis of randomised controlled trials",
    year: 2020,
    url: "https://doi.org/10.3399/bjgpopen20x101032",
  },
  breathwork: {
    title: "Effect of breathwork on stress and mental health: A meta-analysis of randomised-controlled trials",
    year: 2023,
    url: "https://doi.org/10.1038/s41598-022-27247-y",
  },
  activityMood: {
    title: "Effectiveness of physical activity interventions for improving depression, anxiety and distress: an overview of systematic reviews",
    year: 2023,
    url: "https://doi.org/10.1136/bjsports-2022-106195",
  },
  who: {
    title: "World Health Organization 2020 guidelines on physical activity and sedentary behaviour",
    year: 2020,
    url: "https://doi.org/10.1136/bjsports-2020-102955",
  },
} satisfies Record<string, TipSource>;

export const COMM_TIPS: CommTip[] = [
  {
    id: "period-energy",
    title: "When you have little energy",
    phases: ["period"],
    topics: [],
    levels: [
      "I need a quiet evening today.",
      "I have little energy today. It is not about you.",
      "I have my period and little energy today. I need to rest.",
    ],
  },
  {
    id: "pain",
    title: "When you are in pain",
    phases: ["period"],
    topics: ["pain"],
    levels: [
      "I am not feeling well. Can we keep today calm?",
      "I am in pain today and may be short on patience. It is not about you.",
      "My cycle is causing me pain today. I need to rest and may be short on patience.",
    ],
  },
  {
    id: "follicular-talk",
    title: "When you want to talk about something important",
    phases: ["follicular"],
    topics: [],
    levels: [
      "Can we find time this week to talk about something that matters to me?",
      "I feel clear this week. I would like to talk about something that matters to me.",
      "I am in the first half of my cycle and often feel clear now. I would like to talk about something that matters to me.",
    ],
  },
  {
    id: "fertile-social",
    title: "If you feel more social",
    phases: ["fertile"],
    topics: [],
    levels: [
      "I would like to spend more time with people this week.",
      "I feel more open to company this week. Let's plan something.",
      "I am in my fertile days and feel more open to company. Let's plan something.",
    ],
  },
  {
    id: "ovulation-twinge",
    title: "When you feel a twinge",
    phases: ["ovulation"],
    topics: [],
    levels: [
      "I need to sit down for a moment.",
      "I have a twinge in my belly. I need a short break.",
      "I think I am ovulating and have a twinge in my belly. I need a short break.",
    ],
  },
  {
    id: "luteal-sensitive",
    title: "When you feel sensitive or irritable",
    phases: ["luteal"],
    topics: ["sensitive", "irritable", "pms"],
    levels: [
      "I need a bit of time to myself before we talk.",
      "I am more sensitive this week. It is not about you.",
      "I am in the days before my period and my mood is more sensitive. It is not about you.",
    ],
  },
  {
    id: "luteal-plans",
    title: "When you want to cancel plans",
    phases: ["luteal"],
    topics: ["pms", "sad"],
    levels: [
      "Can we move this to another day?",
      "I have little energy this week. I would rather keep things small.",
      "My cycle is lowering my energy right now. I would rather keep things small this week.",
    ],
  },
  {
    id: "sad",
    title: "When you feel low",
    phases: [],
    topics: ["sad"],
    levels: [
      "I am a bit quiet today. A walk together would be nice.",
      "I feel low today. It is not because of anything you did.",
      "I feel low today and my cycle may play a part. I would like some extra kindness.",
    ],
  },
  {
    id: "anxious",
    title: "When you feel anxious",
    phases: [],
    topics: ["anxious"],
    levels: [
      "I feel on edge. Can we keep today simple?",
      "I feel anxious today. Calm company helps me.",
      "I feel anxious and my cycle may play a part. Calm company helps me.",
    ],
  },
];

export const CARE_TIPS: CareTip[] = [
  {
    id: "heat",
    title: "Warmth for cramps",
    body: "A heat pad or warm water bottle on the lower belly may ease period pain for some people. The studies are small.",
    phases: ["period"],
    topics: ["pain"],
    source: SOURCES.heat,
  },
  {
    id: "move-cramps",
    title: "Regular exercise may ease cramps",
    body: "In trials, people who exercised regularly for several weeks reported less period pain. Gentle walking or stretching is a start. Rest on hard days.",
    phases: ["period"],
    topics: ["pain"],
    source: SOURCES.exerciseCramps,
  },
  {
    id: "move-who",
    title: "Keep a steady habit of movement",
    body: "Adults gain health benefits from 150 to 300 minutes of moderate activity a week. Some people have more energy in this part of the cycle, so it can be a good time to start or keep up a routine.",
    phases: ["follicular", "fertile", "ovulation"],
    topics: [],
    source: SOURCES.who,
  },
  {
    id: "move-pms",
    title: "Regular exercise may soften premenstrual symptoms",
    body: "Trials with at least eight weeks of regular exercise found fewer premenstrual symptoms on average. Pick a type of movement you enjoy. The trials were small.",
    phases: ["luteal"],
    topics: ["pms", "sensitive", "irritable"],
    source: SOURCES.exercisePms,
  },
  {
    id: "breathe",
    title: "Slow breathing may calm stress",
    body: "In trials, breathing exercises were linked to lower stress for many people. Try a few minutes of slow breaths when you feel on edge.",
    phases: ["luteal"],
    topics: ["anxious", "irritable", "sensitive", "pms"],
    source: SOURCES.breathwork,
  },
  {
    id: "move-mood",
    title: "Movement may lift low mood",
    body: "Across many reviews, physical activity was linked to less low mood and anxiety. Even a short walk may help on a heavy day.",
    phases: ["luteal"],
    topics: ["sad", "anxious"],
    source: SOURCES.activityMood,
  },
];

export const DOCTOR_LINE = "See a doctor if pain is severe or unusual.";

/** Maps a logged tag id to a topic, or null when the tag has no tips. */
export function topicOfTag(tag: string): TipTopic | null {
  // The pain tips cover cramps and lower back pain only.
  if (tag === "pain.cramps" || tag === "pain.backache") return "pain";
  const m = /^mood\.(sensitive|irritable|anxious|sad|pms)$/.exec(tag);
  return m ? (m[1] as TipTopic) : null;
}

/** The distinct topics of a day's tags. */
export function topicsOfTags(tags: readonly string[]): TipTopic[] {
  return [...new Set(tags.map(topicOfTag).filter((x): x is TipTopic => x !== null))];
}

export interface TipSet {
  comm: CommTip[];
  care: CareTip[];
}

const isTipPhase = (p: Phase): p is TipPhase => p === "period" || p === "follicular" || p === "fertile" || p === "ovulation" || p === "luteal";

/** Tips for a phase. With topics, tips that match a topic come first and the phase tips follow. */
export function tipsFor(phase: Phase, topics: readonly TipTopic[] = []): TipSet {
  const hit = <T extends { phases: TipPhase[]; topics: TipTopic[] }>(list: T[]) => {
    const byTopic = topics.length ? list.filter((x) => x.topics.some((k) => topics.includes(k))) : [];
    if (byTopic.length) return byTopic;
    return isTipPhase(phase) ? list.filter((x) => x.phases.includes(phase)) : [];
  };
  return { comm: hit(COMM_TIPS), care: hit(CARE_TIPS) };
}

/** Every English string of every tip, for the translation check. */
export function tipStrings(): string[] {
  return [
    ...COMM_TIPS.flatMap((c) => [c.title, ...c.levels]),
    ...CARE_TIPS.flatMap((c) => [c.title, c.body]),
    DOCTOR_LINE,
    ...UI_STRINGS,
  ];
}

/** Labels the tip views use. */
export const UI_STRINGS = [
  "Tips for today",
  "Ideas for how you feel today",
  "What you can say",
  "How much do you want to share?",
  "Private",
  "Feeling",
  "Cycle",
  "For you",
  "Source",
];
