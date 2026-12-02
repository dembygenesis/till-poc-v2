"use client";

import { useState } from "react";
import { peso } from "./money";
import { difference } from "./order";

type Props = { expected: number; onClose: (counted: number) => void; onCancel: () => void };

// v41 · closing the drawer: count the cash, and see it against what the shift
// says should be there. The difference is computed; nobody types it.
export function CloseShift({ expected, onClose, onCancel }: Props) {
  const [counted, setCounted] = useState("");
  const n = Number(counted) || 0;
  return (
    <div className="modal-backdrop">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="close-title">
        <h2 id="close-title">Close shift</h2>
        <p className="close-row">
          <span>Expected cash</span>
          <span>{peso(expected)}</span>
        </p>
        <label className="pay-amount">
          Counted
          <input type="number" min={0} aria-label="Counted cash" value={counted} onChange={(e) => setCounted(e.target.value)} />
        </label>
        <p className="close-row close-diff">
          <span>Difference</span>
          <span data-testid="cash-difference">{counted === "" ? "—" : difference(n, expected)}</span>
        </p>
        <footer className="modal-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="primary" disabled={counted === ""} onClick={() => onClose(n)}>
            Close Shift
          </button>
        </footer>
      </div>
    </div>
  );
}
