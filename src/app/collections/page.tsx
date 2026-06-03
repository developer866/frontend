"use client";

// ─────────────────────────────────────────────────────────────
// ZincCollections.tsx
// Collections page with:
//  - 12 products (price in ₦, size selector, + button)
//  - Cart icon in navbar ONLY when cart has items
//  - Cart modal (slide-in from right)
//  - Checkout modal with email + address collection
//  - Paystack demo redirect
// ─────────────────────────────────────────────────────────────

import { useState, useEffect, useRef, createContext, useContext } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";

// ── Types ──────────────────────────────────────────────────────
type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";

interface Product {
  id: number;
  tag: string;
  name: string;
  price: number;          // in kobo-free naira
  desc: string;
  sizes: Size[];
  svgKey: string;
  accent: string;
  badge?: string;
}

interface CartItem {
  product: Product;
  size: Size;
  qty: number;
}

interface CheckoutForm {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
}

// ── Cart context — shared across the page ──────────────────────
interface CartCtx {
  items: CartItem[];
  add: (product: Product, size: Size) => void;
  remove: (productId: number, size: Size) => void;
  increment: (productId: number, size: Size) => void;
  decrement: (productId: number, size: Size) => void;
  total: number;
  count: number;
  clear: () => void;
}

const CartContext = createContext<CartCtx | null>(null);

function useCart(): CartCtx {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

function CartProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = (product: Product, size: Size): void => {
    setItems(prev => {
      const existing = prev.find(i => i.product.id === product.id && i.size === size);
      if (existing) return prev.map(i =>
        i.product.id === product.id && i.size === size ? { ...i, qty: i.qty + 1 } : i
      );
      return [...prev, { product, size, qty: 1 }];
    });
  };

  const remove = (productId: number, size: Size): void =>
    setItems(prev => prev.filter(i => !(i.product.id === productId && i.size === size)));

  const increment = (productId: number, size: Size): void =>
    setItems(prev => prev.map(i =>
      i.product.id === productId && i.size === size ? { ...i, qty: i.qty + 1 } : i
    ));

  const decrement = (productId: number, size: Size): void =>
    setItems(prev => prev
      .map(i => i.product.id === productId && i.size === size ? { ...i, qty: i.qty - 1 } : i)
      .filter(i => i.qty > 0)
    );

  const total = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const clear = () => setItems([]);

  return (
    <CartContext.Provider value={{ items, add, remove, increment, decrement, total, count, clear }}>
      {children}
    </CartContext.Provider>
  );
}

// ── Products data ──────────────────────────────────────────────
const PRODUCTS: Product[] = [
  { id:  1, tag: "OUTERWEAR", name: "The Varsity",      price: 32000,  desc: "Heavyweight satin bomber. Gold hardware.",         sizes: ["S","M","L","XL"],        svgKey: "bomber",   accent: "#1a1a1a", badge: "LIMITED" },
  { id:  2, tag: "DENIM",     name: "Dark Wash Slim",   price: 18000,  desc: "Dark indigo slim fit. Raw hem seams.",              sizes: ["S","M","L","XL","XXL"],  svgKey: "jeans",    accent: "#1a3a5c" },
  { id:  3, tag: "KNITWEAR",  name: "Ribbed Knit",      price: 24000,  desc: "Drop shoulder. Heavy gauge. Logo at chest.",        sizes: ["XS","S","M","L","XL"],   svgKey: "sweater",  accent: "#c0392b" },
  { id:  4, tag: "TOPS",      name: "Classic Linen",    price: 12000,  desc: "Camp collar linen. Breathable, relaxed fit.",       sizes: ["S","M","L","XL","XXL"],  svgKey: "shirt",    accent: "#c8bfa8" },
  { id:  5, tag: "BOTTOMS",   name: "Cargo Series",     price: 15000,  desc: "Olive ripstop. Six pockets. Drawstring hem.",       sizes: ["S","M","L","XL"],        svgKey: "cargo",    accent: "#556b2f" },
  { id:  6, tag: "OUTERWEAR", name: "Coach Jacket",     price: 28000,  desc: "Nylon shell. Chest zip pocket. Packable.",          sizes: ["S","M","L","XL"],        svgKey: "bomber",   accent: "#2c2c2c", badge: "NEW" },
  { id:  7, tag: "DENIM",     name: "Wide Leg Jeans",   price: 22000,  desc: "90s-inspired wide leg. High rise waist.",           sizes: ["S","M","L","XL","XXL"],  svgKey: "jeans",    accent: "#2a4a7c" },
  { id:  8, tag: "TOPS",      name: "Boxy Tee",         price:  8500,  desc: "240gsm oversized. ZINC logo back print.",           sizes: ["XS","S","M","L","XL","XXL"], svgKey: "shirt", accent: "#555" },
  { id:  9, tag: "KNITWEAR",  name: "Burgundy Knit",    price: 26000,  desc: "Heavy-weight burgundy. Oversized sleeve.",          sizes: ["S","M","L","XL"],        svgKey: "sweater",  accent: "#7f2618", badge: "LOW STOCK" },
  { id: 10, tag: "BOTTOMS",   name: "Pleated Wide Leg", price: 21000,  desc: "Camel pleated trousers. Relaxed high rise.",        sizes: ["S","M","L","XL"],        svgKey: "jeans",    accent: "#8b7355" },
  { id: 11, tag: "OUTERWEAR", name: "Lagos Puffer",     price: 45000,  desc: "Quilted puffer. Warm for Harmattan season.",        sizes: ["S","M","L","XL"],        svgKey: "bomber",   accent: "#1a2a1a", badge: "NEW" },
  { id: 12, tag: "TOPS",      name: "Stripe Polo",      price: 11000,  desc: "Pique cotton. Embroidered ZINC logo at chest.",     sizes: ["XS","S","M","L","XL","XXL"], svgKey: "shirt", accent: "#2c4a2c" },
];

