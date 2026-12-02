import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderVersion } from "./render";

const menu = () => within(screen.getByRole("region", { name: "Menu" }));
const order = () => within(screen.getByRole("complementary", { name: "Order" }));
const methods = () => within(order().getByRole("group", { name: "Payment method" }));

// A croissant (₱170) on the order, then Checkout.
async function checkout(version: string) {
  renderVersion(version);
  const user = userEvent.setup();
  await user.click(menu().getByRole("button", { name: /Croissant/ }));
  await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Add to Order" }));
  await user.click(order().getByRole("button", { name: "Checkout" }));
  return user;
}

describe("lesson 9 · other payments", () => {
  it("success-v31-gcash-shows-the-qr-and-completes-on-confirm", async () => {
    const user = await checkout("v31");
    expect(methods().getAllByRole("button").map((b) => b.textContent)).toEqual(["Cash", "GCash"]);
    await user.click(methods().getByRole("button", { name: "GCash" }));
    expect(order().getByText("GCash QR")).toBeInTheDocument();
    expect(order().getByTestId("wallet-amount")).toHaveTextContent("₱170");
    await user.click(order().getByRole("button", { name: "Confirm GCash Payment" }));
    expect(within(screen.getByRole("dialog", { name: "Order complete" })).getByTestId("sale-change")).toHaveTextContent("₱0");
  });

  it("success-v32-maya-and-bank-are-the-same-view", async () => {
    const user = await checkout("v32");
    expect(methods().getAllByRole("button").map((b) => b.textContent)).toEqual(["Cash", "GCash", "Maya", "Bank"]);
    await user.click(methods().getByRole("button", { name: "Bank" }));
    expect(order().getByText("Bank QR")).toBeInTheDocument();
    expect(order().getByRole("button", { name: "Confirm Bank Payment" })).toBeInTheDocument();
  });

  it("success-v33-split-computes-what-is-left", async () => {
    const user = await checkout("v33");
    await user.click(methods().getByRole("button", { name: "Split" }));
    await user.type(order().getByRole("spinbutton", { name: "Cash part" }), "100");
    expect(order().getByTestId("split-remaining")).toHaveTextContent("Remaining: ₱70");
    expect(order().getByRole("button", { name: /Complete Split/ })).toBeDisabled();
    await user.type(order().getByRole("spinbutton", { name: "GCash part" }), "70");
    expect(order().getByTestId("split-remaining")).toHaveTextContent("Covered");
    await user.click(order().getByRole("button", { name: /Complete Split/ }));
    expect(screen.getByRole("dialog", { name: "Order complete" })).toBeInTheDocument();
  });
});
