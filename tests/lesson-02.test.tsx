import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = (name: string) => readFileSync(`till/styles/${name}.css`, "utf8");
const defines = (text: string, ...vars: string[]) => vars.forEach((v) => expect(text).toMatch(new RegExp(`${v}\\s*:`)));

// Every .tsx under till/, so a hard-coded color anywhere in a component fails.
function components(dir = "till"): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? components(`${dir}/${e.name}`) : e.name.endsWith(".tsx") ? [`${dir}/${e.name}`] : [],
  );
}

describe("lesson 2 · the look", () => {
  it("success-v04-colors-are-variables", () => {
    const text = css("color");
    expect(text).toContain('[data-f~="color"]');
    defines(text, "--bg", "--text-primary", "--text-secondary", "--text-muted", "--accent");
  });

  it("error-v04-no-component-hard-codes-a-color", () => {
    const offenders = components().filter((f) => /#[0-9a-fA-F]{3,8}\b|rgba?\(/.test(readFileSync(f, "utf8")));
    expect(offenders).toEqual([]);
  });

  it("success-v05-one-font-three-sizes", () => {
    const text = css("font");
    expect(text).toContain('[data-f~="font"]');
    defines(text, "--font", "--fs-title", "--fs-body", "--fs-small");
  });

  it("success-v06-one-spacing-scale", () => {
    const text = css("spacing");
    expect(text).toContain('[data-f~="spacing"]');
    defines(text, "--space-1", "--space-2", "--space-3", "--space-4", "--space-5");
  });

  it("success-v07-corners-and-shadow-are-variables-and-used", () => {
    const text = css("depth");
    expect(text).toContain('[data-f~="depth"]');
    defines(text, "--radius", "--shadow-raised");
    expect(text).toMatch(/border-radius:\s*var\(--radius\)/);
    expect(text).toMatch(/box-shadow:\s*var\(--shadow-raised\)/);
  });
});
