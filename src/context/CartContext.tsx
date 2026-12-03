"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { itemKey } from "@/lib/items";
import type { OrderItem } from "@/lib/types";

const STORAGE_KEY = "sotw-order";

interface CartValue {
  items: OrderItem[];
  count: number;
  total: number;
  add: (item: OrderItem) => void;
  updateQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<OrderItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore malformed / unavailable storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  const lastAdd = useRef({ key: "", at: 0 });

  const add = useCallback((item: OrderItem) => {
    const key = itemKey(item);
    const now = Date.now();
    // A double-click or double-tap on the same button should only add the candle once.
    if (lastAdd.current.key === key && now - lastAdd.current.at < 800) return;
    lastAdd.current = { key, at: now };

    setItems((prev) => {
      // Same candle, set up the same way: raise the quantity instead of adding a second line.
      const same = prev.find((it) => itemKey(it) === key);
      if (!same) return [...prev, item];
      return prev.map((it) => (it === same ? { ...it, quantity: Math.min(99, it.quantity + item.quantity) } : it));
    });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, quantity: Math.max(1, quantity) } : it,
      ),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const { count, total } = useMemo(() => {
    return items.reduce(
      (acc, it) => {
        acc.count += it.quantity;
        acc.total += it.quantity * it.unitPrice;
        return acc;
      },
      { count: 0, total: 0 },
    );
  }, [items]);

  const value: CartValue = {
    items,
    count,
    total,
    add,
    updateQuantity,
    remove,
    clear,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
