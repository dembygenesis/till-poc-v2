import { describe, expect, it } from "vitest";
import { FEATURES, VERSIONS, featuresOf } from "@/lab/versions";

describe("the version list", () => {
  it("success-every-version-extends-the-one-before-it", () => {
    VERSIONS.forEach((v, i) => expect(v.extends).toBe(VERSIONS[i - 1]?.id));
  });
  it("success-every-feature-is-declared-and-added-once", () => {
    const added = VERSIONS.flatMap((v) => v.add);
    added.forEach((f) => expect(Object.keys(FEATURES)).toContain(f));
    expect(new Set(added).size).toBe(added.length);
  });
  it("success-a-version-has-everything-before-it", () => {
    VERSIONS.forEach((v, i) => {
      const prev = VERSIONS[i - 1];
      if (prev) featuresOf(prev.id).forEach((f) => expect(featuresOf(v.id).has(f)).toBe(true));
    });
  });
});

describe("the till's stylesheets", () => {
  it("success-every-stylesheet-is-imported", async () => {
    const { existsSync, readdirSync, readFileSync } = await import("node:fs");
    if (!existsSync("till/styles")) return;
    const till = readFileSync("till/Till.tsx", "utf8");
    const missing = readdirSync("till/styles").filter((f) => f.endsWith(".css") && !till.includes(`./styles/${f}`));
    expect(missing).toEqual([]);
  });
});
