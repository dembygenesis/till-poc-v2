import { CATEGORIES } from "@/data/menu";

// v15 · All plus one chip per category, All pressed. v20 makes them filter.
export function CategoryChips() {
  return (
    <div className="chips" role="group" aria-label="Categories">
      {["All", ...CATEGORIES].map((c) => (
        <button key={c} type="button" className="chip" aria-pressed={c === "All"}>
          {c}
        </button>
      ))}
    </div>
  );
}
