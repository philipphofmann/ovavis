import { describe, it, expect } from "vitest";
import { CATEGORIES, isScaled, tagLabel } from "./tags";

describe("skin tags", () => {
  const skin = CATEGORIES.find((c) => c.id === "skin")!;
  it("has the new tags with skin ids and keeps body.acne", () => {
    const ids = skin.tags.map((x) => x.id);
    for (const id of ["skin.redness", "skin.blackheads", "skin.sensitive", "skin.chin_jaw", "body.acne"]) expect(ids).toContain(id);
  });
  it("scales only Skin breakout", () => {
    expect(isScaled("body.acne")).toBe(true);
    expect(isScaled("skin.redness")).toBe(false);
    expect(isScaled("skin.good")).toBe(false);
  });
  it("keeps the label of body.acne", () => {
    expect(tagLabel("body.acne")).toBe("Skin breakout");
  });
  it("has unique tag ids", () => {
    const all = CATEGORIES.flatMap((c) => c.tags.map((x) => x.id));
    expect(new Set(all).size).toBe(all.length);
  });
});
