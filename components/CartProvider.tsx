"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct } from "@/lib/products";

export type Line = { slug: string; qty: number };

type CartValue = {
  items: Line[];
  ready: boolean;
  count: number;
  subtotal: number;
  add: (slug: string, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);
const STORAGE_KEY = "naari-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(
            parsed
              .filter(
                (line: unknown): line is Line =>
                  !!line &&
                  typeof (line as Line).slug === "string" &&
                  typeof (line as Line).qty === "number" &&
                  (line as Line).qty > 0,
              )
              .filter((line: Line) => !!getProduct(line.slug))
              .map((line: Line) => ({ slug: line.slug, qty: Math.min(20, line.qty) })),
          );
        }
      }
    } catch {
      // Ignore a broken saved cart.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be full or blocked. The cart still works in memory.
    }
  }, [items, ready]);

  const add = useCallback((slug: string, qty = 1) => {
    if (!getProduct(slug)) return;
    setItems((prev) => {
      const found = prev.find((line) => line.slug === slug);
      if (found) {
        return prev.map((line) =>
          line.slug === slug ? { ...line, qty: Math.min(20, line.qty + qty) } : line,
        );
      }
      return [...prev, { slug, qty: Math.min(20, qty) }];
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((line) => line.slug !== slug));
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setItems((prev) =>
      prev
        .map((line) => (line.slug === slug ? { ...line, qty: Math.min(20, qty) } : line))
        .filter((line) => line.qty > 0),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartValue>(() => {
    const count = items.reduce((total, line) => total + line.qty, 0);
    const subtotal = items.reduce(
      (total, line) => total + (getProduct(line.slug)?.price ?? 0) * line.qty,
      0,
    );
    return { items, ready, count, subtotal, add, remove, setQty, clear };
  }, [items, ready, add, remove, setQty, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
