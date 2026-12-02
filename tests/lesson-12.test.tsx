import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderVersion } from "./render";

const menu = () => within(screen.getByRole("region", { name: "Menu" }));
const order = () => within(screen.getByRole("complementary", { name: "Order" }));
const tab = (name: string) => screen.getByRole("tab", { name: new RegExp(name) });
const shifts = () => within(screen.getByRole("region", { name: "Shifts" }));

// Sell a croissant (₱170) for cash, then open the Shifts tab.
async function sellThenShifts(version: string) {
  renderVersion(version);
  const user = userEvent.setup();
  await user.click(menu().getByRole("button", { name: /Croissant/ }));
  await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Add to Order" }));
  await user.click(order().getByRole("button", { name: "Checkout" }));
  await user.click(order().getByRole("button", { name: "₱170" }));
  await user.click(order().getByRole("button", { name: /Complete Order/ }));
  await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "New Order" }));
  await user.click(tab("Shifts"));
  return user;
}

async function closeWith(user: ReturnType<typeof userEvent.setup>, counted: string, pin?: string) {
  await user.click(shifts().getByRole("button", { name: "Close Shift" }));
  if (pin !== undefined) {
    const ask = within(screen.getByRole("dialog", { name: "Admin PIN" }));
    await user.type(ask.getByLabelText("PIN"), pin);
    await user.click(ask.getByRole("button", { name: "Continue" }));
  }
  const close = within(screen.getByRole("dialog", { name: "Close shift" }));
  await user.type(close.getByRole("spinbutton", { name: "Counted cash" }), counted);
  return close;
}

describe("lesson 12 · shifts", () => {
  it("success-v40-the-shift-shows-what-the-drawer-should-hold", async () => {
    await sellThenShifts("v40");
    expect(shifts().getByTestId("opening-cash")).toHaveTextContent("₱1,000");
    expect(shifts().getByTestId("shift-sales")).toHaveTextContent("1 sale · ₱170");
    expect(shifts().getByTestId("expected-cash")).toHaveTextContent("₱1,170");
  });

  it("success-v41-closing-counts-the-drawer-and-computes-the-difference", async () => {
    const user = await sellThenShifts("v41");
    const close = await closeWith(user, "1150");
    expect(close.getByTestId("cash-difference")).toHaveTextContent("₱20 short");
    await user.click(close.getByRole("button", { name: "Close Shift" }));
    expect(screen.getByRole("banner")).toHaveTextContent("Shift: Closed");
  });

  it("error-v42-a-wrong-pin-does-not-open-the-close", async () => {
    const user = await sellThenShifts("v42");
    await user.click(shifts().getByRole("button", { name: "Close Shift" }));
    const ask = within(screen.getByRole("dialog", { name: "Admin PIN" }));
    await user.type(ask.getByLabelText("PIN"), "0000");
    await user.click(ask.getByRole("button", { name: "Continue" }));
    expect(ask.getByRole("alert")).toHaveTextContent("Wrong PIN");
    expect(screen.queryByRole("dialog", { name: "Close shift" })).not.toBeInTheDocument();
  });

  it("success-v42-the-right-pin-opens-the-close", async () => {
    const user = await sellThenShifts("v42");
    const close = await closeWith(user, "1170", "1234");
    expect(close.getByTestId("cash-difference")).toHaveTextContent("Exact");
  });

  it("success-v43-a-closed-shift-goes-to-history-and-a-new-one-opens", async () => {
    const user = await sellThenShifts("v43");
    const close = await closeWith(user, "1190", "1234");
    await user.click(close.getByRole("button", { name: "Close Shift" }));
    const past = shifts().getByRole("article", { name: "Shift #1" });
    expect(past).toHaveTextContent("₱20 over");
    await user.click(shifts().getByRole("button", { name: "Open Shift" }));
    expect(screen.getByRole("banner")).toHaveTextContent("Shift: Open");
    expect(shifts().getByTestId("shift-sales")).toHaveTextContent("0 sales · ₱0");
  });
});
