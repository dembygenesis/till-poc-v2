import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderVersion } from "./render";

const menu = () => within(screen.getByRole("region", { name: "Menu" }));
const order = () => within(screen.getByRole("complementary", { name: "Order" }));
const lines = () => order().queryAllByRole("listitem");

describe("lesson 5 · it responds", () => {
  it("success-v17-tapping-a-card-adds-a-line-and-tapping-again-adds-quantity", async () => {
    renderVersion("v17");
    const user = userEvent.setup();
    expect(lines()).toHaveLength(0);
    await user.click(menu().getByRole("button", { name: /Croissant/ }));
    await user.click(menu().getByRole("button", { name: /Croissant/ }));
    expect(lines()).toHaveLength(1);
    expect(lines()[0]).toHaveTextContent("Croissant");
    expect(lines()[0]).toHaveTextContent("2");
  });

  it("success-v18-plus-and-minus-change-quantity-and-zero-removes-the-line", async () => {
    renderVersion("v18");
    const user = userEvent.setup();
    await user.click(menu().getByRole("button", { name: /Croissant/ }));
    await user.click(order().getByRole("button", { name: "More Croissant" }));
    expect(lines()[0]).toHaveTextContent("2");
    await user.click(order().getByRole("button", { name: "Less Croissant" }));
    await user.click(order().getByRole("button", { name: "Less Croissant" }));
    expect(lines()).toHaveLength(0);
  });

  it("success-v19-the-total-is-computed-from-the-lines", async () => {
    renderVersion("v19");
    const user = userEvent.setup();
    await user.click(menu().getByRole("button", { name: /Croissant/ }));
    await user.click(menu().getByRole("button", { name: /Croissant/ }));
    await user.click(menu().getByRole("button", { name: /Lemon Soda/ }));
    expect(order().getByTestId("total")).toHaveTextContent("₱435");
  });

  it("success-v20-search-and-chips-filter-the-menu", async () => {
    renderVersion("v20");
    const user = userEvent.setup();
    await user.click(menu().getByRole("button", { name: "Pastries" }));
    expect(menu().getAllByRole("button", { name: /₱/ }).map((b) => b.querySelector(".card-name")?.textContent)).toEqual([
      "Croissant", "Banana Bread", "Blueberry Muffin",
    ]);
    await user.click(menu().getByRole("button", { name: "All" }));
    await user.type(menu().getByRole("searchbox", { name: "Search menu items" }), "tea");
    expect(menu().getAllByRole("button", { name: /₱/ }).map((b) => b.querySelector(".card-name")?.textContent)).toEqual([
      "Earl Grey Tea",
    ]);
  });

  it("success-v21-the-order-says-dine-in-or-takeout-and-for-whom", () => {
    renderVersion("v21");
    const select = order().getByRole("combobox", { name: "Order type" });
    expect(within(select).getAllByRole("option").map((o) => o.textContent)).toEqual(["Dine-in", "Takeout"]);
    expect(order().getByRole("textbox", { name: "Table" })).toBeInTheDocument();
    expect(order().getByRole("textbox", { name: "Customer name" })).toBeInTheDocument();
    expect(order().getByRole("textbox", { name: "Email (rewards)" })).toBeInTheDocument();
  });
});
