"use client";

import { MENU } from "@/data/menu";
import { useFeature } from "@/lab/features";
import { MenuCard } from "./MenuCard";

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

export function Menu() {
  const card = useFeature("card");
  const fromData = useFeature("cardData");
  if (fromData) return <MenuCard tile={{ item: MENU[1], sizes: 1 }} />;
  if (card) return <HardCodedCard />;
  return <>Menu</>;
}
