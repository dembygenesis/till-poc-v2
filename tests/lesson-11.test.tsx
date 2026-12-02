import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderVersion } from "./render";

const menu = () => within(screen.getByRole("region", { name: "Menu" }));
const order = () => within(screen.getByRole("complementary", { name: "Order" }));
const tab = (name: string) => screen.getByRole("tab", { name: new RegExp(name) });

// Sell a croissant (₱170) for ₱200 cash, start a new order, open Receipts.
async function sell(version: string) {
  renderVersion(version);
  const user = userEvent.setup();
  await user.click(menu().getByRole("button", { name: /Croissant/ }));
  await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Add to Order" }));
  await user.click(order().getByRole("button", { name: "Checkout" }));
  await user.click(order().getByRole("button", { name: "₱200" }));
  await user.click(order().getByRole("button", { name: /Complete Order/ }));
  await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "New Order" }));
  await user.click(tab("Receipts"));
  return user;
}

describe("lesson 11 · receipts", () => {
  it("success-v37-every-sale-is-on-the-receipts-tab", async () => {
    await sell("v37");
    expect(tab("Receipts")).toHaveTextContent("1");
    const receipt = within(screen.getByRole("region", { name: "Receipts" })).getByRole("article", { name: "TXN-00042" });
    expect(receipt).toHaveTextContent("₱170");
    expect(receipt).toHaveTextContent("Cash");
  });

  it("success-v38-a-receipt-shows-the-same-numbers-as-the-sale", async () => {
    const user = await sell("v38");
    await user.click(screen.getByRole("button", { name: "View TXN-00042" }));
    const detail = within(screen.getByRole("dialog", { name: "Receipt TXN-00042" }));
    expect(detail.getByText(/Croissant/)).toBeInTheDocument();
    expect(detail.getByTestId("receipt-total")).toHaveTextContent("₱170");
    expect(detail.getByTestId("receipt-tendered")).toHaveTextContent("₱200");
    expect(detail.getByTestId("receipt-change")).toHaveTextContent("₱30");
  });

  it("success-v39-print-asks-for-a-printer-once-then-sends", async () => {
    const user = await sell("v39");
    await user.click(screen.getByRole("button", { name: "View TXN-00042" }));
    await user.click(screen.getByRole("button", { name: "Print" }));
    const setup = within(screen.getByRole("dialog", { name: "Printer setup" }));
    await user.type(setup.getByRole("textbox", { name: "Printer name" }), "Counter");
    await user.click(setup.getByRole("radio", { name: "Network" }));
    expect(setup.getByRole("button", { name: "Save" })).toBeDisabled();
    await user.type(setup.getByRole("textbox", { name: "IP address" }), "192.168.1.50");
    await user.click(setup.getByRole("button", { name: "Save" }));
    await user.click(screen.getByRole("button", { name: "Print" }));
    expect(screen.getByRole("status")).toHaveTextContent("Sent to Counter");
  });
});
