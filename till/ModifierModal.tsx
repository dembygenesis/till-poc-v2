"use client";

import { useEffect, useRef, useState } from "react";
import { MENU, type MenuItem } from "@/data/menu";
import { groupsFor, type Option } from "@/data/modifiers";
import { useFeature } from "@/lab/features";
import { peso } from "./money";

type Props = {
  item: MenuItem;
  onAdd: (item: MenuItem, options: Option[]) => void;
  onClose: () => void;
};

// v22 · the choices for one item: its size, then each modifier group. Escape,
// Cancel or a click outside closes it without adding anything.
export function ModifierModal({ item, onAdd, onClose }: Props) {
  const sizes = item.groupId === null ? [] : MENU.filter((m) => m.groupId === item.groupId);
  const groups = groupsFor(item);
  const [sizeId, setSizeId] = useState(item.id);
  const [picked, setPicked] = useState<Record<number, number[]>>(() =>
    Object.fromEntries(groups.map((g) => [g.id, g.options.filter((o) => o.isDefault).map((o) => o.id)])),
  );
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.querySelector("input")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const required = useFeature("required");
  const chosen = sizes.find((s) => s.id === sizeId) ?? item;
  const options = groups.flatMap((g) => g.options.filter((o) => picked[g.id]?.includes(o.id)));
  const toggle = (groupId: number, optionId: number, single: boolean) =>
    setPicked((p) => {
      const now = p[groupId] ?? [];
      if (single) return { ...p, [groupId]: [optionId] };
      return { ...p, [groupId]: now.includes(optionId) ? now.filter((x) => x !== optionId) : [...now, optionId] };
    });
  // v23 · the item's price as chosen, computed from the choices, never stored.
  const itemTotal = chosen.price + options.reduce((sum, o) => sum + o.price, 0);
  const missing = required && groups.some((g) => g.required && !(picked[g.id]?.length > 0));

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        ref={box}
      >
        <header className="modal-head">
          <h2 id="modal-title">{item.name}</h2>
          <span className="modal-price">{peso(chosen.price)}</span>
        </header>

        {sizes.length > 1 && (
          <fieldset role="radiogroup" aria-label="Size" className="mod-group">
            <legend>Size</legend>
            {sizes.map((s) => (
              <label key={s.id} className="mod-option">
                <input type="radio" name="size" checked={s.id === sizeId} onChange={() => setSizeId(s.id)} />
                {s.variant} <small>{peso(s.price)}</small>
              </label>
            ))}
          </fieldset>
        )}

        {groups.map((g) => (
          <fieldset
            key={g.id}
            role={g.kind === "single" ? "radiogroup" : "group"}
            aria-label={g.name}
            className="mod-group"
          >
            <legend>
              {g.name} {required && g.required && <span className="mod-required">Required</span>}
            </legend>
            {g.options.map((o) => (
              <label key={o.id} className="mod-option">
                <input
                  type={g.kind === "single" ? "radio" : "checkbox"}
                  name={`group-${g.id}`}
                  checked={picked[g.id]?.includes(o.id) ?? false}
                  onChange={() => toggle(g.id, o.id, g.kind === "single")}
                />
                {o.name} {o.price > 0 && <small>+{o.price}</small>}
              </label>
            ))}
          </fieldset>
        ))}

        {required && (
          <p className="modal-total">
            Item total <span data-testid="item-total">{peso(itemTotal)}</span>
          </p>
        )}

        <footer className="modal-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="primary" disabled={missing} onClick={() => onAdd(chosen, options)}>
            Add to Order
          </button>
        </footer>
      </div>
    </div>
  );
}
