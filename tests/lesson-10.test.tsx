import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderVersion } from "./render";

const menu = () => within(screen.getByRole("region", { name: "Menu" }));
const order = () => within(screen.getByRole("complementary", { name: "Order" }));
const tab = (name: string) => screen.getByRole("tab", { name: new RegExp(name) });

// A croissant on the order, then Save Ticket.
async function park(version: string) {
  renderVersion(version);
  const user = userEvent.setup();
  await user.click(menu().getByRole("button", { name: /Croissant/ }));
  await user.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Add to Order" }));
  await user.click(order().getByRole("button", { name: "Save Ticket" }));
  return user;
}

describe("lesson 10 · tickets", () => {
  it("success-v34-save-ticket-parks-the-order-and-the-badge-counts-it", async () => {
    await park("v34");
    expect(order().queryAllByRole("listitem")).toHaveLength(0);
    expect(tab("Tickets")).toHaveTextContent("1");
  });

  it("success-v35-the-tickets-tab-lists-parked-orders", async () => {
    const user = await park("v35");
    await user.click(tab("Tickets"));
    expect(tab("Tickets")).toHaveAttribute("aria-selected", "true");
    const list = within(screen.getByRole("region", { name: "Tickets" }));
    const ticket = list.getByRole("article", { name: "Ticket #1" });
    expect(ticket).toHaveTextContent("Croissant");
    expect(ticket).toHaveTextContent("₱170");
  });

  it("success-v36-reopening-a-ticket-puts-it-back-in-the-cart", async () => {
    const user = await park("v36");
    await user.click(tab("Tickets"));
    await user.click(screen.getByRole("button", { name: "Reopen Ticket #1" }));
    expect(tab("Orders")).toHaveAttribute("aria-selected", "true");
    expect(order().getAllByRole("listitem")[0]).toHaveTextContent("Croissant");
    expect(tab("Tickets")).not.toHaveTextContent(/\d/);
  });
});
