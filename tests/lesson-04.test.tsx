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

  it("success-v13-four-tabs-orders-selected", () => {
    renderVersion("v13");
    const tabs = within(screen.getByRole("tablist")).getAllByRole("tab");
    expect(tabs.map((t) => t.textContent?.replace(/\d+$/, "").trim())).toEqual(["Orders", "Tickets", "Shifts", "Receipts"]);
    expect(screen.getByRole("tab", { name: /Orders/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: /Tickets/ })).toHaveAttribute("aria-selected", "false");
  });

  it("success-v14-a-search-box-above-the-menu", () => {
    renderVersion("v14");
    const menu = screen.getByRole("region", { name: "Menu" });
    expect(within(menu).getByRole("searchbox", { name: "Search menu items" })).toBeInTheDocument();
  });

  it("success-v15-category-chips-all-first-and-pressed", () => {
    renderVersion("v15");
    const chips = within(screen.getByRole("group", { name: "Categories" })).getAllByRole("button");
    expect(chips.map((c) => c.textContent)).toEqual(["All", "Coffee", "Non-Coffee", "Pastries", "Meals", "Add-Ons"]);
    expect(chips[0]).toHaveAttribute("aria-pressed", "true");
  });

  it("success-v16-the-cart-panel-with-one-primary-action", () => {
    renderVersion("v16");
    const order = screen.getByRole("complementary", { name: "Order" });
    expect(within(order).getByRole("heading", { name: "Order #3" })).toBeInTheDocument();
    expect(order).toHaveTextContent("Total");
    expect(within(order).getByRole("button", { name: "Checkout" })).toHaveClass("primary");
    expect(within(order).getByRole("button", { name: "Save Ticket" })).not.toHaveClass("primary");
  });
});
