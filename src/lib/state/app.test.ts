import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { app } from "./app.svelte";
import { Vault } from "../core/vault";
import { DEFAULT_SETTINGS, type DayEntry } from "../core/model";

let n = 0;
async function fresh(passphrase?: string): Promise<string> {
  const db = "app-test-" + n++;
  await app.init(db);
  await app.create(passphrase);
  return db;
}
const day = (date: string): DayEntry => ({ date, flow: "medium", tags: [], updatedAt: 1 });
const stored = async (db: string) => [...(await (await Vault.open(db)).getAll()).keys()].sort();

describe("app state", () => {
  it("replace import removes data the backup does not have", async () => {
    const db = await fresh();
    await app.saveDay(day("2026-02-01"));
    await app.setExtra("pill", { enabled: true });
    await app.importData({ days: [day("2026-03-01")], customTags: [], settings: { ...DEFAULT_SETTINGS } }, "replace");
    expect(await stored(db)).toEqual(["day:2026-03-01", "settings"]);
  });

  it("keeps all data when a replace import fails", async () => {
    const db = await fresh();
    await app.saveDay(day("2026-02-01"));
    const bad = { days: [day("2026-03-01")], customTags: [], settings: { ...DEFAULT_SETTINGS }, extras: { x: 10n } };
    await expect(app.importData(bad, "replace")).rejects.toThrow();
    expect(await stored(db)).toEqual(["day:2026-02-01", "settings"]);
  });

  it("keeps both of two settings changes made at once", async () => {
    await fresh();
    await Promise.all([app.updateSettings({ defaultCycleLength: 33 }), app.updateSettings({ defaultPeriodLength: 7 })]);
    expect(app.settings).toMatchObject({ defaultCycleLength: 33, defaultPeriodLength: 7 });
  });

  it("adds one custom tag for a double tap", async () => {
    await fresh();
    const before = app.customTags.length;
    await Promise.all([app.addCustomTag("Yoga", "body"), app.addCustomTag("Yoga", "body")]);
    expect(app.customTags.length).toBe(before + 1);
  });

  it("clears decrypted data on lock and loads it again on unlock", async () => {
    await fresh("correct horse");
    await app.setExtra("pregnancy", { lmp: "2026-01-01" });
    await app.updateSettings({ defaultCycleLength: 33 });
    app.lock();
    expect(app.extras).toEqual({});
    expect(app.settings).toEqual(DEFAULT_SETTINGS);
    await app.unlock("correct horse");
    expect(app.extra("pregnancy")).toEqual({ lmp: "2026-01-01" });
    expect(app.settings.defaultCycleLength).toBe(33);
  });
});
