// The tabs the till has. Only Orders works yet; the counts are fixed for now.
const TABS = [
  { name: "Orders", count: 0 },
  { name: "Tickets", count: 2 },
  { name: "Shifts", count: 0 },
  { name: "Receipts", count: 2 },
];

// v13 · the till's sections, Orders open.
export function TabBar() {
  return (
    <div className="tab-bar" role="tablist" aria-label="Sections">
      {TABS.map((t) => (
        <button key={t.name} type="button" role="tab" aria-selected={t.name === "Orders"} className="tab">
          {t.name}
          {t.count > 0 && <span className="tab-badge">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}
