"use client";

import { useState } from "react";
import { useFeature } from "@/lab/features";
import { lineName, linePrice, total, useOrder } from "./order";
import { peso } from "./money";
import { SplitPay } from "./SplitPay";
import { Wallet } from "./Wallet";

// v25 · paying for the order: it replaces the cart in the same panel, and Back
// to cart returns to it untouched.
export function Payment() {
  const order = useOrder();
  const cash = useFeature("cash");
  const settles = useFeature("change");
  const [tendered, setTendered] = useState("");
  const [method, setMethod] = useState("Cash");
  const methods = useMethods();
  if (!order) return null;
  const due = total(order.lines);
  return (
    <div className="payment">
      <header className="payment-head">
        <h2>Payment</h2>
        <button type="button" className="link" onClick={() => order.setStage("cart")}>
          Back to cart
        </button>
      </header>
      <div className="pay-summary">
        {order.lines.map((l) => (
          <p key={l.key}>
            <span>
              {lineName(l.item)} × {l.qty}
            </span>
            <span>{peso(linePrice(l))}</span>
          </p>
        ))}
      </div>
      <p className="pay-total">
        <span>Total</span>
        <span data-testid="pay-total">{peso(due)}</span>
      </p>
      {cash && (
        <div className="pay-methods" role="group" aria-label="Payment method">
          {methods.map((m) => (
            <button key={m} type="button" aria-pressed={m === method} onClick={() => setMethod(m)}>
              {m}
            </button>
          ))}
        </div>
      )}
      {cash && method === "Cash" && (
        <>
          <label className="pay-amount">
            Amount
            <input
              type="number"
              inputMode="numeric"
              min={0}
              aria-label="Amount tendered"
              value={tendered}
              onChange={(e) => setTendered(e.target.value)}
            />
          </label>
          <div className="pay-quick">
            {quickAmounts(due).map((a) => (
              <button key={a} type="button" onClick={() => setTendered(String(a))}>
                {peso(a)}
              </button>
            ))}
          </div>
        </>
      )}
      {settles && method === "Cash" && <Settle due={due} tendered={Number(tendered) || 0} />}
      {method === "Split" && <SplitPay due={due} methods={methods.filter((m) => m !== "Split")} />}
      {method !== "Cash" && method !== "Split" && <Wallet name={method} due={due} />}
    </div>
  );
}

// The notes a customer is likely to hand over: the exact amount, then the next
// round 50 and 100 above it, each once.
export function quickAmounts(due: number): number[] {
  const up = (step: number) => Math.ceil(due / step) * step;
  return [...new Set([due, up(50), up(100)])];
}

// v27 · what is left between the money and the total, computed from both.
// Short is shown in red, and Complete waits until there is enough.
function Settle({ due, tendered }: { due: number; tendered: number }) {
  const finishes = useFeature("completed");
  const order = useOrder();
  const diff = tendered - due;
  const short = diff < 0;
  return (
    <div className="settle">
      <p>
        <span>Tendered</span>
        <span>{peso(tendered)}</span>
      </p>
      <p className={short ? "settle-change short" : "settle-change"}>
        <span>Change</span>
        <span data-testid="change">{short ? `${peso(-diff)} short` : peso(diff)}</span>
      </p>
      <button
        type="button"
        className="primary complete"
        disabled={short}
        onClick={finishes && order ? () => order.complete({ total: due, tendered, change: diff, method: "Cash" }) : undefined}
      >
        Complete Order · {peso(due)}
      </button>
    </div>
  );
}

// The methods this version takes, in the mockup's order. Each one a later
// version adds is one entry here and, for a wallet, no new component.
function useMethods(): string[] {
  const gcash = useFeature("gcash");
  const more = useFeature("mayaBank");
  const split = useFeature("split");
  return ["Cash", ...(gcash ? ["GCash"] : []), ...(more ? ["Maya", "Bank"] : []), ...(split ? ["Split"] : [])];
}
