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

  it("success-v23-a-required-choice-and-a-live-item-total", async () => {
    const { user, dialog } = await openMatcha("v23");
    const sugar = dialog.getByRole("radiogroup", { name: /Sugar Level/ });
    expect(sugar).toHaveTextContent("Required");
    expect(within(sugar).getByRole("radio", { name: "100%" })).toBeChecked();
    expect(dialog.getByTestId("item-total")).toHaveTextContent("₱180");
    await user.click(dialog.getByRole("radio", { name: /Oat Milk/ }));
    await user.click(dialog.getByRole("checkbox", { name: /Extra Shot/ }));
    expect(dialog.getByTestId("item-total")).toHaveTextContent("₱235");
  });

  it("success-v24-the-choices-go-on-the-line-and-into-its-price", async () => {
    const { user, dialog } = await openMatcha("v24");
    await user.click(dialog.getByRole("radio", { name: /Oat Milk/ }));
    await user.click(dialog.getByRole("button", { name: "Add to Order" }));
    await user.click(menu().getByRole("button", { name: /Matcha Latte/ }));
    await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Add to Order" }));
    const lines = order().getAllByRole("listitem");
    expect(lines).toHaveLength(2);
    expect(lines[0]).toHaveTextContent("Oat Milk");
    expect(lines[0]).toHaveTextContent("₱205");
    expect(lines[1]).toHaveTextContent("₱180");
  });
});
