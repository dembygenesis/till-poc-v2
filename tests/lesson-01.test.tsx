import { readFileSync } from "node:fs";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderVersion } from "./render";

describe("lesson 1 · the page", () => {
  it("success-v01-the-page-says-till", () => {
    renderVersion("v01");
    expect(screen.getByRole("heading", { name: "Till" })).toBeInTheDocument();
  });

  it("success-v02-two-boxes-menu-and-order", () => {
    renderVersion("v02");
    expect(screen.getByRole("region", { name: "Menu" })).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: "Order" })).toBeInTheDocument();
  });
});
