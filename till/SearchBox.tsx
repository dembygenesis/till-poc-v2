// v14 · the search box, styled. v20 · given a value and onChange, it filters.
export function SearchBox({ value, onChange }: { value?: string; onChange?: (q: string) => void }) {
  return (
    <div className="search">
      <input
        type="search"
        placeholder="Search menu items…"
        aria-label="Search menu items"
        value={value}
        onChange={onChange && ((e) => onChange(e.target.value))}
      />
    </div>
  );
}