// ── Nigerian states ────────────────────────────────────────────
const NG_STATES = ["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT - Abuja","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara"];

// ── Format naira ───────────────────────────────────────────────
const fmt = (n: number): string => `₦${n.toLocaleString("en-NG")}`;

// ── SVG illustrations ──────────────────────────────────────────
function ClothingSVG({ svgKey, accent }: { svgKey: string; accent: string }): React.JSX.Element {
  const id = svgKey + accent.replace("#","");
  switch (svgKey) {
    case "bomber": return (
      <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2a2a2a"/><stop offset="100%" stopColor="#080808"/></linearGradient></defs>
        <path d="M68 15 Q100 10 132 15 L136 32 L100 28 L64 32Z" fill="#111"/>
        <path d="M35 40 L28 185 Q28 200 44 202 L156 202 Q172 200 172 185 L165 40 L136 30 L100 34 L64 30Z" fill={`url(#${id})`}/>
        <path d="M35 40 L8 125 L26 134 L46 70Z" fill="#222"/>
        <path d="M165 40 L192 125 L174 134 L154 70Z" fill="#1a1a1a"/>
        <rect x="5" y="122" width="25" height="16" rx="6" fill="#111"/>
        <rect x="170" y="122" width="25" height="16" rx="6" fill="#0a0a0a"/>
        <rect x="97" y="34" width="6" height="168" fill="#1a1a1a"/>
        <rect x="94" y="36" width="12" height="12" rx="2" fill="#c9a84c"/>
        <path d="M28 185 Q28 202 44 202 L156 202 Q172 200 172 185 L170 178 L30 178Z" fill="#111"/>
        <text x="108" y="98" fontFamily="serif" fontSize="11" fill="#c9a84c" opacity="0.9" fontWeight="bold">ZINC</text>
        <path d="M42 40 L36 175 L50 175 L54 40Z" fill="white" opacity="0.04"/>
        <path d="M30 90 L30 120 L58 120 L58 92 Q44 84 30 90Z" fill="#1a1a1a" stroke="#333" strokeWidth="1"/>
        <path d="M142 90 L142 120 L170 120 L170 92 Q156 84 142 90Z" fill="#151515" stroke="#2a2a2a" strokeWidth="1"/>
      </svg>
    );
    case "jeans": return (
      <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={accent}/><stop offset="100%" stopColor="#0d1f33"/></linearGradient></defs>
        <rect x="22" y="12" width="156" height="26" rx="5" fill="#0a1828"/>
        {[38,88,138].map(x=><rect key={x} x={x} y="10" width="10" height="16" rx="2" fill="#061016"/>)}
        <circle cx="100" cy="22" r="6" fill="#c9a84c"/><circle cx="100" cy="22" r="4" fill="#a07830"/>
        <path d="M22 38 L22 210 Q22 222 38 224 L90 224 L100 136 L110 224 L162 224 Q178 222 178 210 L178 38Z" fill={`url(#${id})`}/>
        <line x1="100" y1="38" x2="100" y2="224" stroke="#0d2236" strokeWidth="2" strokeDasharray="7 5"/>
        <path d="M38 44 Q54 52 68 46 L68 70 Q54 74 38 68Z" fill="#0d2236" opacity="0.5"/>
        <rect x="22" y="212" width="68" height="12" rx="3" fill="#0a1828"/>
        <rect x="110" y="212" width="68" height="12" rx="3" fill="#0a1828"/>
      </svg>
    );
    case "sweater": return (
      <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={accent}/><stop offset="100%" stopColor="#3a0a08"/></linearGradient>
          <pattern id={`kp${id}`} width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 5 Q2.5 0 5 5 Q7.5 10 10 5" stroke="rgba(0,0,0,0.1)" strokeWidth="1" fill="none"/></pattern>
        </defs>
        <path d="M64 10 Q100 5 136 10 L138 34 Q100 28 62 34Z" fill="#a93226"/>
        {[0,5,10,15,20].map(i=><line key={i} x1={64+i*14} y1="10" x2={62+i*14} y2="34" stroke="#922b21" strokeWidth="1.5"/>)}
        <path d="M35 42 L30 210 L170 210 L165 42 L138 32 L100 38 L62 32Z" fill={`url(#${id})`}/>
        <rect x="30" y="10" width="140" height="140" fill={`url(#kp${id})`}/>
        <path d="M35 42 L8 135 L28 143 L48 70Z" fill={accent}/>
        <path d="M165 42 L192 135 L172 143 L152 70Z" fill={accent}/>
        <rect x="5" y="133" width="26" height="14" rx="5" fill="#922b21"/>
        <rect x="169" y="133" width="26" height="14" rx="5" fill="#7f2618"/>
        <rect x="30" y="196" width="140" height="14" rx="5" fill="#922b21"/>
      </svg>
    );
    case "cargo": return (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={accent}/><stop offset="100%" stopColor="#1a2410"/></linearGradient></defs>
        <rect x="20" y="10" width="160" height="22" rx="5" fill="#2d3a18"/>
        <rect x="10" y="14" width="180" height="12" rx="4" fill="#1e2810"/>
        <circle cx="100" cy="20" r="7" fill="#c9a84c"/><circle cx="100" cy="20" r="4" fill="#a07830"/>
        <path d="M20 32 L14 168 L88 168 L100 108 L112 168 L186 168 L180 32Z" fill={`url(#${id})`}/>
        <rect x="22" y="72" width="48" height="54" rx="4" fill="#3a4d1e" stroke="#2d3a18" strokeWidth="1"/>
        <line x1="22" y1="98" x2="70" y2="98" stroke="#2d3a18" strokeWidth="1.5"/>
        <rect x="36" y="70" width="18" height="7" rx="2" fill="#2d3a18"/>
        <rect x="130" y="72" width="48" height="54" rx="4" fill="#324418" stroke="#263610" strokeWidth="1"/>
        <line x1="130" y1="98" x2="178" y2="98" stroke="#263610" strokeWidth="1.5"/>
        <line x1="100" y1="32" x2="100" y2="108" stroke="#2d3a18" strokeWidth="2" opacity="0.6"/>
        <rect x="14" y="158" width="74" height="10" rx="3" fill="#2d3a18"/>
        <rect x="112" y="158" width="74" height="10" rx="3" fill="#2d3a18"/>
      </svg>
    );
    default: return (
      <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f5f0e8"/><stop offset="100%" stopColor="#d4ccb8"/></linearGradient></defs>
        <path d="M72 12 L100 34 L128 12 L136 22 L100 50 L64 22Z" fill="#e8e0cc"/>
        <path d="M38 38 L22 100 L40 106 L40 220 L160 220 L160 106 L178 100 L162 38 L128 12 L100 34 L72 12Z" fill={`url(#${id})`}/>
        <path d="M38 38 L10 112 L28 120 L48 64Z" fill="#e8e0cc"/>
        <path d="M162 38 L190 112 L172 120 L152 64Z" fill="#d8d0bc"/>
        <rect x="8" y="110" width="22" height="12" rx="3" fill="#d0c8b4"/>
        <rect x="170" y="110" width="22" height="12" rx="3" fill="#c8c0ac"/>
        <rect x="96" y="34" width="8" height="186" fill="#e0d8c4"/>
        {[62,86,110,134,158,182].map(y=>(
          <g key={y}><circle cx="100" cy={y} r="5" fill="#c8c0ac"/><circle cx="100" cy={y} r="3" fill="#b8b0a0"/></g>
        ))}
        <path d="M52 72 L52 110 L78 110 L78 76 Q65 66 52 72Z" fill="#e0d8c4" opacity="0.8"/>
      </svg>
    );
  }
}

