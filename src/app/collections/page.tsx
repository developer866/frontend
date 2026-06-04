"use client";

// ─────────────────────────────────────────────────────────────
// app/collections/page.tsx  (or components/ZincCollections.tsx)
//
// This file is now the ONLY orchestration layer.
// All heavy logic lives in separate modules:
//   - Data        → @/data/products
//   - Types       → @/types
//   - Cart state  → @/context/CartContext
//   - Components  → @/components/ui + @/components/cart
// ─────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

// ── Modules ───────────────────────────────────────────────────
import { CartProvider } from "@/context/CartContext";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "@/components/ui/ProductCard";
import { CartModal } from "@/components/cart/CartModel";
import { CartButton } from "@/components/cart/CartButton";
import { CheckoutModal } from "@/components/cart/CheckoutModal";
import { PRODUCTS, FILTERS } from "@/data/products";

// ── Inner page (needs CartProvider above it) ──────────────────
function CollectionsPage(): React.JSX.Element {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [checkoutOpen, setCheckoutOpen] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const { count } = useCart();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Lock body scroll while any modal is open
  useEffect(() => {
    document.body.style.overflow = cartOpen || checkoutOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen, checkoutOpen]);

  const filtered = activeFilter === "ALL"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.tag === activeFilter);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');
        .zinc-collections::before {
          content:''; position:fixed; inset:0; pointer-events:none; z-index:0;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.022'/%3E%3C/svg%3E");
        }
      `}</style>

      <div className="zinc-collections relative bg-white text-black min-h-screen">

        {/* ── Sticky filter bar + cart icon ── */}
        <div className="sticky top-[68px] z-30 bg-white border-b border-zinc-100">
          <div className="px-8 md:px-16 py-4 flex items-center justify-between gap-4">
            <div className="flex gap-2 overflow-x-auto pb-1 flex-1">
              {FILTERS.map(f => (
                <motion.button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className="flex-shrink-0 px-4 py-1.5 text-[10px] tracking-[2px] uppercase border transition-colors duration-200"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    background: activeFilter === f ? "#111" : "white",
                    color: activeFilter === f ? "white" : "#888",
                    borderColor: activeFilter === f ? "#111" : "#e5e5e5",
                  }}
                  whileTap={{ scale: 0.96 }}
                >
                  {f}
                </motion.button>
              ))}
            </div>
            {/* Cart button — only visible when cart has items */}
            <CartButton onClick={() => setCartOpen(true)} />
          </div>
        </div>

        {/* ── Page header ── */}
        <header className="px-8 md:px-16 pt-14 pb-10 relative overflow-hidden">
          <p className="absolute top-2 right-0 text-zinc-50 pointer-events-none select-none leading-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(80px,16vw,200px)", letterSpacing: "3px" }}>
            SS25
          </p>
          <motion.p className="text-[10px] tracking-[5px] uppercase text-zinc-400 mb-4 relative z-10"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            initial={{ opacity: 0, y: 12 }} animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}>
            Spring / Summer 2025
          </motion.p>
          <motion.div className="relative z-10"
            initial={{ opacity: 0, y: 20 }} animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}>
            <h1 className="leading-none text-black"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px,11vw,130px)", letterSpacing: "4px", fontWeight: 900, WebkitTextStroke: "1px #111" }}>
              COLLECTIONS
            </h1>
            <p className="text-zinc-500 mt-1"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(18px,2.5vw,26px)", fontStyle: "italic", fontWeight: 300 }}>
              {filtered.length} piece{filtered.length !== 1 ? "s" : ""} — limited drops
            </p>
          </motion.div>
        </header>

        {/* ── Product grid ── */}
        <main className="px-8 md:px-16 pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* ── Modals ── */}
        <CartModal
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          onCheckout={() => setCheckoutOpen(true)}
        />
        <CheckoutModal
          open={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
        />
      </div>
    </>
  );
}

// ── Wrap with CartProvider and export ─────────────────────────
// CartProvider must wrap CollectionsPage so useCart() works
// in CartButton, CartModal, CheckoutModal, and ProductCard
export default function ZincCollections(): React.JSX.Element {
  return (
    <CartProvider>
      <CollectionsPage />
    </CartProvider>
  );
}