"use client";

import { peso } from "./money";
import { lineName, total, useOrder } from "./order";

// v35 · the parked orders, one card each: what is on it and what it comes to.
export function TicketList() {
  const tickets = useOrder()?.tickets ?? [];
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
        </article>
      ))}
    </div>
  );
}
