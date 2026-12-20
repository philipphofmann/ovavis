import { describe, expect, it } from "vitest";
import { buildText, cardExtra, cardInfo, encodeLink, feelingsFromTags, isEmpty, sharedPhase, type PartnerChoices } from "./partner";
import { de } from "../i18n/de/index";
import source from "./partner.ts?raw";

const base: PartnerChoices = { date: "2026-12-20", phase: "luteal", cycleDay: null, daysUntil: null, feelings: [], wishes: [], fertility: false };

describe("encodeLink", () => {
  it("matches the example in the format spec", () => {
    const c = { ...base, cycleDay: null, daysUntil: 8, feelings: ["tired", "sensitive"], wishes: ["warmth", "quiet"] };
    expect(encodeLink(c)).toBe("https://ovavis.com/p#v=1&s=2026-12-20&p=luteal&n=8&m=sensitive,tired&w=quiet,warmth");
  });
  it("puts all data after the # mark and reads back with URLSearchParams", () => {
    const url = encodeLink({ ...base, cycleDay: 21, daysUntil: -3, feelings: ["cramps"], wishes: ["hug"] });
    expect(url.startsWith("https://ovavis.com/p#")).toBe(true);
    expect(url.split("#")[0]).toBe("https://ovavis.com/p");
    const q = new URLSearchParams(url.split("#")[1]);
    expect(Object.fromEntries(q)).toEqual({ v: "1", s: "2026-12-20", p: "luteal", d: "21", n: "-3", m: "cramps", w: "hug" });
  });
  it("leaves out fields the sender did not choose", () => {
    expect(encodeLink({ ...base, phase: null })).toBe("https://ovavis.com/p#v=1&s=2026-12-20");
  });
  it("sends follicular for fertile and ovulation without fertility sharing", () => {
    expect(encodeLink({ ...base, phase: "fertile" })).toContain("p=follicular");
    expect(encodeLink({ ...base, phase: "ovulation" })).toContain("p=follicular");
    expect(encodeLink({ ...base, phase: "fertile" })).not.toContain("fertile");
    expect(encodeLink({ ...base, phase: "ovulation" })).not.toContain("ovulation");
  });
  it("sends fertile and ovulation with fertility sharing", () => {
    expect(encodeLink({ ...base, phase: "fertile", fertility: true })).toContain("p=fertile");
    expect(encodeLink({ ...base, phase: "ovulation", fertility: true })).toContain("p=ovulation");
  });
  it("drops unknown values and out of range numbers", () => {
    const url = encodeLink({ ...base, phase: "unknown", cycleDay: 120, daysUntil: -61, feelings: ["moody"], wishes: ["pizza"] });
    expect(url).toBe("https://ovavis.com/p#v=1&s=2026-12-20");
  });
  it("rejects a bad day", () => {
    expect(() => encodeLink({ ...base, date: "20.12.2026" })).toThrow();
  });
});

describe("fertility rule", () => {
  it("maps the phase", () => {
    expect(sharedPhase("fertile", false)).toBe("follicular");
    expect(sharedPhase("ovulation", false)).toBe("follicular");
    expect(sharedPhase("fertile", true)).toBe("fertile");
    expect(sharedPhase("luteal", false)).toBe("luteal");
    expect(sharedPhase("unknown", true)).toBeNull();
  });
  it("applies to the text and the image", () => {
    expect(buildText({ ...base, phase: "ovulation" })).toBe("I am in my follicular phase.");
    expect(buildText({ ...base, phase: "ovulation", fertility: true })).toBe("I am probably ovulating.");
    expect(cardInfo({ ...base, phase: "fertile" }).phase).toBe("follicular");
    expect(cardInfo({ ...base, phase: "fertile", fertility: true }).phase).toBe("fertile");
  });
});

describe("buildText", () => {
  it("builds a short message from the choices", () => {
    const c = { ...base, cycleDay: 21, daysUntil: 8, feelings: ["sensitive", "tired", "cramps"], wishes: ["quiet", "hug", "walk"] };
    expect(buildText(c)).toBe("I am in my luteal phase. Cycle day 21. My period is due in 8 days. I feel sensitive and tired. I have cramps. I would like a quiet evening, a hug and a walk together.");
  });
  it("covers the days until the period", () => {
    expect(buildText({ ...base, phase: null, daysUntil: 0 })).toBe("My period is due today.");
    expect(buildText({ ...base, phase: null, daysUntil: 1 })).toBe("My period is due tomorrow.");
    expect(buildText({ ...base, phase: null, daysUntil: -1 })).toBe("My period is 1 day late.");
    expect(buildText({ ...base, phase: null, daysUntil: -4 })).toBe("My period is 4 days late.");
  });
  it("is empty without choices", () => {
    expect(buildText({ ...base, phase: null })).toBe("");
    expect(isEmpty({ ...base, phase: null })).toBe(true);
    expect(isEmpty(base)).toBe(false);
  });
  it("gives the image the same lists", () => {
    const c = { ...base, feelings: ["tired"], wishes: ["hug", "x"] };
    expect(cardExtra(c)).toEqual({ feelings: ["Tired"], wishes: ["A hug"] });
  });
});

describe("feelingsFromTags", () => {
  it("maps logged tags and keeps list order", () => {
    expect(feelingsFromTags(["energy.exhausted", "mood.sensitive", "pain.cramps", "sleep.good"])).toEqual(["sensitive", "tired", "cramps"]);
    expect(feelingsFromTags(["energy.low", "energy.exhausted"])).toEqual(["tired"]);
    expect(feelingsFromTags([])).toEqual([]);
  });
});

describe("German strings", () => {
  it("has a translation for every English string in the format code", () => {
    const keys = [...source.matchAll(/\bt\("((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
    expect(keys.length).toBeGreaterThan(40);
    expect(keys.filter((k) => !(k in de))).toEqual([]);
  });
});
