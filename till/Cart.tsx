import { SESSION } from "@/data/session";
import { Feature, useFeature } from "@/lab/features";
import { peso } from "./money";
import { lineName, lineNote, linePrice, total, useOrder } from "./order";

// v16 · the cart panel, styled against the mockup's sample order. The lines are
// fixed: v17 replaces them with what the cashier taps.
const SAMPLE = [
  { name: "Matcha Latte (Large)", note: "Oat Milk (+25)", qty: 1, price: 235 },
  { name: "Croissant", note: "Whipped Cream (+20)", qty: 1, price: 190 },
];

export function Cart() {
  const live = useFeature("addToCart");
  const pays = useFeature("payment");
  const parks = useFeature("tickets");
  const order = useOrder();
  const computed = useFeature("total");
  const lines = order?.lines ?? [];
  return (
    <div className="cart">
      <h2>Order #{SESSION.order}</h2>
      <Feature name="orderDetails">
        <OrderDetails />
      </Feature>
      {live ? <LiveLines /> : <SampleLines />}
      <div className="cart-total">
        <span>Total</span>
        <span data-testid="total">{computed ? peso(total(lines)) : live ? "—" : peso(425)}</span>
      </div>
      <div className="cart-actions">
        <button type="button" onClick={parks && order ? order.saveTicket : undefined}>
          Save Ticket
        </button>
        <button
          type="button"
          className="primary"
          disabled={pays && lines.length === 0}
          onClick={pays && order ? () => order.setStage("payment") : undefined}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

function SampleLines() {
  return (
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
  );
}

// v17 · the lines the cashier tapped. Empty until the first tap.
function LiveLines() {
  const order = useOrder();
  const stepper = useFeature("quantity");
  const lines = order?.lines ?? [];
  if (lines.length === 0) return <p className="cart-empty">Tap an item to start the order.</p>;
  return (
    <ul className="cart-lines">
      {lines.map((l) => (
        <li key={l.key} className="cart-line">
          <span>
            <span className="line-name">{lineName(l.item)}</span>
            {lineNote(l) && <small className="line-note">{lineNote(l)}</small>}
          </span>
          {stepper && order ? (
            <span className="line-qty stepper">
              <button type="button" aria-label={`Less ${lineName(l.item)}`} onClick={() => order.dispatch({ type: "less", key: l.key })}>
                −
              </button>
              {l.qty}
              <button type="button" aria-label={`More ${lineName(l.item)}`} onClick={() => order.dispatch({ type: "more", key: l.key })}>
                +
              </button>
            </span>
          ) : (
            <span className="line-qty">{l.qty}</span>
          )}
          <span className="line-price">{peso(linePrice(l))}</span>
        </li>
      ))}
    </ul>
  );
}

// v21 · how the order is served and for whom. The email earns rewards.
function OrderDetails() {
  return (
    <div className="order-details">
      <select aria-label="Order type" defaultValue="Dine-in">
        <option>Dine-in</option>
        <option>Takeout</option>
      </select>
      <input aria-label="Table" placeholder="Table #" />
      <input aria-label="Customer name" placeholder="Customer name" />
      <input aria-label="Email (rewards)" placeholder="Email (rewards)" type="text" className="wide" />
    </div>
  );
}
