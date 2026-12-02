"use client";

import { useState } from "react";
import { peso } from "./money";
import { useOrder } from "./order";

// v33 · one order paid across several methods. Remaining is computed from the
// parts on every keystroke, never kept: a stored remaining drifts from them.
export function SplitPay({ due, methods }: { due: number; methods: string[] }) {
  const order = useOrder();
  const [parts, setParts] = useState<Record<string, string>>({});
  const paid = methods.reduce((sum, m) => sum + (Number(parts[m]) || 0), 0);
  const remaining = due - paid;
  const covered = remaining <= 0;
  return (
    <div className="split">
      {methods.map((m) => (
        <label key={m} className="pay-amount">
          {m}
          <input
            type="number"
            inputMode="numeric"
            min={0}
            aria-label={`${m} part`}
            value={parts[m] ?? ""}
            onChange={(e) => setParts((p) => ({ ...p, [m]: e.target.value }))}
          />
        </label>
      ))}
      <p className={covered ? "split-remaining covered" : "split-remaining"} data-testid="split-remaining">
        {covered ? "Covered" : `Remaining: ${peso(remaining)}`}
      </p>
      <button
        type="button"
        className="primary complete"
        disabled={!covered}
        onClick={() =>
          order?.complete({
            total: due,
            tendered: paid,
            change: -remaining,
            method: "Split",
            cash: (Number(parts.Cash) || 0) + remaining,
          })
        }
      >
        Complete Split Payment
      </button>
    </div>
  );
}
