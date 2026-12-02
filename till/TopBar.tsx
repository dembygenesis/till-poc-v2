import { SESSION } from "@/data/session";

// v12 · who is at the till, which order is open, and the shift.
export function TopBar() {
  return (
    <header className="top-bar">
      <span>
        <b className="top-staff">{SESSION.staff}</b>
        <small className="top-order">
          {" "}
          · Order #{SESSION.order} · TXN-{String(SESSION.txn).padStart(5, "0")}
        </small>
      </span>
      <small className="top-shift">Shift: {SESSION.shiftOpen ? "Open" : "Closed"}</small>
    </header>
  );
}
