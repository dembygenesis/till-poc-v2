"use client";

import { useEffect, useState } from "react";
import { useFeature } from "@/lab/features";
import { peso } from "./money";
import { txnLabel, useOrder, type Receipt } from "./order";
import { PrinterSetup } from "./PrinterSetup";

// v38 · one receipt in full: what was sold at what price, and how it was paid.
// Every number is the one recorded at the sale.
export function ReceiptDetail({ receipt, onClose }: { receipt: Receipt; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const { sale } = receipt;
  const prints = useFeature("printer");
  const order = useOrder();
  const [setup, setSetup] = useState(false);
  const [sent, setSent] = useState("");
  // Print sends to the device's printer, or asks for one the first time.
  const print = () => (order?.printer ? setSent(`Sent to ${order.printer.name}`) : setSetup(true));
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
        {sent && (
          <p role="status" className="print-status">
            {sent}
          </p>
        )}
        <footer className="modal-actions">
          <button type="button" onClick={onClose}>
            Close
          </button>
          {prints && (
            <button type="button" className="primary" onClick={print}>
              Print
            </button>
          )}
        </footer>
        {setup && order && (
          <PrinterSetup
            onSave={(p) => {
              order.setPrinter(p);
              setSetup(false);
            }}
            onCancel={() => setSetup(false)}
          />
        )}
      </div>
    </div>
  );
}
