"use client";

import { createContext, useContext, useReducer, type Dispatch } from "react";
import type { MenuItem } from "@/data/menu";

// The order the cashier is building. One owner, the till, so the menu (which
// adds) and the cart (which shows) read the same lines.
export type Line = { item: MenuItem; qty: number };

export type Action =
  | { type: "add"; item: MenuItem }
  | { type: "more"; id: number }
  | { type: "less"; id: number };

function reduce(lines: Line[], action: Action): Line[] {
  switch (action.type) {
    case "add": {
      const found = lines.find((l) => l.item.id === action.item.id);
      if (found) return lines.map((l) => (l === found ? { ...l, qty: l.qty + 1 } : l));
      return [...lines, { item: action.item, qty: 1 }];
    }
    case "more":
      return lines.map((l) => (l.item.id === action.id ? { ...l, qty: l.qty + 1 } : l));
    case "less":
      // At zero the line goes: an order never holds a line of nothing.
      return lines
        .map((l) => (l.item.id === action.id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0);
  }
}

type Order = { lines: Line[]; dispatch: Dispatch<Action> };

const OrderContext = createContext<Order | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [lines, dispatch] = useReducer(reduce, []);
  return <OrderContext value={{ lines, dispatch }}>{children}</OrderContext>;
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
  return lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);
}
