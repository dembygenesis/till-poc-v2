import { SESSION } from "@/data/session";
import { useFeature } from "@/lab/features";
import { useOrder } from "./order";

// v12 · who is at the till, which order is open, and the shift.
export function TopBar() {
  const live = useFeature("closeShift");
  const shift = useOrder()?.shift;
  const open = live && shift ? shift.open : SESSION.shiftOpen;
  return (
    <header className="top-bar">
      <span>
        <b className="top-staff">{SESSION.staff}</b>
        <small className="top-order">
          {" "}
          · Order #{SESSION.order} · TXN-{String(SESSION.txn).padStart(5, "0")}
        </small>
      </span>
      <small className="top-shift">Shift: {open ? "Open" : "Closed"}</small>
    </header>
  );
}
