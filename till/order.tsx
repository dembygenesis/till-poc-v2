"use client";

import { createContext, useContext, useReducer, useState, type Dispatch } from "react";
import type { MenuItem } from "@/data/menu";
import type { Option } from "@/data/modifiers";
import { SESSION } from "@/data/session";

// The order the cashier is building. One owner, the till, so the menu (which
// adds) and the cart (which shows) read the same lines.
// v24 · a line is an item with its options: oat and whole milk are two lines,
// so a line's key is the item and its options together.
export type Line = { key: string; item: MenuItem; options: Option[]; qty: number };

function keyOf(item: MenuItem, options: Option[]): string {
  return [item.id, ...options.map((o) => o.id).sort((a, b) => a - b)].join(":");
}

export type Action =
  | { type: "add"; item: MenuItem; options?: Option[] }
  | { type: "more"; key: string }
  | { type: "less"; key: string }
  | { type: "clear" }
  | { type: "load"; lines: Line[] };

function reduce(lines: Line[], action: Action): Line[] {
  switch (action.type) {
    case "add": {
      const options = action.options ?? [];
      const key = keyOf(action.item, options);
      const found = lines.find((l) => l.key === key);
      if (found) return lines.map((l) => (l === found ? { ...l, qty: l.qty + 1 } : l));
      return [...lines, { key, item: action.item, options, qty: 1 }];
    }
    case "more":
      return lines.map((l) => (l.key === action.key ? { ...l, qty: l.qty + 1 } : l));
    case "less":
      // At zero the line goes: an order never holds a line of nothing.
      return lines
        .map((l) => (l.key === action.key ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0);
    case "clear":
      return [];
    case "load":
      return action.lines;
  }
}

// v25 · where the order is: being built, or being paid for.
export type Stage = "cart" | "payment";

// v28 · a finished sale: what was due, what was handed over, the change.
export type Sale = { total: number; tendered: number; change: number; method?: string; cash?: number };

// v40 · how much of a sale stayed in the drawer as cash: all of a cash sale,
// the cash part of a split (less its change), none of a wallet payment.
export function cashIn(sale: Sale): number {
  if ((sale.method ?? "Cash") === "Cash") return sale.total;
  return sale.cash ?? 0;
}

type Order = {
  lines: Line[];
  dispatch: Dispatch<Action>;
  stage: Stage;
  setStage: (s: Stage) => void;
  sale: Sale | null;
  complete: (sale: Sale) => void;
  newOrder: () => void;
  tickets: Ticket[];
  saveTicket: () => void;
  reopen: (id: number) => void;
  receipts: Receipt[];
  printer: Printer | null;
  setPrinter: (p: Printer) => void;
  shift: Shift;
  closeShift: (counted: number) => void;
  history: ClosedShift[];
  openShift: () => void;
};

// v41 · a closed shift: what the drawer should have held, and what was counted.
export type ClosedShift = Shift & { closedAt: string; expected: number; counted: number };

// The cash a shift's drawer should hold: its float plus the cash it took.
export function expectedCash(receipts: Receipt[], shift: Shift): number {
  return shift.openingCash + shiftReceipts(receipts, shift).reduce((sum, r) => sum + cashIn(r.sale), 0);
}

// Counted against expected, in words: over, short, or exact.
export function difference(counted: number, expected: number): string {
  const d = counted - expected;
  if (d === 0) return "Exact";
  return `₱${Math.abs(d).toLocaleString("en-PH")} ${d > 0 ? "over" : "short"}`;
}

// v40 · the cashier's shift: when it opened and the cash it started with.
export type Shift = { id: number; openedAt: string; openingCash: number; open: boolean };

// The sales of a shift are the receipts since it opened.
export function shiftReceipts(receipts: Receipt[], shift: Shift): Receipt[] {
  return receipts.filter((r) => r.at >= shift.openedAt);
}

// v39 · the receipt printer, set up once for the device.
export type Printer = { name: string; paper: "58mm" | "80mm"; connection: "USB" | "Network"; ip: string };

// v37 · a finished sale on record. Its lines are written down as they were
// sold, prices included: a receipt must not change when the menu does.
export type ReceiptLine = { key: string; name: string; note: string; qty: number; price: number };
export type Receipt = { txn: number; at: string; lines: ReceiptLine[]; sale: Sale };

export function txnLabel(txn: number): string {
  return `TXN-${String(txn).padStart(5, "0")}`;
}

// v34 · a parked order: its lines, kept aside until it is reopened.
export type Ticket = { id: number; lines: Line[] };

const OrderContext = createContext<Order | null>(null);

// The float a shift starts with, until a later series reads it from the device.
const OPENING_CASH = 1000;

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [lines, dispatch] = useReducer(reduce, []);
  const [stage, setStage] = useState<Stage>("cart");
  const [sale, setSale] = useState<Sale | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [nextTicket, setNextTicket] = useState(1);
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [printer, setPrinter] = useState<Printer | null>(null);
  const [shift, setShift] = useState<Shift>(() => ({ id: 1, openedAt: new Date().toISOString(), openingCash: OPENING_CASH, open: true }));
  const [history, setHistory] = useState<ClosedShift[]>([]);
  const closeShift = (counted: number) => {
    const closed = { ...shift, open: false, closedAt: new Date().toISOString(), expected: expectedCash(receipts, shift), counted };
    setHistory((h) => [closed, ...h]);
    setShift(closed);
  };
  // v43 · the next shift starts from the float; its sales start from now.
  const openShift = () => setShift({ id: shift.id + 1, openedAt: new Date().toISOString(), openingCash: OPENING_CASH, open: true });
  const complete = (s: Sale) => {
    setSale(s);
    const sold = lines.map((l) => ({ key: l.key, name: lineName(l.item), note: lineNote(l), qty: l.qty, price: linePrice(l) }));
    setReceipts((r) => [{ txn: SESSION.txn + r.length, at: new Date().toISOString(), lines: sold, sale: s }, ...r]);
  };
  const saveTicket = () => {
    if (lines.length === 0) return;
    setTickets((t) => [...t, { id: nextTicket, lines }]);
    setNextTicket((n) => n + 1);
    dispatch({ type: "clear" });
  };
  // v36 · a ticket goes back into an empty cart and leaves the list: it is
  // either parked or being served, never both.
  const reopen = (id: number) => {
    const ticket = tickets.find((t) => t.id === id);
    if (!ticket || lines.length > 0) return;
    dispatch({ type: "load", lines: ticket.lines });
    setTickets((all) => all.filter((t) => t.id !== id));
  };
  const newOrder = () => {
    dispatch({ type: "clear" });
    setStage("cart");
    setSale(null);
  };
  return (
    <OrderContext value={{ lines, dispatch, stage, setStage, sale, complete, newOrder, tickets, saveTicket, reopen, receipts, printer, setPrinter, shift, closeShift, history, openShift }}>
      {children}
    </OrderContext>
  );
}

// useOrder is null outside a till: a card rendered on its own adds to nothing.
export function useOrder(): Order | null {
  return useContext(OrderContext);
}

// A line's name: a drink with sizes says which size.
export function lineName(item: MenuItem): string {
  return item.groupId === null ? item.name : `${item.name} (${item.variant})`;
}

// The total is computed from the lines every render, never stored: a stored
// total is a second copy of the lines that can disagree with them.
export function total(lines: Line[]): number {
  return lines.reduce((sum, l) => sum + linePrice(l), 0);
}

// One line's price: the item and its options, times the quantity.
export function linePrice(l: Line): number {
  return (l.item.price + l.options.reduce((sum, o) => sum + o.price, 0)) * l.qty;
}

// What a line shows under its name: the choices that are not the default.
export function lineNote(l: Line): string {
  return l.options
    .filter((o) => !o.isDefault)
    .map((o) => (o.price > 0 ? `${o.name} (+${o.price})` : o.name))
    .join(", ");
}
