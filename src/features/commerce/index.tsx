"use client";
import { useSyncExternalStore } from "react";
export type WeightVariant =
  "250g" | "500g" | "1kg" | "Wedding / Corporate Bulk";
export type CartItem = { name: string; weight: WeightVariant };
export const enabled = process.env.NEXT_PUBLIC_ENABLE_CART === "true";
const listeners = new Set<() => void>();
export const cartStore = {
  items: [] as CartItem[],
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
  add(item: CartItem) {
    if (enabled) {
      this.items.push(item);
      listeners.forEach((fn) => fn());
    }
  },
};
export function Add({ name, weight }: CartItem) {
  const count = useSyncExternalStore(
    cartStore.subscribe,
    () => cartStore.items.length,
    () => 0,
  );
  return enabled ? (
    <button className="btn" onClick={() => cartStore.add({ name, weight })}>
      Add to cart ({count})
    </button>
  ) : null;
}
