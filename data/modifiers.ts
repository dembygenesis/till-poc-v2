import type { MenuItem } from "./menu";

// Modifier groups, as the cost-calc mockup has them. A group applies to some
// categories, or to everything; "single" picks one, "multi" picks any.
export type Option = { id: number; name: string; price: number; isDefault: boolean };

export type ModGroup = {
  id: number;
  name: string;
  kind: "single" | "multi";
  required: boolean;
  categories: string[] | "all";
  options: Option[];
};

export const MOD_GROUPS: ModGroup[] = [
  {
    id: 1,
    name: "Milk Choice",
    kind: "single",
    required: false,
    categories: ["Coffee", "Non-Coffee"],
    options: [
      { id: 1, name: "Whole Milk", price: 0, isDefault: true },
      { id: 2, name: "Oat Milk", price: 25, isDefault: false },
      { id: 3, name: "Almond Milk", price: 30, isDefault: false },
      { id: 4, name: "Soy Milk", price: 20, isDefault: false },
    ],
  },
  {
    id: 2,
    name: "Sugar Level",
    kind: "single",
    required: true,
    categories: ["Coffee", "Non-Coffee"],
    options: [
      { id: 5, name: "100%", price: 0, isDefault: true },
      { id: 6, name: "75%", price: 0, isDefault: false },
      { id: 7, name: "50%", price: 0, isDefault: false },
      { id: 8, name: "0%", price: 0, isDefault: false },
    ],
  },
  {
    id: 3,
    name: "Add-Ons",
    kind: "multi",
    required: false,
    categories: "all",
    options: [
      { id: 9, name: "Extra Shot", price: 30, isDefault: false },
      { id: 10, name: "Whipped Cream", price: 20, isDefault: false },
      { id: 11, name: "Vanilla Syrup", price: 15, isDefault: false },
      { id: 12, name: "Caramel Drizzle", price: 15, isDefault: false },
    ],
  },
];

export function groupsFor(item: MenuItem): ModGroup[] {
  return MOD_GROUPS.filter((g) => g.categories === "all" || g.categories.includes(item.category));
}
