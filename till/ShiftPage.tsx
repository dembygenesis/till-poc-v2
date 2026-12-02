"use client";

import { useState } from "react";
import { useFeature } from "@/lab/features";
import { CloseShift } from "./CloseShift";
import { PinPrompt } from "./PinPrompt";
import { peso } from "./money";
import { difference, expectedCash, shiftReceipts, useOrder } from "./order";

// v40 · the open shift: what it started with, what it sold, and the cash the
// drawer should hold now. Expected cash is computed, never typed.
export function ShiftPage() {
  const order = useOrder();
  const closes = useFeature("closeShift");
  const [closing, setClosing] = useState(false);
  const guarded = useFeature("pin");
  const [asking, setAsking] = useState(false);
  const keeps = useFeature("shiftHistory");
  if (!order) return null;
  const { shift } = order;
  const sales = shiftReceipts(order.receipts, shift);
  const sold = sales.reduce((sum, r) => sum + r.sale.total, 0);
  const expected = expectedCash(order.receipts, shift);
  // With history kept, a closed shift lives only there: the top card is for an
  // open shift, or for opening the next one.
  const parked = keeps && !shift.open;
  return (
    <div className="shift">
      {parked ? (
        <div className="shift-card">
          <h2>No shift open</h2>
          <button type="button" className="primary complete" onClick={order.openShift}>
            Open Shift
          </button>
        </div>
      ) : (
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
      )}
      {keeps &&
        order.history.map((h) => (
          <article key={h.id} className="shift-past" aria-label={`Shift #${h.id}`}>
            <h3>Shift #{h.id}</h3>
            <small>
              {new Date(h.openedAt).toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" })} –{" "}
              {new Date(h.closedAt).toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" })}
            </small>
            <p>
              <span>Expected {peso(h.expected)}</span>
              <span>Counted {peso(h.counted)}</span>
              <b>{difference(h.counted, h.expected)}</b>
            </p>
          </article>
        ))}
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
