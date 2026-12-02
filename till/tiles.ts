import { GROUP_DEFAULT, type MenuItem } from "@/data/menu";
import type { Tile } from "./MenuCard";

// One tile per thing a cashier taps: every standalone item, and each group of
// sizes once, at its default size, in the order the menu lists them.
export function tiles(menu: MenuItem[]): Tile[] {
  const out: Tile[] = [];
  const seen = new Set<number>();
  for (const item of menu) {
    if (item.groupId === null) {
      out.push({ item, sizes: 1 });
      continue;
    }
    if (seen.has(item.groupId)) continue;
    seen.add(item.groupId);
    const group = menu.filter((m) => m.groupId === item.groupId);
    const shown = group.find((m) => m.id === GROUP_DEFAULT[item.groupId!]) ?? item;
    out.push({ item: shown, sizes: group.length });
  }
  return out;
}
