"use client";

// ─────────────────────────────────────────────────────────────
// components/cart/CartButton.tsx
// Cart icon button shown in the collections navbar.
// Only renders when the cart has at least 1 item — springs
// in from the right and shows an animated count badge.
// ─────────────────────────────────────────────────────────────

import { motion, AnimatePresence } from "motion/react";
import { useCart } from "@/context/CartContext";

interface CartButtonProps {
  onClick: () => void;
}

export function CartButton({ onClick }: CartButtonProps): React.JSX.Element {
  const { count } = useCart();

  return (
    // AnimatePresence handles the mount/unmount animation
    <AnimatePresence>
      {count > 0 && (
        <motion.button
          onClick={onClick}
          className="relative flex items-center gap-2 border border-black text-black text-[10px] tracking-[2px] uppercase px-4 py-2 hover:bg-black hover:text-white transition-colors duration-200"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          // Springs in from the right when cart gains its first item
          initial={{ opacity: 0, scale: 0.8, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: 20 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Shopping bag icon */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>

          Cart

          {/* Count badge — bounces on every count change */}
          <motion.span
            key={count}
            initial={{ scale: 1.5 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            className="w-5 h-5 flex items-center justify-center text-[10px] font-bold bg-black text-white"
            style={{ borderRadius: "50%" }}
          >
            {count}
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}