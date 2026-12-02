"use client";

import { useEffect } from "react";
import { peso } from "./money";
import { txnLabel, type Receipt } from "./order";

// v38 · one receipt in full: what was sold at what price, and how it was paid.
// Every number is the one recorded at the sale.
export function ReceiptDetail({ receipt, onClose }: { receipt: Receipt; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const { sale } = receipt;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal receipt-detail" role="dialog" aria-modal="true" aria-labelledby="receipt-title" onClick={(e) => e.stopPropagation()}>
        <h2 id="receipt-title">Receipt {txnLabel(receipt.txn)}</h2>
        <ul className="receipt-lines">
          {receipt.lines.map((l) => (
            <li key={l.key}>
              <span>
                {l.qty} × {l.name}
                {l.note && <small> · {l.note}</small>}
              </span>
              <span>{peso(l.price)}</span>
            </li>
          ))}
        </ul>
        <p>
          <span>Total</span>
          <span data-testid="receipt-total">{peso(sale.total)}</span>
        </p>
        <p>
          <span>{sale.method ?? "Cash"}</span>
          <span data-testid="receipt-tendered">{peso(sale.tendered)}</span>
        </p>
        <p>
          <span>Change</span>
          <span data-testid="receipt-change">{peso(sale.change)}</span>
        </p>
        <footer className="modal-actions">
          <button type="button" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
