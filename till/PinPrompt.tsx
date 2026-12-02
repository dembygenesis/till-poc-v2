"use client";

import { useState } from "react";
import { ADMIN_PIN } from "@/data/session";

// v42 · closing a shift is an admin's job: ask for the PIN first. A wrong PIN
// says so and goes no further.
export function PinPrompt({ onPass, onCancel }: { onPass: () => void; onCancel: () => void }) {
  const [pin, setPin] = useState("");
  const [wrong, setWrong] = useState(false);
  const check = () => (pin === ADMIN_PIN ? onPass() : (setWrong(true), setPin("")));
  return (
    <div className="modal-backdrop">
      <div className="modal pin" role="dialog" aria-modal="true" aria-labelledby="pin-title">
        <h2 id="pin-title">Admin PIN</h2>
        <label className="pay-amount">
          PIN
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && check()}
            autoFocus
          />
        </label>
        {wrong && (
          <p role="alert" className="pin-wrong">
            Wrong PIN
          </p>
        )}
        <footer className="modal-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="primary" onClick={check}>
            Continue
          </button>
        </footer>
      </div>
    </div>
  );
}
