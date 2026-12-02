// Every version of the till, oldest first. A version extends the one before it
// and adds features; it never edits an older version, so every step stays one
// click away in the panel.
//
// To add a version: add its features to FEATURES, add an entry at the end of
// VERSIONS, and gate the new markup or CSS on those features.

export const FEATURES = {
  page: "A page that says Till.",
  layout: "Two boxes: the menu, and the order beside it.",
  base: "Browser defaults reset; plain background and padding.",
  color: "The palette as variables: background, three text tones, one accent.",
  font: "One font, three sizes: title, body, small.",
  spacing: "One spacing scale: 4, 8, 12, 16, 24.",
  depth: "Rounded corners and the soft raised shadow.",
  card: "One menu card, every value written into it.",
  cardData: "The same card, every value from one data object.",
  grid: "Every menu item as a card, in a grid.",
  states: "Cards show sold out, low stock and sizes.",
  topBar: "The top bar: staff, order number, shift.",
  tabs: "Tabs: Orders, Tickets, Shifts, Receipts.",
  search: "A search box above the menu.",
  chips: "Category chips: All, Coffee, Non-Coffee, Pastries, Meals, Add-Ons.",
  cart: "The cart panel: lines, total, Save Ticket and Checkout.",
  addToCart: "Tapping a card adds it to the order.",
  quantity: "\u2212 and + on each line; zero removes it.",
  total: "The total, computed from the lines.",
  find: "Search and chips filter the menu.",
  orderDetails: "Order type, table, customer and rewards email.",
  modifiers: "Tapping an item opens its choices: size, milk, add-ons.",
  required: "A required choice, and the item's live total.",
  lineMods: "The choices go on the order line and into its price.",
  payment: "Checkout swaps the cart for the payment panel.",
  cash: "Cash: an amount tendered, or a quick amount.",
  change: "Change or short, and Complete waits for enough.",
  completed: "Complete shows the sale, New Order clears the till.",
  themes: "Four palettes and a dark mode.",
  phone: "The phone layout: one column, the order as a sheet.",
  gcash: "GCash: a QR to scan and a confirm.",
  mayaBank: "Maya and Bank: two more wallets, no new component.",
} as const;

export type FeatureName = keyof typeof FEATURES;

export type Version = {
  id: string;
  extends?: string;
  add: FeatureName[];
  title: string;
  what: string;
  why: string;
  check: string[];
};

