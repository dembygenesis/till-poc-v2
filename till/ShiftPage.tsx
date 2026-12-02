"use client";

import { useState } from "react";
import { useFeature } from "@/lab/features";
import { CloseShift } from "./CloseShift";
import { PinPrompt } from "./PinPrompt";
import { peso } from "./money";
import { expectedCash, shiftReceipts, useOrder } from "./order";

// v40 · the open shift: what it started with, what it sold, and the cash the
// drawer should hold now. Expected cash is computed, never typed.
export function ShiftPage() {
  const order = useOrder();
  const closes = useFeature("closeShift");
  const [closing, setClosing] = useState(false);
  const guarded = useFeature("pin");
  const [asking, setAsking] = useState(false);
  if (!order) return null;
  const { shift } = order;
  const sales = shiftReceipts(order.receipts, shift);
  const sold = sales.reduce((sum, r) => sum + r.sale.total, 0);
  const expected = expectedCash(order.receipts, shift);
  return (
    <div className="shift">
      <article className="shift-card" aria-label={`Shift #${shift.id}`}>
        <h2>Shift #{shift.id}</h2>
        <small>Opened {new Date(shift.openedAt).toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" })}</small>
        <p>
          <span>Opening cash</span>
          <span data-testid="opening-cash">{peso(shift.openingCash)}</span>
        </p>
        <p>
          <span>Sales</span>
          <span data-testid="shift-sales">
            {sales.length} {sales.length === 1 ? "sale" : "sales"} · {peso(sold)}
          </span>
        </p>
        <p className="shift-expected">
          <span>Expected cash</span>
          <span data-testid="expected-cash">{peso(expected)}</span>
        </p>
        {closes && shift.open && (
          <button type="button" className="primary complete" onClick={() => (guarded ? setAsking(true) : setClosing(true))}>
            Close Shift
          </button>
        )}
        {closes && !shift.open && <p className="shift-closed">Shift closed.</p>}
      </article>
      {asking && (
        <PinPrompt
          onPass={() => {
            setAsking(false);
            setClosing(true);
          }}
          onCancel={() => setAsking(false)}
        />
      )}
      {closing && (
        <CloseShift
          expected={expected}
          onClose={(counted) => {
            order.closeShift(counted);
            setClosing(false);
          }}
          onCancel={() => setClosing(false)}
        />
      )}
    </div>
  );
}
