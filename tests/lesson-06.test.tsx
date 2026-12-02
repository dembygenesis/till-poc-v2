import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderVersion } from "./render";

const menu = () => within(screen.getByRole("region", { name: "Menu" }));
const order = () => within(screen.getByRole("complementary", { name: "Order" }));

async function openMatcha(version: string) {
  renderVersion(version);
  const user = userEvent.setup();
  await user.click(menu().getByRole("button", { name: /Matcha Latte/ }));
  return { user, dialog: within(screen.getByRole("dialog", { name: "Matcha Latte" })) };
}

describe("lesson 6 · the modal", () => {
  it("success-v22-tapping-opens-the-choices-and-add-puts-the-size-on-the-order", async () => {
    const { user, dialog } = await openMatcha("v22");
    expect(dialog.getByRole("radiogroup", { name: "Size" })).toBeInTheDocument();
    expect(dialog.getByRole("radiogroup", { name: "Milk Choice" })).toBeInTheDocument();
    expect(dialog.getByRole("group", { name: "Add-Ons" })).toBeInTheDocument();
    await user.click(dialog.getByRole("radio", { name: /Large/ }));
    await user.click(dialog.getByRole("button", { name: "Add to Order" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(order().getAllByRole("listitem")[0]).toHaveTextContent("Matcha Latte (Large)");
  });

  it("success-v22-escape-closes-without-adding", async () => {
    const { user } = await openMatcha("v22");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(order().queryAllByRole("listitem")).toHaveLength(0);
  });
});