export const VERSIONS: Version[] = [
  {
    id: "v01",
    add: ["page"],
    title: "Blank page",
    what: "A page that says Till, and nothing else.",
    why: "Prove the app runs before designing anything: every later change is then the only thing that changed.",
    check: ["npm run dev shows Till", "the panel lists v01"],
  },
  {
    id: "v02",
    extends: "v01",
    add: ["layout"],
    title: "Layout boxes",
    what: "Two boxes side by side: the menu takes the space, the order keeps a fixed width.",
    why: "Decide where things go before how they look. Outlines make the boxes visible while they are empty.",
    check: ["resize the window: the order box keeps its width", "the menu box takes the rest"],
  },
  {
    id: "v03",
    extends: "v02",
    add: ["base"],
    title: "Base styles",
    what: "Reset the browser's margins, size boxes by their border, give each box padding.",
    why: "A clean base means every later style is the only style: nothing from the browser leaks in.",
    check: ["no white gap around the page", "both boxes have the same padding"],
  },
  {
    id: "v04",
    extends: "v03",
    add: ["color"],
    title: "Color",
    what: "The mockup's palette as CSS variables, on the till's root. Background and text now use them.",
    why: "One place per color. Change --accent once and every button follows; a hex inside a component never would.",
    check: ["search the components for # or rgb: nothing found", "change --accent in color.css: everything accent changes"],
  },
  {
    id: "v05",
    extends: "v04",
    add: ["font"],
    title: "Font",
    what: "One font for the whole till and three sizes as variables: a title, the body, and small print.",
    why: "Three sizes force a choice for every piece of text, and that choice is the hierarchy. Ten sizes is no hierarchy.",
    check: ["every font-size in the till uses var(--fs-\u2026)", "the heading reads as the title at a glance"],
  },
  {
    id: "v06",
    extends: "v05",
    add: ["spacing"],
    title: "Spacing",
    what: "A spacing scale of five steps as variables. The boxes' padding now comes from it.",
    why: "Spacing from a scale lines things up without measuring. A 13px here and a 15px there is how a layout starts to look off.",
    check: ["no px number for margin, padding or gap outside the scale", "both boxes use var(--space-\u2026)"],
  },
  {
    id: "v07",
    extends: "v06",
    add: ["depth"],
    title: "Corners and shadow",
    what: "The mockup's soft look: one radius and one raised shadow as variables. The order panel sits on the page; the outlines go.",
    why: "Depth replaces outlines: the eye reads a raised surface as a separate thing without a line around it.",
    check: ["no dashed outlines left", "one --shadow-raised, reused, never a second copy of the shadow"],
  },
  {
    id: "v08",
    extends: "v07",
    add: ["card"],
    title: "One card",
    what: "A single menu card in the menu box: thumbnail, name, price. Every value is written straight into it.",
    why: "Get one card looking right before there are thirteen. A wrong shadow fixed once is fixed everywhere later.",
    check: ["it looks like the mockup's Matcha Latte card", "it is a button: tab reaches it"],
  },
  {
    id: "v09",
    extends: "v08",
    add: ["cardData"],
    title: "Card from data",
    what: "The menu's data moves into data/menu.ts, and MenuCard takes one item as a prop. The screen looks the same.",
    why: "A card that reads data can show any item. The v08 card can only ever be a Matcha Latte.",
    check: ["change Matcha Latte's price in data/menu.ts: the card follows", "MenuCard has no name or price written in it"],
  },
  {
    id: "v10",
    extends: "v09",
    add: ["grid"],
    title: "The grid",
    what: "tiles() turns the menu into one tile per thing to tap: sizes of a drink collapse into one card. A grid lays them out.",
    why: "The list decides what to show, the grid decides where. Changing the menu never means touching the layout.",
    check: ["13 cards, in the mockup's order", "narrow the window: columns drop, cards keep their width"],
  },
  {
    id: "v11",
    extends: "v10",
    add: ["states"],
    title: "Card states",
    what: "A sold-out card is greyed and cannot be tapped, a card with 3 or fewer left warns, a drink with sizes says how many.",
    why: "A design is done when it handles the unhappy cases. The till that sells a sold-out muffin is the one the caf\u00e9 stops trusting.",
    check: ["Blueberry Muffin: greyed, says Sold out, tapping it does nothing", "Banana Bread: Low stock: 3 left", "Matcha Latte: 3 sizes"],
  },
  {
    id: "v12",
    extends: "v11",
    add: ["topBar"],
    title: "Top bar",
    what: "A bar across the top: who is at the till, the open order, the shift. The grid gets a row for it.",
    why: "The cashier checks who and which order before every sale. It goes where the eye starts: top left.",
    check: ["the bar spans both columns", "the order number and shift read as quieter than the name"],
  },
  {
    id: "v13",
    extends: "v12",
    add: ["tabs"],
    title: "Tab bar",
    what: "Four tabs under the top bar. Orders is selected and pressed in; Tickets and Receipts carry a count.",
    why: "The till is four places. Showing all four now fixes where they go, even before three of them work.",
    check: ["Orders looks pressed, the others raised", "a screen reader hears a tab list, not four buttons"],
  },
  {
    id: "v14",
    extends: "v13",
    add: ["search"],
    title: "Search box",
    what: "A search box above the cards, pressed into the page. Typing does nothing yet.",
    why: "Look before behaviour: the box gets its place and its look now, and its job in v20, so each change is one thing.",
    check: ["it looks pressed in, the cards look raised", "tab reaches it before the first card"],
  },
  {
    id: "v15",
    extends: "v14",
    add: ["chips"],
    title: "Category chips",
    what: "A row of chips under the search box: All, then each category from the data. All is pressed.",
    why: "The chips come from CATEGORIES in the data, so a new category is one line there, not a new button here.",
    check: ["All looks pressed", "add a category to CATEGORIES: a chip appears"],
  },
  {
    id: "v16",
    extends: "v15",
    add: ["cart"],
    title: "Cart panel",
    what: "The order panel, styled against the mockup's sample order: two lines, the total, Save Ticket and Checkout. Nothing is live yet.",
    why: "Style it with fixed data first. When v17 makes it live, only the data changes, not the look.",
    check: ["Checkout is the only filled button", "the total sits at the bottom, whatever the number of lines"],
  },
  {
    id: "v17",
    extends: "v16",
    add: ["addToCart"],
    title: "Add to cart",
    what: "The order starts empty. Tapping a card adds a line; tapping it again adds to that line's quantity. The order lives in one place, the till, so the menu and the cart share it.",
    why: "Two components need the same data: lift it to their closest common parent and pass it down, instead of keeping two copies in step.",
    check: ["tap Croissant twice: one line, quantity 2", "tap the sold-out muffin: nothing happens", "the total still says \u2014 (v19 computes it)"],
  },
  {
    id: "v18",
    extends: "v17",
    add: ["quantity"],
    title: "Quantity",
    what: "Each line gets \u2212 and +. Taking a line to zero removes it.",
    why: "The rule lives in the reducer, not the button: zero removes the line however the quantity got there.",
    check: ["\u2212 on a line of 1 removes it", "each button's label names its line, for a screen reader"],
  },
  {
    id: "v19",
    extends: "v18",
    add: ["total"],
    title: "Total",
    what: "The total is the sum of each line's price times its quantity, computed every time the cart renders.",
    why: "Never store what you can compute. A total in its own state is a second copy of the lines, and one missed update makes them disagree.",
    check: ["add, change quantities, remove: the total is always right", "there is no useState for the total anywhere"],
  },
  {
    id: "v20",
    extends: "v19",
    add: ["find"],
    title: "Find",
    what: "The search box and the chips now filter the grid. The menu owns the query and the category; the box and the chips only report changes.",
    why: "One owner for what is being looked for. The filter is computed from it, so the grid can never show a stale result.",
    check: ["Pastries shows 3 cards", "type tea under All: only Earl Grey Tea", "clear the search: everything is back"],
  },
  {
    id: "v21",
    extends: "v20",
    add: ["orderDetails"],
    title: "Order details",
    what: "Under the order number: dine-in or takeout, the table, the customer's name, and an email for rewards.",
    why: "Fields get labels a screen reader can read, even where the design shows only a placeholder.",
    check: ["every field has a label, not only a placeholder", "the email field spans the panel's width"],
  },
  {
    id: "v22",
    extends: "v21",
    add: ["modifiers"],
    title: "Modifier modal",
    what: "Tapping a card opens its choices instead of adding straight away: the size, then each modifier group that applies. Add to Order adds the chosen size; Escape, Cancel or a click outside closes it.",
    why: "A dialog must close three ways and must not lose the page behind it. The choices do not reach the order yet: that is v24.",
    check: ["Escape closes it, nothing added", "focus starts inside the dialog", "pick Large: the line says Matcha Latte (Large)"],
  },
  {
    id: "v23",
    extends: "v22",
    add: ["required"],
    title: "Required choice",
    what: "Sugar Level is marked Required and starts on its default. The item total updates as choices change; Add stays disabled while a required group is empty.",
    why: "The item total is computed from the choices, like the order total in v19: never a number kept in sync by hand.",
    check: ["Oat Milk and Extra Shot: \u20b1180 becomes \u20b1235", "Sugar Level cannot be left empty"],
  },
  {
    id: "v24",
    extends: "v23",
    add: ["lineMods"],
    title: "Choices on the line",
    what: "Add to Order now keeps the choices: the line shows what is not the default (Oat Milk (+25)), its price includes them, and the same drink with other choices is its own line.",
    why: "A line is an item plus its options, so its key is both. Keyed by the item alone, an oat-milk latte would add quantity to a whole-milk one.",
    check: ["Matcha with Oat Milk, then a plain Matcha: two lines", "the oat line costs \u20b1205", "defaults (Whole Milk, 100%) are not listed"],
  },
  {
    id: "v25",
    extends: "v24",
    add: ["payment"],
    title: "Payment panel",
    what: "Checkout replaces the cart with payment in the same panel: the lines in short and the total. Back to cart returns to the cart exactly as it was. Checkout waits for a first line.",
    why: "Where the order is (being built or being paid) is one more piece of state in the order's owner. The cart is not thrown away, so going back loses nothing.",
    check: ["Checkout on an empty order does nothing", "Back to cart: every line still there"],
  },
  {
    id: "v26",
    extends: "v25",
    add: ["cash"],
    title: "Cash",
    what: "Cash is the payment method. The cashier types the amount handed over, or taps a quick amount: the exact total, then the next round 50 and 100.",
    why: "Quick amounts are computed from the total, so they are always the notes a customer would hand over for this order, never a fixed list.",
    check: ["a \u20b1170 order offers \u20b1170 and \u20b1200", "tapping a quick amount fills the field"],
  },
  {
    id: "v27",
    extends: "v26",
    add: ["change"],
    title: "Change or short",
    what: "Below the amount: what was tendered, and the change, or how much is still short in red. Complete Order stays disabled while the money is short.",
    why: "Change is computed from the total and the amount, never typed. A disabled button is the rule made visible: a short sale cannot complete.",
    check: ["\u20b1100 on a \u20b1170 order: \u20b170 short, Complete disabled", "\u20b1200: \u20b130 change, Complete enabled"],
  },
  {
    id: "v28",
    extends: "v27",
    add: ["completed"],
    title: "Order complete",
    what: "Complete Order shows the sale: total, tendered and, biggest, the change to hand back. New Order clears the lines and returns to the cart.",
    why: "After the sale, the cashier needs one number: the change. Everything else on the screen gets out of its way.",
    check: ["\u20b1200 for a \u20b1170 order: the dialog shows \u20b130", "New Order: an empty cart, Orders tab"],
  },
  {
    id: "v29",
    extends: "v28",
    add: ["themes"],
    title: "Themes",
    what: "A theme panel at the bottom: Sage, Lavender, Ocean, Stone, and a dark mode switch. Each theme is a block of variables; no component changes.",
    why: "This is what v04 paid for. Because every color is a variable, a whole theme is a few lines in one file.",
    check: ["switch palettes: buttons, prices and tabs all follow", "dark mode: every surface still reads, nothing stays white"],
  },
  {
    id: "v30",
    extends: "v29",
    add: ["phone"],
    title: "Phone",
    what: "Under 768px wide the till is one column, and the order is a sheet that slides up from a bar at the bottom: View order (n) and its total.",
    why: "Same components, a different arrangement: the layout is CSS, so the phone is a media query, not a second app.",
    check: ["narrow the window under 768px: one column, the bar at the bottom", "tap the bar: the order slides up; tap again: back to the menu"],
  },
  {
    id: "v31",
    extends: "v30",
    add: ["gcash"],
    title: "GCash",
    what: "A second payment method. GCash shows the amount, a QR to scan, and Confirm GCash Payment, which completes the sale for the exact amount.",
    why: "A method is one entry in a list plus a view. Cash keeps its amount and change; a wallet is always exact, so it has no change to show.",
    check: ["Cash still works as before", "GCash: \u20b10 change on the completed sale"],
  },
  {
    id: "v32",
    extends: "v31",
    add: ["mayaBank"],
    title: "Maya and Bank",
    what: "Maya and Bank join the methods. Both reuse the GCash view: the only change is two names in the list.",
    why: "Three wallets, one component. When the second one arrived, it went into a list and a prop, not into a copy of the first.",
    check: ["Maya and Bank show their own QR label and confirm", "the diff for this version is one line in useMethods"],
  },
];

export function latest(): string | undefined {
  return VERSIONS.at(-1)?.id;
}

// The features a version has: its own plus every version it extends.
export function featuresOf(id: string | undefined): Set<FeatureName> {
  const out = new Set<FeatureName>();
  let v = VERSIONS.find((x) => x.id === id);
  while (v) {
    v.add.forEach((f) => out.add(f));
    v = VERSIONS.find((x) => x.id === v!.extends);
  }
  return out;
}
