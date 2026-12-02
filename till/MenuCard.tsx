"use client";

import type { CSSProperties } from "react";
import type { MenuItem } from "@/data/menu";
import { peso } from "./money";

// A tile is what one card shows: an item, and how many sizes it stands for.
export type Tile = { item: MenuItem; sizes: number };

// v09 · the card from v08, with every value taken from the data.
export function MenuCard({ tile }: { tile: Tile }) {
  const { item } = tile;
  const swatch = { "--swatch": item.swatch } as CSSProperties;
  return (
    <button type="button" className="card">
      <span className={item.image ? "card-thumb card-thumb-image" : "card-thumb"} style={swatch} aria-hidden>
        {!item.image && item.name[0]}
      </span>
      <span className="card-name">{item.name}</span>
      <span className="card-price">{peso(item.price)}</span>
    </button>
  );
}
