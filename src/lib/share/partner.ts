// Format code for the partner message. Pure functions, no state.
// The link format is described in docs/partner-link.md. Version 1 only.

import type { Phase } from "../core/cycles";
import type { ISODate } from "../core/dates";
import { t } from "../i18n/index.svelte";
import type { CardExtra, CardInfo } from "./ShareCard";

export const LINK_BASE = "https://ovavis.com/p";

export const FEELINGS = ["sensitive", "irritable", "anxious", "sad", "tired", "cramps", "headache", "bloated", "calm", "happy", "energized"] as const;
export const WISHES = ["quiet", "space", "company", "hug", "warmth", "help", "patience", "fewer_plans", "talk", "snacks", "walk"] as const;
export type Feeling = (typeof FEELINGS)[number];
export type Wish = (typeof WISHES)[number];
export type SharedPhase = Exclude<Phase, "unknown">;

/** What the sender chose. A null value means the sender left the field out. */
export interface PartnerChoices {
  /** The day the message is made, YYYY-MM-DD. */
  date: ISODate;
  phase: Phase | null;
  cycleDay: number | null;
  /** Days until the predicted period. Negative when late. */
  daysUntil: number | null;
  feelings: readonly string[];
  wishes: readonly string[];
  /** True when the sender turned on fertility sharing. */
  fertility: boolean;
}

/** Logged tags that map to a feeling. */
const TAG_TO_FEELING: Record<string, Feeling> = {
  "mood.sensitive": "sensitive", "mood.irritable": "irritable", "mood.anxious": "anxious", "mood.sad": "sad",
  "mood.calm": "calm", "mood.happy": "happy", "energy.low": "tired", "energy.exhausted": "tired", "energy.high": "energized",
  "pain.cramps": "cramps", "pain.headache": "headache", "body.bloating": "bloated",
};

/** The feelings that match a day's logged tags, in list order. */
export function feelingsFromTags(tags: readonly string[]): Feeling[] {
  const found = new Set(tags.map((x) => TAG_TO_FEELING[x]).filter(Boolean));
  return FEELINGS.filter((f) => found.has(f));
}

/** The phase the message may show. Fertile and ovulation turn into follicular unless the sender allows them. */
export function sharedPhase(phase: Phase | null, fertility: boolean): SharedPhase | null {
  if (!phase || phase === "unknown") return null;
  if ((phase === "fertile" || phase === "ovulation") && !fertility) return "follicular";
  return phase;
}

function pick<T extends string>(list: readonly T[], chosen: readonly string[]): T[] {
  return list.filter((x) => chosen.includes(x));
}

const inRange = (n: number | null, lo: number, hi: number): n is number => n != null && Number.isInteger(n) && n >= lo && n <= hi;

/** The partner link. All data sits after the # mark. */
export function encodeLink(c: PartnerChoices): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.date)) throw new Error("The day must look like YYYY-MM-DD.");
  const parts = ["v=1", "s=" + c.date];
  const p = sharedPhase(c.phase, c.fertility);
  if (p) parts.push("p=" + p);
  if (inRange(c.cycleDay, 1, 99)) parts.push("d=" + c.cycleDay);
  if (inRange(c.daysUntil, -60, 99)) parts.push("n=" + c.daysUntil);
  const m = pick(FEELINGS, c.feelings);
  if (m.length) parts.push("m=" + m.join(","));
  const w = pick(WISHES, c.wishes);
  if (w.length) parts.push("w=" + w.join(","));
  return LINK_BASE + "#" + parts.join("&");
}

/** True when the choices hold nothing to send. */
export function isEmpty(c: PartnerChoices): boolean {
  return !sharedPhase(c.phase, c.fertility) && !inRange(c.cycleDay, 1, 99) && !inRange(c.daysUntil, -60, 99)
    && pick(FEELINGS, c.feelings).length === 0 && pick(WISHES, c.wishes).length === 0;
}

