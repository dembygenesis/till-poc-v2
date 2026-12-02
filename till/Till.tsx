"use client";

import { useState } from "react";
import { Feature, useFeature, useFeatures } from "@/lab/features";
import { Menu } from "./Menu";
import { OrderProvider } from "./order";
import { OrderPanel } from "./OrderPanel";
import { PhoneOrderButton } from "./PhoneOrderButton";
import { ThemePanel, type Mode, type Palette } from "./ThemePanel";
import { TabBar } from "./TabBar";
import { ReceiptList } from "./ReceiptList";
import { ShiftPage } from "./ShiftPage";
import { TicketList } from "./TicketList";
import { TopBar } from "./TopBar";
import "./styles/layout.css";
import "./styles/base.css";
import "./styles/color.css";
import "./styles/font.css";
import "./styles/spacing.css";
import "./styles/depth.css";
import "./styles/card.css";
import "./styles/card-data.css";
import "./styles/grid.css";
import "./styles/states.css";
import "./styles/top-bar.css";
import "./styles/tabs.css";
import "./styles/search.css";
import "./styles/chips.css";
import "./styles/cart.css";
import "./styles/add-to-cart.css";
import "./styles/quantity.css";
import "./styles/order-details.css";
import "./styles/modifiers.css";
import "./styles/required.css";
import "./styles/payment.css";
import "./styles/cash.css";
import "./styles/change.css";
import "./styles/completed.css";
import "./styles/themes.css";
import "./styles/phone.css";
import "./styles/gcash.css";
import "./styles/split.css";
import "./styles/tickets.css";
import "./styles/reopen.css";
import "./styles/receipts.css";
import "./styles/receipt-detail.css";
import "./styles/printer.css";
import "./styles/shift.css";
import "./styles/close-shift.css";
import "./styles/pin.css";
import "./styles/shift-history.css";

// The till itself: what the learner builds, one version at a time. data-f holds
// the version's features, so CSS can be gated with [data-f~="name"].
export function Till() {
  const features = useFeatures();
  const layout = useFeature("layout");
  const cart = useFeature("cart");
  const themed = useFeature("themes");
  const [palette, setPalette] = useState<Palette>("sage");
  const [mode, setMode] = useState<Mode>("light");
  const phone = useFeature("phone");
  const [orderOpen, setOrderOpen] = useState(false);
  const switches = useFeature("ticketList");
  const [tab, setTab] = useState("Orders");
  const onOrders = !switches || tab === "Orders";
  const receipts = useFeature("receipts");
  const shifts = useFeature("shift");
  return (
    <main
      className="till"
      data-f={[...features].join(" ")}
      data-palette={themed ? palette : undefined}
      data-mode={themed ? mode : undefined}
    >
      {layout ? (
        <OrderProvider>
          <Feature name="topBar">
            <TopBar />
          </Feature>
          <Feature name="tabs">
            {switches ? <TabBar selected={tab} onSelect={setTab} /> : <TabBar />}
          </Feature>
          {onOrders ? (
            <>
              <section className="menu" aria-label="Menu">
                <Menu />
              </section>
              <aside className="order" aria-label="Order" data-open={phone ? orderOpen : undefined}>
                {cart ? <OrderPanel /> : "Order"}
              </aside>
            </>
          ) : (
            <section className="tab-page" aria-label={tab}>
              {tab === "Tickets" ? (
                <TicketList onReopened={() => setTab("Orders")} />
              ) : tab === "Receipts" && receipts ? (
                <ReceiptList />
              ) : tab === "Shifts" && shifts ? (
                <ShiftPage />
              ) : (
                <p className="tab-empty">Nothing here yet.</p>
              )}
            </section>
          )}
          {phone && <PhoneOrderButton open={orderOpen} onToggle={() => setOrderOpen((o) => !o)} />}
          {themed && <ThemePanel palette={palette} mode={mode} onPalette={setPalette} onMode={setMode} />}
        </OrderProvider>
      ) : (
        <Feature name="page">
          <h1>Till</h1>
        </Feature>
      )}
    </main>
  );
}
