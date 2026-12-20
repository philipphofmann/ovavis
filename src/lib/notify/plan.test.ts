import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { buildPlan, clearPlan, dueItems, readPlan, syncPlan } from "./plan";
import { itemKey, markShown, readShown } from "./db";

describe("buildPlan", () => {
  const preds = [{ start: "2026-01-10" }, { start: "2026-02-07" }, { start: "2026-03-07" }];
  it("subtracts the lead days and uses neutral text", () => {
    const p = buildPlan(preds, 2, "2026-01-01");
    expect(p.map((i) => i.date)).toEqual(["2026-01-08", "2026-02-05", "2026-03-05"]);
    expect(p[0]).toEqual({ date: "2026-01-08", title: "Heads-up", body: "Check your app" });
  });
  it("skips dates before from", () => {
    expect(buildPlan(preds, 2, "2026-01-09").map((i) => i.date)).toEqual(["2026-02-05", "2026-03-05"]);
  });
  it("keeps a reminder on the day it is due", () => {
    expect(buildPlan(preds, 2, "2026-01-08")[0].date).toBe("2026-01-08");
  });
  it("handles lead 0 and bad lead values", () => {
    expect(buildPlan(preds, 0, "2026-01-01")[0].date).toBe("2026-01-10");
    expect(buildPlan(preds, NaN, "2026-01-01")[0].date).toBe("2026-01-10");
    expect(buildPlan(preds, -3, "2026-01-01")[0].date).toBe("2026-01-10");
  });
  it("returns nothing without predictions", () => { expect(buildPlan([], 2, "2026-01-01")).toEqual([]); });
  it("never puts cycle details in the text", () => {
    const text = JSON.stringify(buildPlan(preds, 2, "2026-01-01")).toLowerCase();
    for (const w of ["period", "cycle", "fertile", "ovulation", "pregnan"]) expect(text).not.toContain(w);
  });
});

describe("dueItems", () => {
  const plan = [
    { date: "2026-01-08", title: "a", body: "b" },
    { date: "2026-01-09", title: "a", body: "b" },
    { date: "2026-01-12", title: "a", body: "b" },
  ];
  it("returns today and yesterday, not future, not stale, not shown", () => {
    expect(dueItems(plan, new Set(), "2026-01-09").map((i) => i.date)).toEqual(["2026-01-08", "2026-01-09"]);
    expect(dueItems(plan, new Set(["2026-01-08"]), "2026-01-09").map((i) => i.date)).toEqual(["2026-01-09"]);
    expect(dueItems(plan, new Set(), "2026-01-20")).toEqual([]);
  });
});

describe("backup reminder", () => {
  const day = (iso: string) => new Date(iso + "T12:00:00").getTime();
  const base = { predictions: [], settings: { reminderLeadDays: 3, backupNudgeDays: 30, lastExportAt: day("2026-05-01") } };
  const on = { on: true, hasDays: true };
  it("is due on the last backup plus the nudge days", async () => {
    const p = await syncPlan({ ...base, backup: on }, "2026-05-10");
    expect(p).toHaveLength(1);
    expect(p[0]).toMatchObject({ date: "2026-05-31", title: "Time for a backup", body: "Save a copy of your data in You.", once: true });
    expect(p[0].url).toContain("view=settings");
  });
  it("is due today when the backup is late or missing", async () => {
    expect((await syncPlan({ ...base, backup: on }, "2026-08-01"))[0].date).toBe("2026-08-01");
    const none = { ...base, settings: { ...base.settings, lastExportAt: undefined } };
    expect((await syncPlan({ ...none, backup: on }, "2026-08-01"))[0].date).toBe("2026-08-01");
  });
  it("adds nothing when notifications are off or there are no days", async () => {
    expect(await syncPlan({ ...base }, "2026-08-01")).toEqual([]);
    expect(await syncPlan({ ...base, backup: { on: false, hasDays: true } }, "2026-08-01")).toEqual([]);
    expect(await syncPlan({ ...base, backup: { on: true, hasDays: false } }, "2026-08-01")).toEqual([]);
  });
  it("is not due before the nudge days pass", async () => {
    const p = await syncPlan({ ...base, backup: on }, "2026-05-10");
    expect(dueItems(p, new Set(), "2026-05-10")).toEqual([]);
    expect(dueItems(p, new Set(), "2026-06-20")).toHaveLength(1);
  });
  it("shows once per backup state, whatever the date", async () => {
    const [a] = await syncPlan({ ...base, backup: on }, "2026-08-01");
    expect(dueItems([a], new Set([itemKey(a)]), "2026-08-01")).toEqual([]);
    const [b] = await syncPlan({ ...base, backup: on }, "2026-08-02");
    expect(itemKey(b)).toBe(itemKey(a));
    const [c] = await syncPlan({ ...base, settings: { ...base.settings, lastExportAt: day("2026-08-02") }, backup: on }, "2026-08-02");
    expect(itemKey(c)).not.toBe(itemKey(a));
  });
});

describe("syncPlan", () => {
  it("writes the plan, replaces it on the next call and prunes old shown marks", async () => {
    const src = { predictions: [{ start: "2026-05-10" }, { start: "2026-06-07" }], settings: { reminderLeadDays: 3 } };
    await markShown("2026-01-01");
    await markShown("2026-05-05");
    await syncPlan(src, "2026-05-01");
    expect((await readPlan()).map((i) => i.date)).toEqual(["2026-05-07", "2026-06-04"]);
    expect([...(await readShown())]).toEqual(["2026-05-05"]);
    await syncPlan({ ...src, settings: { reminderLeadDays: 1 } }, "2026-05-01");
    expect((await readPlan()).map((i) => i.date)).toEqual(["2026-05-09", "2026-06-06"]);
    await clearPlan();
    expect(await readPlan()).toEqual([]);
  });
});
