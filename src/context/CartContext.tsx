"use client";

// ─────────────────────────────────────────────────────────────
// context/CartContext.tsx
// Global cart state using React Context.
// Wrap your app (or just the collections page) with <CartProvider>
// then call useCart() anywhere inside to read/write cart state.
// ─────────────────────────────────────────────────────────────

import { createContext, useContext, useState } from "react";
import type { Product, CartItem, Size } from "@/types";

// ── Shape of the context value ─────────────────────────────────
interface CartCtx {
  items: CartItem[];
  add: (product: Product, size: Size) => void;
  remove: (productId: number, size: Size) => void;
  increment: (productId: number, size: Size) => void;
  decrement: (productId: number, size: Size) => void;
  total: number;   // sum of (price × qty) for all items in ₦
  count: number;   // total number of individual items
  clear: () => void;
}

// ── Create context with null default (checked in useCart) ──────
const CartContext = createContext<CartCtx | null>(null);

// ── Hook — throws if used outside provider ─────────────────────
export function useCart(): CartCtx {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

// ── Provider component ─────────────────────────────────────────
export function CartProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [items, setItems] = useState<CartItem[]>([]);

  // Add item — increments qty if same product+size already in cart
  const add = (product: Product, size: Size): void => {
    setItems(prev => {
      const existing = prev.find(i => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id && i.size === size
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...prev, { product, size, qty: 1 }];
    });
  };

  // Remove a specific product+size combination entirely
  const remove = (productId: number, size: Size): void =>
    setItems(prev => prev.filter(i => !(i.product.id === productId && i.size === size)));

  // Increment qty by 1
  const increment = (productId: number, size: Size): void =>
    setItems(prev =>
      prev.map(i =>
        i.product.id === productId && i.size === size ? { ...i, qty: i.qty + 1 } : i
      )
    );

  // Decrement qty by 1 — removes item when qty reaches 0
  const decrement = (productId: number, size: Size): void =>
    setItems(prev =>
      prev
        .map(i =>
          i.product.id === productId && i.size === size ? { ...i, qty: i.qty - 1 } : i
        )
        .filter(i => i.qty > 0)
    );

  // Clear all items (called after successful order)
  const clear = (): void => setItems([]);

  // Derived totals — recalculated on every render from items
  const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, increment, decrement, total, count, clear }}>
      {children}
    </CartContext.Provider>
  );
}