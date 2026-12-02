import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderVersion } from "./render";

const menu = () => within(screen.getByRole("region", { name: "Menu" }));
const order = () => within(screen.getByRole("complementary", { name: "Order" }));

// A croissant (₱170) on the order, then Checkout.
async function checkout(version: string) {
  renderVersion(version);
  const user = userEvent.setup();
  await user.click(menu().getByRole("button", { name: /Croissant/ }));
  await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Add to Order" }));
  await user.click(order().getByRole("button", { name: "Checkout" }));
  return user;
}

describe("lesson 7 · payment", () => {
  it("success-v25-checkout-swaps-the-cart-for-payment-and-back-keeps-the-cart", async () => {
    const user = await checkout("v25");
    expect(order().getByRole("heading", { name: "Payment" })).toBeInTheDocument();
    expect(order().getByTestId("pay-total")).toHaveTextContent("₱170");
    await user.click(order().getByRole("button", { name: "Back to cart" }));
    expect(order().getAllByRole("listitem")[0]).toHaveTextContent("Croissant");
  });

  it("success-v26-cash-takes-an-amount-or-a-quick-amount", async () => {
    const user = await checkout("v26");
    const quick = order().getAllByRole("button", { name: /^₱\d+$/ }).map((b) => b.textContent);
    expect(quick).toEqual(["₱170", "₱200"]);
    await user.click(order().getByRole("button", { name: "₱200" }));
    expect(order().getByRole("spinbutton", { name: "Amount tendered" })).toHaveValue(200);
  });

  it("success-v27-change-or-short-and-complete-waits-for-enough", async () => {
    const user = await checkout("v27");
    const amount = order().getByRole("spinbutton", { name: "Amount tendered" });
    await user.type(amount, "100");
    expect(order().getByTestId("change")).toHaveTextContent("₱70 short");
    expect(order().getByRole("button", { name: /Complete Order/ })).toBeDisabled();
    await user.clear(amount);
    await user.type(amount, "200");
    expect(order().getByTestId("change")).toHaveTextContent("₱30");
    expect(order().getByRole("button", { name: /Complete Order/ })).toBeEnabled();
  });

  it("success-v28-complete-shows-the-change-and-starts-a-new-order", async () => {
    const user = await checkout("v28");
    await user.click(order().getByRole("button", { name: "₱200" }));
    await user.click(order().getByRole("button", { name: /Complete Order/ }));
    const done = within(screen.getByRole("dialog", { name: "Order complete" }));
    expect(done.getByTestId("sale-change")).toHaveTextContent("₱30");
    await user.click(done.getByRole("button", { name: "New Order" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(order().queryAllByRole("listitem")).toHaveLength(0);
  });
});