// Chip labels. Getters keep them in step with the language.
export const FEELING_LABEL: Record<Feeling, () => string> = {
  sensitive: () => t("Sensitive"), irritable: () => t("Irritable"), anxious: () => t("Anxious"), sad: () => t("Sad"),
  tired: () => t("Tired"), cramps: () => t("Cramps"), headache: () => t("Headache"), bloated: () => t("Bloated"),
  calm: () => t("Calm"), happy: () => t("Happy"), energized: () => t("Energized"),
};
export const WISH_LABEL: Record<Wish, () => string> = {
  quiet: () => t("Quiet time"), space: () => t("Some space"), company: () => t("Company"), hug: () => t("A hug"),
  warmth: () => t("Something warm"), help: () => t("A bit of help"), patience: () => t("Patience"), fewer_plans: () => t("Fewer plans"),
  talk: () => t("To talk"), snacks: () => t("Snacks"), walk: () => t("A walk"),
};

// Words inside sentences.
const FEEL_WORD: Record<string, () => string> = {
  sensitive: () => t("sensitive"), irritable: () => t("irritable"), anxious: () => t("anxious"), sad: () => t("sad"),
  tired: () => t("tired"), bloated: () => t("bloated"), calm: () => t("calm"), happy: () => t("happy"), energized: () => t("energized"),
};
const HAVE_WORD: Record<string, () => string> = { cramps: () => t("cramps"), headache: () => t("a headache") };
const WISH_WORD: Record<Wish, () => string> = {
  quiet: () => t("a quiet evening"), space: () => t("some space"), company: () => t("company"), hug: () => t("a hug"),
  warmth: () => t("something warm"), help: () => t("a bit of help"), patience: () => t("some patience"), fewer_plans: () => t("fewer plans"),
  talk: () => t("a chance to talk"), snacks: () => t("snacks"), walk: () => t("a walk together"),
};
const PHASE_SENTENCE: Record<SharedPhase, () => string> = {
  period: () => t("I have my period."),
  follicular: () => t("I am in my follicular phase."),
  fertile: () => t("I am in my fertile window."),
  ovulation: () => t("I am probably ovulating."),
  luteal: () => t("I am in my luteal phase."),
  late: () => t("My period is late."),
};

function joinList(items: string[]): string {
  if (items.length < 2) return items[0] ?? "";
  return t("{list} and {last}", { list: items.slice(0, -1).join(", "), last: items[items.length - 1] });
}

function untilSentence(n: number): string {
  if (n === 0) return t("My period is due today.");
  if (n === 1) return t("My period is due tomorrow.");
  if (n > 1) return t("My period is due in {n} days.", { n });
  return n === -1 ? t("My period is 1 day late.") : t("My period is {n} days late.", { n: -n });
}

/** A short message in the app language. It holds only what the sender chose. */
export function buildText(c: PartnerChoices): string {
  const out: string[] = [];
  const p = sharedPhase(c.phase, c.fertility);
  if (p) out.push(PHASE_SENTENCE[p]());
  if (inRange(c.cycleDay, 1, 99)) out.push(t("Cycle day {n}.", { n: c.cycleDay }));
  if (inRange(c.daysUntil, -60, 99)) out.push(untilSentence(c.daysUntil));
  const feel = pick(FEELINGS, c.feelings);
  const feelWords = feel.filter((f) => f in FEEL_WORD).map((f) => FEEL_WORD[f]());
  const haveWords = feel.filter((f) => f in HAVE_WORD).map((f) => HAVE_WORD[f]());
  if (feelWords.length) out.push(t("I feel {list}.", { list: joinList(feelWords) }));
  if (haveWords.length) out.push(t("I have {list}.", { list: joinList(haveWords) }));
  const wish = pick(WISHES, c.wishes);
  if (wish.length) out.push(t("I would like {list}.", { list: joinList(wish.map((w) => WISH_WORD[w]())) }));
  return out.join(" ");
}

/** The facts for the image. Same choices and same fertility rule as the text and the link. */
export function cardInfo(c: PartnerChoices): CardInfo {
  return {
    phase: sharedPhase(c.phase, c.fertility),
    cycleDay: inRange(c.cycleDay, 1, 99) ? c.cycleDay : null,
    daysUntilPeriod: inRange(c.daysUntil, -60, 99) ? c.daysUntil : null,
  };
}

/** The chip labels for the image. */
export function cardExtra(c: PartnerChoices): CardExtra {
  return { feelings: pick(FEELINGS, c.feelings).map((f) => FEELING_LABEL[f]()), wishes: pick(WISHES, c.wishes).map((w) => WISH_LABEL[w]()) };
}
