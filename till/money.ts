// Prices are whole pesos in the data; this is the one place they become text.
export function peso(amount: number): string {
  return `₱${amount.toLocaleString("en-PH")}`;
}
