"use client";

import { useState } from "react";

import { MENU } from "@/data/menu";
import { Feature, useFeature } from "@/lab/features";
import { MenuCard, type Tile } from "./MenuCard";
import { ModifierModal } from "./ModifierModal";
import { useOrder } from "./order";
import { CategoryChips } from "./CategoryChips";
import { SearchBox } from "./SearchBox";
import { tiles } from "./tiles";

// v08 · one card, every value written into it. The next version takes the
// values from data; this one stays so v08 still renders as it was.
function HardCodedCard() {
  return (
    <button type="button" className="card">
      <span className="card-thumb card-thumb-matcha" aria-hidden />
      <span className="card-name">Matcha Latte</span>
      <span className="card-price">₱180</span>
    </button>
  );
}

// v20 · the menu owns what is being looked for, and only the menu: the search
// box and the chips report changes, the grid shows the result.
export function Menu() {
  const find = useFeature("find");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const filter = find ? { query, category } : undefined;
  return (
    <>
      <Feature name="search">
        {find ? <SearchBox value={query} onChange={setQuery} /> : <SearchBox />}
      </Feature>
      <Feature name="chips">
        {find ? <CategoryChips active={category} onPick={setCategory} /> : <CategoryChips />}
      </Feature>
      <MenuItems filter={filter} />
    </>
  );
}

type Filter = { query: string; category: string };

function matches(t: Tile, f: Filter): boolean {
  const inCategory = f.category === "All" || t.item.category === f.category;
  return inCategory && t.item.name.toLowerCase().includes(f.query.trim().toLowerCase());
}

function MenuItems({ filter }: { filter?: Filter }) {
  const choices = useFeature("modifiers");
  const keepsChoices = useFeature("lineMods");
  const order = useOrder();
  const [picking, setPicking] = useState<Tile | null>(null);
  const card = useFeature("card");
  const fromData = useFeature("cardData");
  const grid = useFeature("grid");
  if (grid)
    return (
      <div className="menu-grid">
        {tiles(MENU)
          .filter((t) => !filter || matches(t, filter))
          .map((t) => (
            <MenuCard key={t.item.id} tile={t} onTap={choices ? setPicking : undefined} />
          ))}
        {picking && order && (
          <ModifierModal
            item={picking.item}
            onClose={() => setPicking(null)}
            onAdd={(item, options) => {
              order.dispatch({ type: "add", item, options: keepsChoices ? options : [] });
              setPicking(null);
            }}
          />
        )}
      </div>
    );
  if (fromData) return <MenuCard tile={{ item: MENU[1], sizes: 1 }} />;
  if (card) return <HardCodedCard />;
  return <>Menu</>;
}
