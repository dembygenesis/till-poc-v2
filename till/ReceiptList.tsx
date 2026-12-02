"use client";

import { useState } from "react";
import { useFeature } from "@/lab/features";
import { peso } from "./money";
import { txnLabel, useOrder, type Receipt } from "./order";
import { ReceiptDetail } from "./ReceiptDetail";

// v37 · every finished sale, newest first: its number, total and method.
export function ReceiptList() {
  const receipts = useOrder()?.receipts ?? [];
  const detailed = useFeature("receiptDetail");
  const [open, setOpen] = useState<Receipt | null>(null);
  if (receipts.length === 0) return <p className="tab-empty">No sales yet. Completed orders appear here.</p>;
  return (
    <div className="receipt-list">
      {receipts.map((r) => (
        <article key={r.txn} className="receipt" aria-label={txnLabel(r.txn)}>
          <span className="receipt-txn">{txnLabel(r.txn)}</span>
          <small>{new Date(r.at).toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" })}</small>
          <small>{r.sale.method ?? "Cash"}</small>
          <span className="receipt-total">{peso(r.sale.total)}</span>
          {detailed && (
            <button type="button" className="link" aria-label={`View ${txnLabel(r.txn)}`} onClick={() => setOpen(r)}>
              View
            </button>
          )}
        </article>
      ))}
      {open && <ReceiptDetail receipt={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
