import { CATEGORIES } from "@/data/menu";

// v15 · All plus one chip per category. v20 · given onPick, they choose.
export function CategoryChips({ active = "All", onPick }: { active?: string; onPick?: (c: string) => void }) {
  return (
    <div className="chips" role="group" aria-label="Categories">
      {["All", ...CATEGORIES].map((c) => (
        <button key={c} type="button" className="chip" aria-pressed={c === active} onClick={onPick && (() => onPick(c))}>
          {c}
        </button>
      ))}
    </div>
  );
}
