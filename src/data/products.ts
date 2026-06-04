// ─────────────────────────────────────────────────────────────
// data/products.ts
// Single source of truth for all product data.
// Import this anywhere you need the product list.
// ─────────────────────────────────────────────────────────────

import type { Product } from "@/types";

export const PRODUCTS: Product[] = [
  { id:  1, tag: "OUTERWEAR", name: "The Varsity",      price: 32000, desc: "Heavyweight satin bomber. Gold hardware.",        sizes: ["S","M","L","XL"],            svgKey: "bomber",  accent: "#1a1a1a", badge: "LIMITED"   },
  { id:  2, tag: "DENIM",     name: "Dark Wash Slim",   price: 18000, desc: "Dark indigo slim fit. Raw hem seams.",             sizes: ["S","M","L","XL","XXL"],      svgKey: "jeans",   accent: "#1a3a5c"                     },
  { id:  3, tag: "KNITWEAR",  name: "Ribbed Knit",      price: 24000, desc: "Drop shoulder. Heavy gauge. Logo at chest.",       sizes: ["XS","S","M","L","XL"],       svgKey: "sweater", accent: "#c0392b"                     },
  { id:  4, tag: "TOPS",      name: "Classic Linen",    price: 12000, desc: "Camp collar linen. Breathable, relaxed fit.",      sizes: ["S","M","L","XL","XXL"],      svgKey: "shirt",   accent: "#c8bfa8"                     },
  { id:  5, tag: "BOTTOMS",   name: "Cargo Series",     price: 15000, desc: "Olive ripstop. Six pockets. Drawstring hem.",      sizes: ["S","M","L","XL"],            svgKey: "cargo",   accent: "#556b2f"                     },
  { id:  6, tag: "OUTERWEAR", name: "Coach Jacket",     price: 28000, desc: "Nylon shell. Chest zip pocket. Packable.",         sizes: ["S","M","L","XL"],            svgKey: "bomber",  accent: "#2c2c2c", badge: "NEW"       },
  { id:  7, tag: "DENIM",     name: "Wide Leg Jeans",   price: 22000, desc: "90s-inspired wide leg. High rise waist.",          sizes: ["S","M","L","XL","XXL"],      svgKey: "jeans",   accent: "#2a4a7c"                     },
  { id:  8, tag: "TOPS",      name: "Boxy Tee",         price:  8500, desc: "240gsm oversized. ZINC logo back print.",          sizes: ["XS","S","M","L","XL","XXL"], svgKey: "shirt",   accent: "#555"                        },
  { id:  9, tag: "KNITWEAR",  name: "Burgundy Knit",    price: 26000, desc: "Heavy-weight burgundy. Oversized sleeve.",         sizes: ["S","M","L","XL"],            svgKey: "sweater", accent: "#7f2618", badge: "LOW STOCK" },
  { id: 10, tag: "BOTTOMS",   name: "Pleated Wide Leg", price: 21000, desc: "Camel pleated trousers. Relaxed high rise.",       sizes: ["S","M","L","XL"],            svgKey: "jeans",   accent: "#8b7355"                     },
  { id: 11, tag: "OUTERWEAR", name: "Lagos Puffer",     price: 45000, desc: "Quilted puffer. Warm for Harmattan season.",       sizes: ["S","M","L","XL"],            svgKey: "bomber",  accent: "#1a2a1a", badge: "NEW"       },
  { id: 12, tag: "TOPS",      name: "Stripe Polo",      price: 11000, desc: "Pique cotton. Embroidered ZINC logo at chest.",    sizes: ["XS","S","M","L","XL","XXL"], svgKey: "shirt",   accent: "#2c4a2c"                     },
];

// All available filter categories — derived from products
// so it always stays in sync with the data above
export const FILTERS = ["ALL", ...Array.from(new Set(PRODUCTS.map(p => p.tag)))] as const;

// Nigerian states for delivery address dropdown
export const NG_STATES: string[] = [
  "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno",
  "Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT - Abuja","Gombe",
  "Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos",
  "Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto",
  "Taraba","Yobe","Zamfara",
];