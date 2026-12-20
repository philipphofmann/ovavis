import { describe, expect, it } from "vitest";
import { CARE_TIPS, COMM_TIPS, DOCTOR_LINE, tipStrings, tipsFor, topicsOfTags, type TipPhase } from "./tips";
import { de } from "../i18n/de/index";

const PHASES: TipPhase[] = ["period", "follicular", "fertile", "ovulation", "luteal"];

describe("phase tips", () => {
  it("give every phase communication tips and self-care tips", () => {
    for (const p of PHASES) {
      const s = tipsFor(p);
      expect(s.comm.length, p).toBeGreaterThan(0);
      expect(s.care.length, p).toBeGreaterThan(0);
    }
  });
  it("give no tips for late and unknown without topics", () => {
    expect(tipsFor("late")).toEqual({ comm: [], care: [] });
    expect(tipsFor("unknown")).toEqual({ comm: [], care: [] });
  });
  it("write three levels per communication tip, each different", () => {
    for (const c of COMM_TIPS) {
      expect(c.levels).toHaveLength(3);
      expect(new Set(c.levels).size).toBe(3);
    }
  });
  it("link every self-care tip to a DOI", () => {
    for (const c of CARE_TIPS) {
      expect(c.source.url, c.id).toMatch(/^https:\/\/doi\.org\/10\.\d{4,9}\/\S+$/);
      expect(c.source.title.length, c.id).toBeGreaterThan(10);
      expect(c.source.year, c.id).toBeGreaterThanOrEqual(2000);
    }
  });
  it("use unique ids", () => {
    const ids = [...COMM_TIPS, ...CARE_TIPS].map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("keep prose free of dashes, semicolons, colons and parentheses", () => {
    for (const s of tipStrings()) expect(s, s).not.toMatch(/[—;:()]/);
  });
  it("have a German text for every string", () => {
    for (const s of tipStrings()) expect(de[s], s).toBeTruthy();
  });
  it("hedge every self-care claim", () => {
    for (const c of CARE_TIPS) expect(c.title + c.body, c.id).toMatch(/\bmay\b|some people|in trials|studies/i);
  });
  it("map logged tags to topics", () => {
    expect(topicsOfTags(["mood.sensitive", "pain.cramps", "pain.headache", "mood.happy", "sleep.good"]).sort()).toEqual(["pain", "sensitive"]);
    expect(topicsOfTags(["mood.happy"])).toEqual([]);
  });
  it("find tips by topic and fall back to the phase", () => {
    expect(tipsFor("unknown", ["pain"]).care.map((c) => c.id)).toContain("heat");
    expect(tipsFor("unknown", ["anxious"]).comm.map((c) => c.id)).toContain("anxious");
    expect(tipsFor("follicular", ["sad"]).comm.map((c) => c.id)).toContain("sad");
  });
  it("say to see a doctor", () => {
    expect(DOCTOR_LINE).toMatch(/doctor/);
  });
});
