// The menu, as the cost-calc mockup has it: sizes of one drink share a groupId,
// and a group shows as one card, priced at its default size.
export type MenuItem = {
  id: number;
  name: string;
  category: string;
  price: number;
  swatch: string;
  image: boolean;
  groupId: number | null;
  variant: string;
  stock: number | null;
};

export const MENU: MenuItem[] = [
  { id: 1, name: "Matcha Latte", category: "Coffee", price: 150, swatch: "#7aab6d", image: false, groupId: 1, variant: "Small", stock: null },
  { id: 2, name: "Matcha Latte", category: "Coffee", price: 180, swatch: "#7aab6d", image: true, groupId: 1, variant: "Regular", stock: null },
  { id: 3, name: "Matcha Latte", category: "Coffee", price: 210, swatch: "#7aab6d", image: false, groupId: 1, variant: "Large", stock: null },
  { id: 4, name: "Americano", category: "Coffee", price: 120, swatch: "#6b4f3a", image: true, groupId: 2, variant: "Regular", stock: null },
  { id: 5, name: "Americano", category: "Coffee", price: 150, swatch: "#6b4f3a", image: false, groupId: 2, variant: "Large", stock: null },
  { id: 6, name: "Croissant", category: "Pastries", price: 170, swatch: "#c9a44a", image: false, groupId: null, variant: "", stock: null },
  { id: 7, name: "Flat White", category: "Coffee", price: 150, swatch: "#9e7b5a", image: true, groupId: null, variant: "", stock: null },
  { id: 8, name: "Banana Bread", category: "Pastries", price: 140, swatch: "#b89542", image: false, groupId: null, variant: "", stock: 3 },
  { id: 9, name: "Iced Mocha", category: "Coffee", price: 165, swatch: "#5c3d2e", image: true, groupId: null, variant: "", stock: null },
  { id: 10, name: "Chicken Pesto", category: "Meals", price: 250, swatch: "#6a8e4a", image: true, groupId: null, variant: "", stock: null },
  { id: 11, name: "Blueberry Muffin", category: "Pastries", price: 130, swatch: "#6b5b8a", image: false, groupId: null, variant: "", stock: 0 },
  { id: 12, name: "Caramel Macchiato", category: "Coffee", price: 175, swatch: "#a87c4f", image: false, groupId: null, variant: "", stock: null },
  { id: 13, name: "Tuna Melt", category: "Meals", price: 220, swatch: "#5a8a8a", image: true, groupId: null, variant: "", stock: null },
  { id: 14, name: "Earl Grey Tea", category: "Non-Coffee", price: 130, swatch: "#7ca6a0", image: false, groupId: null, variant: "", stock: null },
  { id: 15, name: "Extra Shot", category: "Add-Ons", price: 30, swatch: "#b07c5e", image: false, groupId: null, variant: "", stock: null },
  { id: 16, name: "Lemon Soda", category: "Non-Coffee", price: 95, swatch: "#c4a840", image: true, groupId: null, variant: "", stock: null },
];

// The size each group's card shows and opens with.
export const GROUP_DEFAULT: Record<number, number> = { 1: 2, 2: 4 };

// The order the category chips show in, after All.
export const CATEGORIES = ["Coffee", "Non-Coffee", "Pastries", "Meals", "Add-Ons"];
