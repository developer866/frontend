"use client";

// ─────────────────────────────────────────────────────────────
// components/cart/CartModal.tsx
// Slide-in drawer from the right showing cart items.
// Handles qty controls, remove, subtotal, and proceeds to checkout.
// ─────────────────────────────────────────────────────────────

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ClothingSVG } from "@/components/ui/ClothingSVG";
import { useCart } from "@/context/CartContext";
import { fmt } from "@/lib/utils";

interface CartModalProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartModal({ open, onClose, onCheckout }: CartModalProps): React.JSX.Element {
  const { items, increment, decrement, remove, total, count } = useCart();

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent): void => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Dimmed backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          {/* Drawer panel — springs in from right */}
          <motion.div
            className="fixed top-0 right-0 bottom-0 bg-white z-50 flex flex-col"
            style={{ width: "min(420px, 100vw)" }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-100">
              <div>
                <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "22px", letterSpacing: "3px" }}>
                  YOUR CART
                </p>
                <p className="text-zinc-400 text-[10px] tracking-[2px] uppercase"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {count} item{count !== 1 ? "s" : ""}
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center border border-zinc-200 text-zinc-400 hover:text-black hover:border-black transition-colors duration-200 text-lg"
              >
                ×
              </button>
            </div>

            {/* ── Items list ── */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                // Empty state
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <p className="text-zinc-300 text-5xl">🛒</p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontStyle: "italic", color: "#aaa" }}>
                    Your cart is empty
                  </p>
                  <button
                    onClick={onClose}
                    className="text-[10px] tracking-[3px] uppercase text-black border-b border-black"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Continue shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map(item => (
                      <motion.div
                        key={`${item.product.id}-${item.size}`}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.28 }}
                        className="flex gap-4 py-4 border-b border-zinc-100"
                      >
                        {/* Mini SVG thumbnail */}
                        <div
                          className="flex-shrink-0 flex items-center justify-center"
                          style={{
                            width: "72px", height: "88px",
                            background: `linear-gradient(145deg, ${item.product.accent}14, ${item.product.accent}06)`,
                            border: "0.5px solid #ebebeb",
                          }}
                        >
                          <div style={{ width: "52px", height: "64px" }}>
                            <ClothingSVG svgKey={item.product.svgKey} accent={item.product.accent} />
                          </div>
                        </div>

                        {/* Item info + controls */}
                        <div className="flex-1 min-w-0">
                          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", fontStyle: "italic" }}
                            className="text-black mb-0.5">
                            {item.product.name}
                          </p>
                          <p className="text-zinc-400 text-[10px] tracking-[2px] uppercase mb-2"
                            style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            Size: {item.size}
                          </p>
                          <p className="text-black text-sm font-semibold mb-3"
                            style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            {fmt(item.product.price * item.qty)}
                          </p>

                          {/* Qty controls */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => decrement(item.product.id, item.size)}
                              className="w-7 h-7 border border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-black hover:text-black transition-colors text-sm"
                            >−</button>
                            <span className="text-black text-sm w-5 text-center"
                              style={{ fontFamily: "'DM Sans', sans-serif" }}>
                              {item.qty}
                            </span>
                            <button
                              onClick={() => increment(item.product.id, item.size)}
                              className="w-7 h-7 border border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-black hover:text-black transition-colors text-sm"
                            >+</button>
                            <button
                              onClick={() => remove(item.product.id, item.size)}
                              className="ml-2 text-zinc-300 hover:text-red-400 transition-colors text-xs tracking-widest uppercase"
                              style={{ fontFamily: "'DM Sans', sans-serif" }}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* ── Footer — subtotal + checkout button ── */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-zinc-100">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-zinc-500 text-[11px] tracking-[2px] uppercase"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Subtotal
                  </p>
                  <p className="text-black font-semibold text-lg"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {fmt(total)}
                  </p>
                </div>
                <p className="text-zinc-400 text-[10px] mb-4 text-center"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Shipping calculated at checkout
                </p>
                <motion.button
                  onClick={() => { onClose(); onCheckout(); }}
                  className="w-full bg-black text-white text-[11px] tracking-[3px] uppercase py-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  whileHover={{ backgroundColor: "#222" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Proceed to Checkout →
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}