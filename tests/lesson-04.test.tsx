import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderVersion } from "./render";

describe("lesson 4 · placing them", () => {
  it("success-v12-the-top-bar-says-who-and-which-order", () => {
    renderVersion("v12");
    const bar = screen.getByRole("banner");
    expect(bar).toHaveTextContent("Mia");
    expect(bar).toHaveTextContent("Order #3");
    expect(bar).toHaveTextContent("Shift: Open");
  });
});
