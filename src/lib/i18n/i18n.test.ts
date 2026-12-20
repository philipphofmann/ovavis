import { describe, expect, it } from "vitest";
import { de } from "./de/index";
import { es } from "./es/index";

const dicts = { German: de, Spanish: es };

for (const [name, dict] of Object.entries(dicts)) {
  describe(`${name} strings`, () => {
    it("keep every placeholder of the English key", () => {
      for (const [en, tr] of Object.entries(dict)) {
        const want = (en.match(/\{\w+\}/g) ?? []).sort().join();
        const got = (tr.match(/\{\w+\}/g) ?? []).sort().join();
        expect(got, en).toBe(want);
      }
    });
    it("use no em dash", () => {
      for (const tr of Object.values(dict)) expect(tr).not.toContain("—");
    });
  });
}

describe("Spanish coverage", () => {
  it("has every key German has", () => {
    const missing = Object.keys(de).filter((k) => !(k in es));
    expect(missing).toEqual([]);
  });
});
