"use client";

import { useFeature } from "@/lab/features";
import { Cart } from "./Cart";
import { Completed } from "./Completed";
import { useOrder } from "./order";
import { Payment } from "./Payment";

// The right-hand panel shows the cart, or, once Checkout is pressed, payment.
export function OrderPanel() {
  const pays = useFeature("payment");
  const finishes = useFeature("completed");
  const stage = useOrder()?.stage;
  return (
    <>
      {pays && stage === "payment" ? <Payment /> : <Cart />}
      {finishes && <Completed />}
    </>
  );
}
