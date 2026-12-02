import { useFeature } from "@/lab/features";
import { useOrder } from "./order";

// The tabs the till has. Only Orders works yet; the counts are fixed for now.
const TABS = [
  { name: "Orders", count: 0 },
  { name: "Tickets", count: 2 },
  { name: "Shifts", count: 0 },
  { name: "Receipts", count: 2 },
];

// v13 · the till's sections, Orders open.
// v35 · given onSelect, the tabs switch sections.
export function TabBar({ selected = "Orders", onSelect }: { selected?: string; onSelect?: (tab: string) => void }) {
  const live = useFeature("tickets");
  const tickets = useOrder()?.tickets.length ?? 0;
  const count = (t: { name: string; count: number }) => (live && t.name === "Tickets" ? tickets : t.count);
  return (
    <div className="tab-bar" role="tablist" aria-label="Sections">
      {TABS.map((t) => (
        <button
          key={t.name}
          type="button"
          role="tab"
          aria-selected={t.name === selected}
          className="tab"
          onClick={onSelect && (() => onSelect(t.name))}
        >
          {t.name}
          {count(t) > 0 && <span className="tab-badge">{count(t)}</span>}
        </button>
      ))}
    </div>
  );
}
