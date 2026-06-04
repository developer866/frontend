"use client";

// ─────────────────────────────────────────────────────────────
// components/ui/ProductCard.tsx
// Individual product card for the collections grid.
// Shows SVG illustration, badge, price in ₦, size selector,
// and an animated "Add to Cart" overlay on hover.
// Requires <CartProvider> higher up in the tree.
// ─────────────────────────────────────────────────────────────

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { ClothingSVG } from "@/components/ui/ClothingSVG";
import { useCart } from "@/context/CartContext";
import { fmt } from "@/lib/utils";
import type { Product, Size } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps): React.JSX.Element {
  const { add } = useCart();
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [hovered, setHovered] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  // Scroll-reveal — card fades up when it enters the viewport
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const handleAdd = (): void => {
    if (!selectedSize) return;
    add(product, selectedSize);
    // Flash green "Added" confirmation for 1.4 seconds
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div
        className="group cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* ── Product image area ── */}
        <div
          className="relative overflow-hidden mb-4"
          style={{
            aspectRatio: "3/4",
            background: `linear-gradient(145deg, ${product.accent}18, ${product.accent}08)`,
            border: "0.5px solid #ebebeb",
          }}
        >
          {/* SVG illustration — scales up slightly on hover */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center p-8"
            animate={{ scale: hovered ? 1.04 : 1, y: hovered ? -4 : 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{ filter: hovered ? "drop-shadow(0 20px 40px rgba(0,0,0,0.15))" : "none" }}
          >
            <ClothingSVG svgKey={product.svgKey} accent={product.accent} />
          </motion.div>

          {/* Badge — NEW / LIMITED / LOW STOCK */}
          {product.badge && (
            <span
              className="absolute top-3 left-3 text-white text-[8px] tracking-[2px] uppercase px-2 py-1"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                background: product.badge === "LOW STOCK" ? "#c0392b" : "#111",
              }}
            >
              {product.badge}
            </span>
          )}

          {/* Size selector + Add to Cart — slides up from bottom on hover */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-black px-4 pt-4 pb-4"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
              >
                {/* Size label */}
                <p
                  className="text-zinc-500 text-[9px] tracking-[3px] uppercase mb-2"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Select size
                </p>

                {/* Size buttons */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {product.sizes.map(sz => (
                    <button
                      key={sz}
                      onClick={e => { e.stopPropagation(); setSelectedSize(sz); }}
                      className="px-2.5 py-1 text-[10px] tracking-wide transition-all duration-150 border"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        background: selectedSize === sz ? "#fff" : "transparent",
                        color: selectedSize === sz ? "#111" : "#888",
                        borderColor: selectedSize === sz ? "#fff" : "#444",
                      }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>

                {/* Add to Cart button */}
                <motion.button
                  onClick={e => { e.stopPropagation(); handleAdd(); }}
                  disabled={!selectedSize}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-[10px] tracking-[3px] uppercase transition-all duration-200"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    background: justAdded ? "#22c55e" : selectedSize ? "#fff" : "#333",
                    color: justAdded ? "#fff" : selectedSize ? "#111" : "#666",
                  }}
                  whileTap={selectedSize ? { scale: 0.97 } : {}}
                >
                  {justAdded ? (
                    <>✓ Added to cart</>
                  ) : (
                    <><span className="text-lg leading-none">+</span> Add to Cart</>
                  )}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Product info below image ── */}
        <p
          className="text-zinc-400 text-[9px] tracking-[3px] uppercase mb-1"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {product.tag}
        </p>

        <p
          className="text-black mb-1"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "18px",
            fontStyle: "italic",
            fontWeight: 400,
          }}
        >
          {product.name}
        </p>

        <div className="flex items-center justify-between">
          {/* Price in ₦ */}
          <p
            className="text-black font-semibold"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px" }}
          >
            {fmt(product.price)}
          </p>

          {/* Hint text when not hovered */}
          {!hovered && (
            <p className="text-zinc-400 text-[9px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Hover to pick size
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}