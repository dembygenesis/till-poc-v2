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

  it("success-v09-the-card-shows-what-the-data-says", async () => {
    // Imported here, not at the top: MenuCard arrives in v09, and a missing
    // import at the top would fail every test in this file, not just this one.
    const path = "@/till/MenuCard";
    const { MenuCard } = await import(/* @vite-ignore */ path);
    render(
      <FeaturesProvider version="v09">
        <MenuCard
          tile={{
            item: { id: 99, name: "Test Brew", category: "Coffee", price: 999, swatch: "#777777", image: false, groupId: null, variant: "", stock: null },
            sizes: 1,
          }}
        />
      </FeaturesProvider>,
    );
    expect(screen.getByRole("button", { name: /Test Brew/ })).toHaveTextContent("₱999");
  });
});
