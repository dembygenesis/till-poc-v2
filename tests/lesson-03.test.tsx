import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FeaturesProvider } from "@/lab/features";
import { renderVersion } from "./render";

const menu = () => screen.getByRole("region", { name: "Menu" });

describe("lesson 3 · components", () => {
  it("success-v08-one-card-on-the-screen", () => {
    renderVersion("v08");
    const card = within(menu()).getByRole("button", { name: /Matcha Latte/ });
    expect(card).toHaveTextContent("₱180");
  });
});
