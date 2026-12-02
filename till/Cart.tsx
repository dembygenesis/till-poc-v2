import { SESSION } from "@/data/session";
import { peso } from "./money";

// v16 · the cart panel, styled against the mockup's sample order. The lines are
// fixed: v17 replaces them with what the cashier taps.
const SAMPLE = [
  { name: "Matcha Latte (Large)", note: "Oat Milk (+25)", qty: 1, price: 235 },
  { name: "Croissant", note: "Whipped Cream (+20)", qty: 1, price: 190 },
];

export function Cart() {
  return (
    <div className="cart">
      <h2>Order #{SESSION.order}</h2>
      <ul className="cart-lines">
        {SAMPLE.map((l) => (
          <li key={l.name} className="cart-line">
            <span>
              <span className="line-name">{l.name}</span>
              <small className="line-note">{l.note}</small>
            </span>
            <span className="line-qty">{l.qty}</span>
            <span className="line-price">{peso(l.price)}</span>
          </li>
        ))}
      </ul>
      <div className="cart-total">
        <span>Total</span>
        <span>{peso(425)}</span>
      </div>
      <div className="cart-actions">
        <button type="button">Save Ticket</button>
        <button type="button" className="primary">
          Checkout
        </button>
      </div>
    </div>
  );
}
