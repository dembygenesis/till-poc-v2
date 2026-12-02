import { readFileSync } from "node:fs";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderVersion } from "./render";

const till = () => document.querySelector(".till")!;

describe("lesson 8 · the payoff", () => {
  it("success-v29-four-palettes-and-dark-mode", async () => {
    renderVersion("v29");
    const user = userEvent.setup();
    const theme = within(screen.getByRole("group", { name: "Theme" }));
    expect(theme.getAllByRole("radio").map((r) => r.getAttribute("aria-label"))).toEqual(["Sage", "Lavender", "Ocean", "Stone"]);
    await user.click(theme.getByRole("radio", { name: "Lavender" }));
    expect(till()).toHaveAttribute("data-palette", "lavender");
    await user.click(theme.getByRole("switch", { name: "Dark mode" }));
    expect(till()).toHaveAttribute("data-mode", "dark");
  });

  it("success-v29-a-theme-only-changes-variables", () => {
    const css = readFileSync("till/styles/themes.css", "utf8");
    const blocks = [...css.matchAll(/\[data-(?:palette|mode)="[a-z]+"\][^{]*\{([^}]*)\}/g)].map((m) => m[1]);
    // Sage is the base palette (color.css): three palettes and dark need blocks.
    expect(blocks.length).toBe(4);
    const declarations = blocks.flatMap((b) => b.split(";").map((d) => d.trim()).filter(Boolean));
    expect(declarations.filter((d) => !d.startsWith("--"))).toEqual([]);
  });

  it("success-v30-on-a-phone-the-order-opens-from-a-button", async () => {
    renderVersion("v30");
    const user = userEvent.setup();
    const order = screen.getByRole("complementary", { name: "Order" });
    expect(order).toHaveAttribute("data-open", "false");
    await user.click(screen.getByRole("button", { name: /View order/ }));
    expect(order).toHaveAttribute("data-open", "true");
    expect(readFileSync("till/styles/phone.css", "utf8")).toMatch(/@media \(max-width: 768px\)/);
  });
});