// ── Product Card ───────────────────────────────────────────────
function ProductCard({ product }: { product: Product }): React.JSX.Element {
  const { add } = useCart();
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [hovered, setHovered] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const handleAdd = (): void => {
    if (!selectedSize) return;
    add(product, selectedSize);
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
        {/* Image area */}
        <div
          className="relative overflow-hidden mb-4"
          style={{
            aspectRatio: "3/4",
            background: `linear-gradient(145deg, ${product.accent}18, ${product.accent}08)`,
            border: "0.5px solid #ebebeb",
          }}
        >
          {/* SVG illustration */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center p-8"
            animate={{ scale: hovered ? 1.04 : 1, y: hovered ? -4 : 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{ filter: hovered ? "drop-shadow(0 20px 40px rgba(0,0,0,0.15))" : "none" }}
          >
            <ClothingSVG svgKey={product.svgKey} accent={product.accent} />
          </motion.div>

          {/* Badge */}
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

          {/* Quick add overlay — shows on hover */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-black px-4 pt-4 pb-4"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
              >
                {/* Size selector */}
                <p
                  className="text-zinc-500 text-[9px] tracking-[3px] uppercase mb-2"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Select size
                </p>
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

                {/* Add to cart button */}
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

        {/* Product info */}
        <p
          className="text-zinc-400 text-[9px] tracking-[3px] uppercase mb-1"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {product.tag}
        </p>
        <p
          className="text-black mb-1"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "18px", fontStyle: "italic", fontWeight: 400 }}
        >
          {product.name}
        </p>
        <div className="flex items-center justify-between">
          <p
            className="text-black font-semibold"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px" }}
          >
            {fmt(product.price)}
          </p>
          {/* Inline + add button */}
          <div className="flex items-center gap-1">
            {product.sizes.length > 0 && !hovered && (
              <p className="text-zinc-400 text-[9px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                Hover to pick size
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Cart Modal ─────────────────────────────────────────────────
function CartModal({
  open,
  onClose,
  onCheckout,
}: {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}): React.JSX.Element {
  const { items, increment, decrement, remove, total, count } = useCart();

  // Close on Escape
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          {/* Drawer — slides in from right */}
          <motion.div
            className="fixed top-0 right-0 bottom-0 bg-white z-50 flex flex-col"
            style={{ width: "min(420px, 100vw)" }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-100">
              <div>
                <p
                  className="text-black font-semibold"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "22px", letterSpacing: "3px" }}
                >
                  YOUR CART
                </p>
                <p className="text-zinc-400 text-[10px] tracking-[2px] uppercase" style={{ fontFamily: "'DM Sans', sans-serif" }}>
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

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <p className="text-zinc-300 text-5xl">🛒</p>
                  <p
                    className="text-zinc-400"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontStyle: "italic" }}
                  >
                    Your cart is empty
                  </p>
                  <button
                    onClick={onClose}
                    className="text-[10px] tracking-[3px] uppercase text-black border-b border-black font-dm"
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

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-black mb-0.5"
                            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", fontStyle: "italic" }}
                          >
                            {item.product.name}
                          </p>
                          <p className="text-zinc-400 text-[10px] tracking-[2px] uppercase mb-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            Size: {item.size}
                          </p>
                          <p className="text-black text-sm font-semibold mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            {fmt(item.product.price * item.qty)}
                          </p>

                          {/* Qty controls */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => decrement(item.product.id, item.size)}
                              className="w-7 h-7 border border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-black hover:text-black transition-colors text-sm"
                            >−</button>
                            <span className="text-black text-sm w-5 text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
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

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-zinc-100">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-zinc-500 text-[11px] tracking-[2px] uppercase" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    Subtotal
                  </p>
                  <p className="text-black font-semibold text-lg" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {fmt(total)}
                  </p>
                </div>
                <p className="text-zinc-400 text-[10px] mb-4 text-center" style={{ fontFamily: "'DM Sans', sans-serif" }}>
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

// ── Checkout Modal ─────────────────────────────────────────────
function CheckoutModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}): React.JSX.Element {
  const { items, total, clear } = useCart();
  const [step, setStep] = useState<"details" | "review" | "processing" | "done">("details");
  const [form, setForm] = useState<CheckoutForm>({
    email: "", firstName: "", lastName: "",
    phone: "", address: "", city: "", state: "",
  });
  const [focused, setFocused] = useState<string | null>(null);

  // Reset on close
  useEffect(() => {
    if (!open) { setTimeout(() => setStep("details"), 400); }
  }, [open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const isValid = Object.values(form).every(v => v.trim() !== "");

  // Simulate Paystack flow
  const handlePaystack = async (): Promise<void> => {
    setStep("processing");
    await new Promise(r => setTimeout(r, 2200));
    // In production: load Paystack inline JS and call handler here
    // window.PaystackPop.setup({ key, email, amount, callback })
    setStep("done");
    clear();
  };

  const inputCls = "w-full py-3.5 px-4 border transition-colors duration-200 text-sm outline-none";
  const inputStyle = (field: string): React.CSSProperties => ({
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 300,
    fontSize: "14px",
    background: "white",
    color: "#111",
    borderColor: focused === field ? "#111" : "#e5e5e5",
  });

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={e => e.target === e.currentTarget && onClose()}
          >
            {/* Modal panel */}
            <motion.div
              className="bg-white w-full overflow-hidden flex flex-col"
              style={{ maxWidth: "580px", maxHeight: "92vh" }}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              {/* Modal header */}
              <div className="flex items-center justify-between px-7 py-5 border-b border-zinc-100">
                <div>
                  <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px", letterSpacing: "3px" }}>
                    {step === "done" ? "ORDER PLACED" : "CHECKOUT"}
                  </p>
                  {step === "details" && (
                    <p className="text-zinc-400 text-[9px] tracking-[3px] uppercase mt-0.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Step 1 of 2 — Your details
                    </p>
                  )}
                  {step === "review" && (
                    <p className="text-zinc-400 text-[9px] tracking-[3px] uppercase mt-0.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Step 2 of 2 — Review & pay
                    </p>
                  )}
                </div>
                {step !== "processing" && (
                  <button onClick={onClose}
                    className="w-9 h-9 flex items-center justify-center border border-zinc-200 text-zinc-400 hover:text-black hover:border-black transition-colors text-lg">
                    ×
                  </button>
                )}
              </div>

              {/* Scrollable body */}
              <div className="overflow-y-auto flex-1 px-7 py-6">

                {/* ── STEP 1: Details form ── */}
                {step === "details" && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      {/* First name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>First name</label>
                        <input name="firstName" required value={form.firstName} onChange={handleChange}
                          onFocus={() => setFocused("firstName")} onBlur={() => setFocused(null)}
                          placeholder="John" className={inputCls} style={inputStyle("firstName")} />
                      </div>
                      {/* Last name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>Last name</label>
                        <input name="lastName" required value={form.lastName} onChange={handleChange}
                          onFocus={() => setFocused("lastName")} onBlur={() => setFocused(null)}
                          placeholder="Doe" className={inputCls} style={inputStyle("lastName")} />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5 mb-4">
                      <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>Email address</label>
                      <input type="email" name="email" required value={form.email} onChange={handleChange}
                        onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                        placeholder="john@example.com" className={inputCls} style={inputStyle("email")} />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5 mb-4">
                      <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>Phone number</label>
                      <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                        onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
                        placeholder="+234 800 000 0000" className={inputCls} style={inputStyle("phone")} />
                    </div>

                    {/* Delivery address */}
                    <div className="flex flex-col gap-1.5 mb-4">
                      <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>Delivery address</label>
                      <input name="address" required value={form.address} onChange={handleChange}
                        onFocus={() => setFocused("address")} onBlur={() => setFocused(null)}
                        placeholder="12 Bode Thomas St." className={inputCls} style={inputStyle("address")} />
                    </div>

                    {/* City + State */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>City</label>
                        <input name="city" required value={form.city} onChange={handleChange}
                          onFocus={() => setFocused("city")} onBlur={() => setFocused(null)}
                          placeholder="Lagos" className={inputCls} style={inputStyle("city")} />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>State</label>
                        <select name="state" required value={form.state} onChange={handleChange}
                          onFocus={() => setFocused("state")} onBlur={() => setFocused(null)}
                          className={`${inputCls} appearance-none`} style={inputStyle("state")}>
                          <option value="" disabled>Select state</option>
                          {NG_STATES.map(s => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ── STEP 2: Review ── */}
                {step === "review" && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                    {/* Delivery summary */}
                    <div className="bg-zinc-50 p-4 mb-6 border border-zinc-100">
                      <p className="text-[9px] tracking-[3px] uppercase text-zinc-400 mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        Delivering to
                      </p>
                      <p className="text-black text-sm font-medium mb-0.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        {form.firstName} {form.lastName}
                      </p>
                      <p className="text-zinc-500 text-sm" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
                        {form.address}, {form.city}, {form.state}
                      </p>
                      <p className="text-zinc-500 text-sm" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
                        {form.email} · {form.phone}
                      </p>
                    </div>

                    {/* Order items */}
                    <p className="text-[9px] tracking-[3px] uppercase text-zinc-400 mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Order summary ({items.length} item{items.length !== 1 ? "s" : ""})
                    </p>
                    <div className="space-y-3 mb-6">
                      {items.map(item => (
                        <div key={`${item.product.id}-${item.size}`}
                          className="flex items-center justify-between py-3 border-b border-zinc-100">
                          <div>
                            <p className="text-black text-sm" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "16px" }}>
                              {item.product.name}
                            </p>
                            <p className="text-zinc-400 text-[10px] tracking-wide" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                              Size {item.size} · Qty {item.qty}
                            </p>
                          </div>
                          <p className="text-black text-sm font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            {fmt(item.product.price * item.qty)}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Totals */}
                    <div className="space-y-2 mb-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>Subtotal</span>
                        <span className="text-black font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>{fmt(total)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>Delivery</span>
                        <span className="text-zinc-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>Calculated after payment</span>
                      </div>
                      <div className="flex justify-between pt-3 border-t border-zinc-100">
                        <span className="text-black font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>Total</span>
                        <span className="text-black font-bold text-lg" style={{ fontFamily: "'DM Sans', sans-serif" }}>{fmt(total)}</span>
                      </div>
                    </div>

                    {/* Paystack notice */}
                    <div className="flex items-center gap-2 mt-4 p-3 bg-zinc-50 border border-zinc-100">
                      <span className="text-lg">🔒</span>
                      <p className="text-zinc-500 text-[10px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        Secured by Paystack. You'll be redirected to complete payment.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* ── PROCESSING ── */}
                {step === "processing" && (
                  <motion.div
                    className="flex flex-col items-center justify-center py-16 gap-6"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="w-12 h-12 border-2 border-zinc-200 border-t-black rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                    />
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontStyle: "italic", color: "#111" }}>
                      Processing payment...
                    </p>
                    <p className="text-zinc-400 text-sm text-center" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
                      Please don't close this window
                    </p>
                  </motion.div>
                )}

                {/* ── DONE ── */}
                {step === "done" && (
                  <motion.div
                    className="flex flex-col items-center justify-center py-12 gap-5 text-center"
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <motion.div
                      className="w-16 h-16 bg-black flex items-center justify-center text-white text-2xl"
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
                    >
                      ✓
                    </motion.div>
                    <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "28px", letterSpacing: "4px" }}>
                      ORDER CONFIRMED
                    </p>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontStyle: "italic", color: "#555" }}>
                      Thank you, {form.firstName}!
                    </p>
                    <p className="text-zinc-400 text-sm max-w-xs" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, lineHeight: 1.7 }}>
                      Your order has been received. We'll send a confirmation to <strong>{form.email}</strong> and reach out via WhatsApp when it ships.
                    </p>
                    <button onClick={onClose}
                      className="mt-4 bg-black text-white text-[10px] tracking-[3px] uppercase px-8 py-3"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Continue Shopping
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Footer actions */}
              {(step === "details" || step === "review") && (
                <div className="px-7 py-5 border-t border-zinc-100 flex gap-3">
                  {step === "review" && (
                    <button onClick={() => setStep("details")}
                      className="flex-1 border border-zinc-200 text-black text-[10px] tracking-[3px] uppercase py-4 hover:border-black transition-colors duration-200"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      ← Back
                    </button>
                  )}
                  <motion.button
                    onClick={step === "details" ? () => { if (isValid) setStep("review"); } : handlePaystack}
                    disabled={step === "details" && !isValid}
                    className="flex-1 bg-black text-white text-[10px] tracking-[3px] uppercase py-4 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    whileHover={isValid ? { backgroundColor: "#222" } : {}}
                    whileTap={isValid ? { scale: 0.98 } : {}}
                  >
                    {step === "details" ? "Continue →" : "Pay with Paystack →"}
                  </motion.button>
                </div>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ── Cart Icon button (shown in navbar when cart has items) ─────
function CartButton({ onClick }: { onClick: () => void }): React.JSX.Element {
  const { count } = useCart();

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.button
          onClick={onClick}
          className="relative flex items-center gap-2 border border-black text-black text-[10px] tracking-[2px] uppercase px-4 py-2 hover:bg-black hover:text-white transition-colors duration-200"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
          initial={{ opacity: 0, scale: 0.8, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: 20 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Cart icon */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          Cart
          {/* Item count badge */}
          <motion.span
            key={count}
            initial={{ scale: 1.4 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            className="bg-black text-white group-hover:bg-white group-hover:text-black w-5 h-5 flex items-center justify-center text-[10px] font-bold"
            style={{ borderRadius: "50%" }}
          >
            {count}
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ── Filter bar ─────────────────────────────────────────────────
const FILTERS = ["ALL", "OUTERWEAR", "TOPS", "BOTTOMS", "DENIM", "KNITWEAR"];

// ── Main Collections Page ──────────────────────────────────────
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

  // Prevent body scroll when modals open
  useEffect(() => {
    document.body.style.overflow = (cartOpen || checkoutOpen) ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen, checkoutOpen]);

  const filtered = activeFilter === "ALL" ? PRODUCTS : PRODUCTS.filter(p => p.tag === activeFilter);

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

        {/* ── Sticky sub-navbar with filter + cart ── */}
        <div className="sticky top-[68px] z-30 bg-white border-b border-zinc-100">
          <div className="px-8 md:px-16 py-4 flex items-center justify-between gap-4">

            {/* Filter tabs */}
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

            {/* Cart button — only shows when count > 0 */}
            <CartButton onClick={() => setCartOpen(true)} />
          </div>
        </div>

        {/* ── Page header ── */}
        <header className="px-8 md:px-16 pt-14 pb-10 relative overflow-hidden">
          {/* Watermark */}
          <p
            className="absolute top-2 right-0 text-zinc-50 pointer-events-none select-none leading-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(80px,16vw,200px)", letterSpacing: "3px" }}
          >
            SS25
          </p>

          <motion.p
            className="text-[10px] tracking-[5px] uppercase text-zinc-400 mb-4 relative z-10"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            initial={{ opacity: 0, y: 12 }} animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Spring / Summer 2025
          </motion.p>

          <motion.div className="relative z-10"
            initial={{ opacity: 0, y: 20 }} animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h1
              className="leading-none text-black"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px,11vw,130px)", letterSpacing: "4px", fontWeight: 900, WebkitTextStroke: "1px #111" }}
            >
              COLLECTIONS
            </h1>
            <p
              className="text-zinc-500 mt-1"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(18px,2.5vw,26px)", fontStyle: "italic", fontWeight: 300 }}
            >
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

        {/* ── Cart drawer modal ── */}
        <CartModal
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          onCheckout={() => setCheckoutOpen(true)}
        />

        {/* ── Checkout modal ── */}
        <CheckoutModal
          open={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
        />
      </div>
    </>
  );
}

// ── Wrap with CartProvider and export ─────────────────────────
export default function ZincCollections(): React.JSX.Element {
  return (
    <CartProvider>
      <CollectionsPage />
    </CartProvider>
  );
}