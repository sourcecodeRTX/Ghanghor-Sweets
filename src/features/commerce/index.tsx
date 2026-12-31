"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Check,
} from "lucide-react";
import { whatsapp } from "@/data/shop";
import { Modal, External } from "@/components/common";

export type WeightVariant =
  | "250g"
  | "500g"
  | "1kg"
  | "1 Plate"
  | "Wedding / Corporate Bulk";

export type CartItem = {
  id: string;
  name: string;
  weight: WeightVariant;
  qty: number;
};

/**
 * Online payment checkout stays gated by NEXT_PUBLIC_ENABLE_CART=false.
 * Even when payment checkout is off, the Enquiry Cart lets visitors collect
 * items and send a single WhatsApp order enquiry (no invented prices or fake
 * checkout confirmations).
 */
export const checkoutEnabled = process.env.NEXT_PUBLIC_ENABLE_CART === "true";

const STORAGE_KEY = "ghanghor_order_cart_v1";
const EMPTY_ITEMS: CartItem[] = [];
const listeners = new Set<() => void>();
let items: CartItem[] = [];
let hydrated = false;
let lastAddedKey = "";
let toastTimer: ReturnType<typeof setTimeout> | null = null;

function notify() {
  listeners.forEach((fn) => fn());
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      items = parsed.filter(
        (x): x is CartItem =>
          x &&
          typeof x.id === "string" &&
          typeof x.name === "string" &&
          typeof x.weight === "string" &&
          typeof x.qty === "number" &&
          x.qty > 0,
      );
    }
  } catch {
    items = [];
  }
}

function makeKey(name: string, weight: WeightVariant) {
  return name.trim().toLowerCase() + "::" + weight;
}

export const cartStore = {
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
  getSnapshot(): CartItem[] {
    hydrate();
    return items;
  },
  getServerSnapshot(): CartItem[] {
    return EMPTY_ITEMS;
  },
  getCount(): number {
    hydrate();
    return items.reduce((sum, item) => sum + item.qty, 0);
  },
  getLastAdded(): string {
    return lastAddedKey;
  },
  add(name: string, weight: WeightVariant = "500g") {
    hydrate();
    const id = makeKey(name, weight);
    const existing = items.find((x) => x.id === id);
    if (existing) {
      items = items.map((x) =>
        x.id === id ? { ...x, qty: Math.min(99, x.qty + 1) } : x,
      );
    } else {
      items = [...items, { id, name, weight, qty: 1 }];
    }
    lastAddedKey = id;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      lastAddedKey = "";
      notify();
    }, 1400);
    persist();
    notify();
  },
  updateQty(id: string, delta: number) {
    hydrate();
    items = items
      .map((x) => (x.id === id ? { ...x, qty: Math.min(99, x.qty + delta) } : x))
      .filter((x) => x.qty > 0);
    persist();
    notify();
  },
  remove(id: string) {
    hydrate();
    items = items.filter((x) => x.id !== id);
    persist();
    notify();
  },
  clear() {
    items = [];
    persist();
    notify();
  },
};

export function useCart() {
  const list = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );
  const count = list.reduce((sum, item) => sum + item.qty, 0);
  return { items: list, count };
}

export function Add({
  name,
  weight = "500g",
  compact = false,
  className = "",
  label = "Add to Cart",
}: {
  name: string;
  weight?: WeightVariant;
  compact?: boolean;
  className?: string;
  label?: string;
}) {
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const t = setTimeout(() => setJustAdded(false), 1200);
    return () => clearTimeout(t);
  }, [justAdded]);

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    cartStore.add(name, weight);
    setJustAdded(true);
  }

  return (
    <button
      type="button"
      className={
        (compact ? "cartChip" : "btn cartBtn") +
        (justAdded ? " added" : "") +
        (className ? " " + className : "")
      }
      onClick={handleClick}
      aria-label={"Add " + name + " (" + weight + ") to cart"}
    >
      {justAdded ? (
        <>
          <Check size={compact ? 15 : 18} />
          <span>Added</span>
        </>
      ) : (
        <>
          <ShoppingBag size={compact ? 15 : 18} />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function CartTrigger({ onOpen }: { onOpen: () => void }) {
  const { count } = useCart();

  return (
    <button
      type="button"
      className="icon cartTrigger"
      aria-label={"Open cart (" + count + " items)"}
      onClick={onOpen}
    >
      <ShoppingBag size={21} />
      {count > 0 && (
        <span className="cartBadge" aria-hidden="true">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}

export function CartDrawer({ close }: { close: () => void }) {
  const { items: list, count } = useCart();
  const [mode, setMode] = useState<"Home Delivery" | "Takeaway" | "Dine-In">(
    "Home Delivery",
  );

  const message =
    list.length > 0
      ? "I would like to order these items (" +
        mode +
        "):\n" +
        list
          .map(
            (item, idx) =>
              idx +
              1 +
              ". " +
              item.name +
              " (" +
              item.weight +
              ") × " +
              item.qty,
          )
          .join("\n") +
        "\nPlease confirm prices, availability and timing."
      : "What is available at the Adampur counter today?";

  return (
    <Modal title={"Your Cart (" + count + ")"} close={close} kind="cartDrawer">
      {list.length === 0 ? (
        <div className="cartEmpty">
          <ShoppingBag size={42} strokeWidth={1.25} />
          <h3>Your order cart is empty</h3>
          <p>
            Add mithai, samosa, kachori, dosa, chaat, or gift boxes for home
            delivery, takeaway, or comfortable dine-in seating at Adampur.
          </p>
        </div>
      ) : (
        <>
          <p className="cartNote">
            {checkoutEnabled
              ? "Review your selection before confirming."
              : "Online ordering is available via WhatsApp for home delivery, takeaway, or table prep. Prices are confirmed by the counter."}
          </p>
          <div className="cartModes" role="group" aria-label="Order type">
            {(["Home Delivery", "Takeaway", "Dine-In"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
              >
                {m}
              </button>
            ))}
          </div>
          <ul className="cartList">
            {list.map((item) => (
              <li key={item.id} className="cartRow">
                <div className="cartRowInfo">
                  <strong>{item.name}</strong>
                  <span>{item.weight}</span>
                </div>
                <div className="cartRowControls">
                  <button
                    type="button"
                    className="qtyBtn"
                    aria-label={"Decrease quantity of " + item.name}
                    onClick={() => cartStore.updateQty(item.id, -1)}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="qtyVal" aria-live="polite">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    className="qtyBtn"
                    aria-label={"Increase quantity of " + item.name}
                    onClick={() => cartStore.updateQty(item.id, 1)}
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    type="button"
                    className="removeBtn"
                    aria-label={"Remove " + item.name}
                    onClick={() => cartStore.remove(item.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cartFooter">
            <External className="btn cartSendBtn" href={whatsapp(message)}>
              <MessageCircle size={18} />
              Send Order on WhatsApp
            </External>
            <button
              type="button"
              className="textlink cartClear"
              onClick={() => cartStore.clear()}
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}
