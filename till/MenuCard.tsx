"use client";

import type { CSSProperties } from "react";
import type { MenuItem } from "@/data/menu";
import { useFeature } from "@/lab/features";
import { peso } from "./money";
import { useOrder } from "./order";

// A tile is what one card shows: an item, and how many sizes it stands for.
export type Tile = { item: MenuItem; sizes: number };

// At or below this many left, a card warns the cashier.
const LOW_STOCK = 3;

// v09 · the card from v08, with every value taken from the data.
// v11 · and its state: sold out (cannot be tapped), low stock, sizes.
// v22 · given onTap, a tap opens the choices instead of adding straight away.
export function MenuCard({ tile, onTap }: { tile: Tile; onTap?: (tile: Tile) => void }) {
  const { item, sizes } = tile;
  const states = useFeature("states");
  const adds = useFeature("addToCart");
  const order = useOrder();
  const soldOut = states && item.stock === 0;
  const low = states && item.stock !== null && item.stock > 0 && item.stock <= LOW_STOCK;
  const swatch = { "--swatch": item.swatch } as CSSProperties;
  return (
    <button
      type="button"
      className={soldOut ? "card card-sold-out" : "card"}
      disabled={soldOut}
      onClick={onTap ? () => onTap(tile) : adds && order ? () => order.dispatch({ type: "add", item }) : undefined}
    >
      <span className={item.image ? "card-thumb card-thumb-image" : "card-thumb"} style={swatch} aria-hidden>
        {!item.image && item.name[0]}
      </span>
      <span className="card-name">{item.name}</span>
      {states && sizes > 1 && <small className="card-note">{sizes} sizes</small>}
      <span className="card-price">{peso(item.price)}</span>
      {soldOut && <small className="card-sold">Sold out</small>}
      {low && <small className="card-low">Low stock: {item.stock} left</small>}
    </button>
  );
}
