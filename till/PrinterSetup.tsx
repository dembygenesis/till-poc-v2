"use client";

import { useState } from "react";
import type { Printer } from "./order";

// v39 · the printer, asked for once: a name, the paper width, and how it is
// connected. A network printer also needs its address.
export function PrinterSetup({ onSave, onCancel }: { onSave: (p: Printer) => void; onCancel: () => void }) {
  const [p, setP] = useState<Printer>({ name: "", paper: "80mm", connection: "USB", ip: "" });
  const ready = p.name.trim() !== "" && (p.connection === "USB" || p.ip.trim() !== "");
  return (
    <div className="modal-backdrop">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="printer-title">
        <h2 id="printer-title">Printer setup</h2>
        <label className="pay-amount">
          Name
          <input aria-label="Printer name" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} />
        </label>
        <fieldset role="radiogroup" aria-label="Paper width" className="mod-group">
          <legend>Paper</legend>
          {(["58mm", "80mm"] as const).map((w) => (
            <label key={w} className="mod-option">
              <input type="radio" name="paper" checked={p.paper === w} onChange={() => setP({ ...p, paper: w })} />
              {w}
            </label>
          ))}
        </fieldset>
        <fieldset role="radiogroup" aria-label="Connection" className="mod-group">
          <legend>Connection</legend>
          {(["USB", "Network"] as const).map((c) => (
            <label key={c} className="mod-option">
              <input type="radio" name="connection" checked={p.connection === c} onChange={() => setP({ ...p, connection: c })} />
              {c}
            </label>
          ))}
        </fieldset>
        {p.connection === "Network" && (
          <label className="pay-amount">
            IP
            <input aria-label="IP address" placeholder="192.168.1.50" value={p.ip} onChange={(e) => setP({ ...p, ip: e.target.value })} />
          </label>
        )}
        <footer className="modal-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="primary" disabled={!ready} onClick={() => onSave(p)}>
            Save
          </button>
        </footer>
      </div>
    </div>
  );
}
