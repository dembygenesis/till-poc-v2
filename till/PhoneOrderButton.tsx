"use client";

import { peso } from "./money";
import { total, useOrder } from "./order";

// v30 · on a phone the order is a sheet over the menu; this bar opens and
// closes it. On a wide screen it is hidden and the order panel is always there.
export function PhoneOrderButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const lines = useOrder()?.lines ?? [];
  const count = lines.reduce((n, l) => n + l.qty, 0);
  return (
    <button type="button" className="phone-order" aria-expanded={open} onClick={onToggle}>
      {open ? "Back to menu" : `View order (${count})`} <span>{peso(total(lines))}</span>
    </button>
  );
}
