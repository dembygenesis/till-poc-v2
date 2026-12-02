"use client";

import { useFeature } from "@/lab/features";
import { peso } from "./money";
import { lineName, total, useOrder } from "./order";

// v35 · the parked orders, one card each: what is on it and what it comes to.
// v36 · Reopen puts a ticket back in the cart; it waits while the cart is busy.
export function TicketList({ onReopened }: { onReopened?: () => void }) {
  const order = useOrder();
  const reopens = useFeature("reopen");
  const tickets = order?.tickets ?? [];
  const busy = (order?.lines.length ?? 0) > 0;
  if (tickets.length === 0) return <p className="tab-empty">No saved tickets. Save Ticket parks an order here.</p>;
  return (
    <div className="ticket-list">
      {tickets.map((t) => (
        <article key={t.id} className="ticket" aria-label={`Ticket #${t.id}`}>
          <header>
            <h2>Ticket #{t.id}</h2>
            <span className="ticket-total">{peso(total(t.lines))}</span>
          </header>
          <ul>
            {t.lines.map((l) => (
              <li key={l.key}>
                {l.qty} × {lineName(l.item)}
              </li>
            ))}
          </ul>
          {reopens && order && (
            <button
              type="button"
              className="ticket-reopen"
              aria-label={`Reopen Ticket #${t.id}`}
              disabled={busy}
              title={busy ? "Save or finish the current order first" : undefined}
              onClick={() => {
                order.reopen(t.id);
                onReopened?.();
              }}
            >
              Reopen
            </button>
          )}
        </article>
      ))}
    </div>
  );
}
