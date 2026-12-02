"use client";

import { peso } from "./money";
import { useOrder } from "./order";

// v31 · an e-wallet: show the customer the amount and the QR, and confirm once
// the money arrives. The exact amount is paid, so there is no change.
export function Wallet({ name, due }: { name: string; due: number }) {
  const order = useOrder();
  return (
    <div className="wallet">
      <p className="wallet-amount" data-testid="wallet-amount">
        {peso(due)}
      </p>
      <div className="qr" aria-hidden />
      <span className="qr-label">{name} QR</span>
      <p className="wallet-hint">Show this QR to the customer. Confirm once payment is received.</p>
      <button
        type="button"
        className="primary complete"
        onClick={() => order?.complete({ total: due, tendered: due, change: 0, method: name })}
      >
        Confirm {name} Payment
      </button>
    </div>
  );
}
