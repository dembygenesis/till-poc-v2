"use client";

import { peso } from "./money";
import { useOrder } from "./order";

// v28 · the sale is done: the change to hand back is the biggest thing on
// screen, and New Order clears the till for the next customer.
export function Completed() {
  const order = useOrder();
  if (!order?.sale) return null;
  const { sale } = order;
  return (
    <div className="modal-backdrop">
      <div className="modal done" role="dialog" aria-modal="true" aria-labelledby="done-title">
        <h2 id="done-title">Order complete</h2>
        <p>
          <span>Total</span>
          <span>{peso(sale.total)}</span>
        </p>
        <p>
          <span>Tendered</span>
          <span>{peso(sale.tendered)}</span>
        </p>
        <p className="done-change">
          <span>Change</span>
          <span data-testid="sale-change">{peso(sale.change)}</span>
        </p>
        <button type="button" className="primary" autoFocus onClick={order.newOrder}>
          New Order
        </button>
      </div>
    </div>
  );
}
