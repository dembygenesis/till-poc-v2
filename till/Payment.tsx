"use client";

import { lineName, linePrice, total, useOrder } from "./order";
import { peso } from "./money";

// v25 · paying for the order: it replaces the cart in the same panel, and Back
// to cart returns to it untouched.
export function Payment() {
  const order = useOrder();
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
    </div>
  );
}
