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
});
