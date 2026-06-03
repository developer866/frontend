"use client";

// ─────────────────────────────────────────────────────────────
// ZincLookbook.tsx
// Zinc Store — Lookbook page
// Style: Clean & minimal editorial — white/black, generous
// negative space, oversized typography, grid-breaking layout
// ─────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";

// ── Types ─────────────────────────────────────────────────────
interface LookItem {
  id: number;
  category: string;
  title: string;
  season: string;
  description: string;
  tags: string[];
  aspect: "portrait" | "landscape" | "square";
  accent: string;       // dominant colour for subtle tints
  svgKey: string;       // which SVG to render
}

// ── Look data ─────────────────────────────────────────────────
const looks: LookItem[] = [
  {
    id: 1,
    category: "OUTERWEAR",
    title: "The Varsity",
    season: "SS 2025",
    description: "Oversized bomber cut in heavyweight satin. Gold hardware, ribbed cuffs.",
    tags: ["Bomber", "Unisex", "Limited"],
    aspect: "portrait",
    accent: "#1a1a1a",
    svgKey: "bomber",
  },
  {
    id: 2,
    category: "BOTTOMS",
    title: "Wide Leg",
    season: "SS 2025",
    description: "Camel wide-leg trousers with a relaxed high-rise waist and pleated front.",
    tags: ["Trousers", "Relaxed fit"],
    aspect: "landscape",
    accent: "#8b7355",
    svgKey: "trousers",
  },
  {
    id: 3,
    category: "TOPS",
    title: "Classic Linen",
    season: "SS 2025",
    description: "Breathable linen shirt with a camp collar. For Lagos heat, done right.",
    tags: ["Shirt", "Linen", "Breathable"],
    aspect: "square",
    accent: "#c8bfa8",
    svgKey: "shirt",
  },
  {
    id: 4,
    category: "DENIM",
    title: "Dark Wash",
    season: "SS 2025",
    description: "Dark indigo straight-leg jeans. Raw hem. Double-stitched seams.",
    tags: ["Jeans", "Straight leg", "Raw hem"],
    aspect: "portrait",
    accent: "#1a3a5c",
    svgKey: "jeans",
  },
  {
    id: 5,
    category: "KNITWEAR",
    title: "Ribbed Knit",
    season: "SS 2025",
    description: "Heavy-gauge ribbed knit sweater. Drop shoulder. Logo embroidery at chest.",
    tags: ["Sweater", "Heavyweight", "Logo"],
    aspect: "square",
    accent: "#c0392b",
    svgKey: "sweater",
  },
  {
    id: 6,
    category: "BOTTOMS",
    title: "Cargo Series",
    season: "SS 2025",
    description: "Six-pocket cargo shorts in olive ripstop. Adjustable hem ties.",
    tags: ["Shorts", "Cargo", "Functional"],
    aspect: "landscape",
    accent: "#556b2f",
    svgKey: "cargo",
  },
  {
    id: 7,
    category: "OUTERWEAR",
    title: "The Coach",
    season: "SS 2025",
    description: "Nylon coach jacket with chest zip pocket. Packable, wind-resistant.",
    tags: ["Jacket", "Nylon", "Packable"],
    aspect: "portrait",
    accent: "#2c2c2c",
    svgKey: "coach",
  },
  {
    id: 8,
    category: "TOPS",
    title: "Boxy Tee",
    season: "SS 2025",
    description: "240gsm boxy tee in off-white. Oversized ZINC logo print on back.",
    tags: ["Tee", "Oversized", "Logo"],
    aspect: "square",
    accent: "#555",
    svgKey: "tee",
  },
];

// ── SVG Clothing Illustrations ─────────────────────────────────
// Reusable minimal flat SVG fashion illustrations per item type
function ClothingSVG({ svgKey, accent }: { svgKey: string; accent: string }): React.JSX.Element {
  const props = { fill: "none", xmlns: "http://www.w3.org/2000/svg", className: "w-full h-full" };

  switch (svgKey) {

    // Bomber jacket
    case "bomber":
      return (
        <svg viewBox="0 0 200 240" {...props}>
          <defs>
            <linearGradient id={`b-${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a2a2a" /><stop offset="100%" stopColor="#080808" />
            </linearGradient>
          </defs>
          <path d="M68 15 Q100 10 132 15 L136 32 L100 28 L64 32Z" fill="#111" />
          <path d="M35 40 L28 185 Q28 200 44 202 L156 202 Q172 200 172 185 L165 40 L136 30 L100 34 L64 30Z" fill={`url(#b-${accent})`} />
          <path d="M35 40 L8 125 L26 134 L46 70Z" fill="#222" />
          <path d="M165 40 L192 125 L174 134 L154 70Z" fill="#1a1a1a" />
          <rect x="5" y="122" width="25" height="16" rx="6" fill="#111" />
          <rect x="170" y="122" width="25" height="16" rx="6" fill="#0a0a0a" />
          <rect x="97" y="34" width="6" height="168" fill="#1a1a1a" />
          <rect x="94" y="36" width="12" height="12" rx="2" fill="#c9a84c" />
          <path d="M28 185 Q28 202 44 202 L156 202 Q172 200 172 185 L170 178 L30 178Z" fill="#111" />
          <text x="108" y="98" fontFamily="serif" fontSize="11" fill="#c9a84c" opacity="0.9" fontWeight="bold">ZINC</text>
          <path d="M42 40 L36 175 L50 175 L54 40Z" fill="white" opacity="0.04" />
        </svg>
      );

    // Wide trousers
    case "trousers":
      return (
        <svg viewBox="0 0 200 240" {...props}>
          <defs>
            <linearGradient id={`t-${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a89070" /><stop offset="100%" stopColor="#5a4a35" />
            </linearGradient>
          </defs>
          <rect x="18" y="10" width="164" height="28" rx="5" fill="#4a3a25" />
          <rect x="10" y="18" width="180" height="12" rx="4" fill="#3a2a18" />
          <rect x="88" y="14" width="24" height="18" rx="3" fill="#c9a84c" />
          <path d="M18 38 L10 220 L90 220 L100 130 L110 220 L190 220 L182 38Z" fill={`url(#t-${accent})`} />
          <line x1="50" y1="38" x2="46" y2="220" stroke="#7a6345" strokeWidth="1.5" opacity="0.6" />
          <line x1="150" y1="38" x2="154" y2="220" stroke="#6a5335" strokeWidth="1.5" opacity="0.4" />
          <path d="M26 38 L24 210 L38 210 L42 38Z" fill="white" opacity="0.06" />
          <rect x="10" y="210" width="80" height="10" rx="3" fill="#4a3a25" />
          <rect x="110" y="210" width="80" height="10" rx="3" fill="#4a3a25" />
        </svg>
      );

    // Linen shirt
    case "shirt":
      return (
        <svg viewBox="0 0 200 240" {...props}>
          <defs>
            <linearGradient id={`s-${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" /><stop offset="100%" stopColor="#d4ccb8" />
            </linearGradient>
          </defs>
          <path d="M72 12 L100 34 L128 12 L136 22 L100 50 L64 22Z" fill="#e8e0cc" />
          <path d="M38 38 L22 100 L40 106 L40 220 L160 220 L160 106 L178 100 L162 38 L128 12 L100 34 L72 12Z" fill={`url(#s-${accent})`} />
          <path d="M38 38 L10 112 L28 120 L48 64Z" fill="#e8e0cc" />
          <rect x="8" y="110" width="22" height="12" rx="3" fill="#d0c8b4" />
          <path d="M162 38 L190 112 L172 120 L152 64Z" fill="#d8d0bc" />
          <rect x="170" y="110" width="22" height="12" rx="3" fill="#c8c0ac" />
          <rect x="96" y="34" width="8" height="186" fill="#e0d8c4" />
          {[62, 86, 110, 134, 158, 182].map((y) => (
            <g key={y}><circle cx="100" cy={y} r="5" fill="#c8c0ac" /><circle cx="100" cy={y} r="3" fill="#b8b0a0" /></g>
          ))}
          <path d="M52 72 L52 110 L78 110 L78 76 Q65 66 52 72Z" fill="#e0d8c4" opacity="0.8" />
        </svg>
      );

    // Jeans
    case "jeans":
      return (
        <svg viewBox="0 0 200 240" {...props}>
          <defs>
            <linearGradient id={`j-${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a5a8c" /><stop offset="100%" stopColor="#0d1f33" />
            </linearGradient>
          </defs>
          <rect x="22" y="12" width="156" height="26" rx="5" fill="#0a1828" />
          <rect x="22" y="12" width="156" height="10" rx="4" fill="#0d2236" />
          {[38, 88, 138].map((x) => (
            <rect key={x} x={x} y="10" width="10" height="16" rx="2" fill="#061016" />
          ))}
          <circle cx="100" cy="22" r="6" fill="#c9a84c" /><circle cx="100" cy="22" r="4" fill="#a07830" />
          <path d="M22 38 L22 210 Q22 222 38 224 L90 224 L100 136 L110 224 L162 224 Q178 222 178 210 L178 38Z" fill={`url(#j-${accent})`} />
          <line x1="100" y1="38" x2="100" y2="224" stroke="#0d2236" strokeWidth="2" strokeDasharray="7 5" />
          <path d="M38 38 L48 208 L62 208 L60 38Z" fill="white" opacity="0.05" />
          <path d="M30 44 Q50 54 66 48 L66 74 Q50 80 30 72Z" fill="#0d2236" opacity="0.6" />
          <path d="M134 44 Q154 54 170 48 L170 74 Q154 80 134 72Z" fill="#0d2236" opacity="0.4" />
          <rect x="22" y="212" width="68" height="12" rx="3" fill="#0a1828" />
          <rect x="110" y="212" width="68" height="12" rx="3" fill="#0a1828" />
        </svg>
      );

    // Knit sweater
    case "sweater":
      return (
        <svg viewBox="0 0 200 240" {...props}>
          <defs>
            <linearGradient id={`sw-${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e74c3c" /><stop offset="100%" stopColor="#7f2618" />
            </linearGradient>
            <pattern id="kp" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M0 5 Q2.5 0 5 5 Q7.5 10 10 5" stroke="rgba(0,0,0,0.1)" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <path d="M64 10 Q100 5 136 10 L138 34 Q100 28 62 34Z" fill="#a93226" />
          {[0, 5, 10, 15, 20].map((i) => (
            <line key={i} x1={64 + i * 14} y1="10" x2={62 + i * 14} y2="34" stroke="#922b21" strokeWidth="1.5" />
          ))}
          <path d="M35 42 L30 210 L170 210 L165 42 L138 32 L100 38 L62 32Z" fill={`url(#sw-${accent})`} />
          <rect x="30" y="10" width="140" height="140" fill="url(#kp)" />
          <path d="M35 42 L8 135 L28 143 L48 70Z" fill="#d44132" />
          <path d="M165 42 L192 135 L172 143 L152 70Z" fill="#c0392b" />
          <rect x="5" y="133" width="26" height="14" rx="5" fill="#922b21" />
          <rect x="169" y="133" width="26" height="14" rx="5" fill="#7f2618" />
          <rect x="30" y="196" width="140" height="14" rx="5" fill="#922b21" />
          <path d="M42 42 L38 196 L52 196 L56 42Z" fill="white" opacity="0.05" />
        </svg>
      );

    // Cargo shorts
    case "cargo":
      return (
        <svg viewBox="0 0 200 180" {...props}>
          <defs>
            <linearGradient id={`c-${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6b8a3a" /><stop offset="100%" stopColor="#2d3a18" />
            </linearGradient>
          </defs>
          <rect x="20" y="10" width="160" height="22" rx="5" fill="#2d3a18" />
          <rect x="10" y="14" width="180" height="12" rx="4" fill="#1e2810" />
          <circle cx="100" cy="20" r="7" fill="#c9a84c" /><circle cx="100" cy="20" r="4" fill="#a07830" />
          <path d="M20 32 L14 168 L88 168 L100 108 L112 168 L186 168 L180 32Z" fill={`url(#c-${accent})`} />
          <rect x="22" y="72" width="48" height="54" rx="4" fill="#3a4d1e" stroke="#2d3a18" strokeWidth="1" />
          <line x1="22" y1="98" x2="70" y2="98" stroke="#2d3a18" strokeWidth="1.5" />
          <rect x="36" y="70" width="18" height="7" rx="2" fill="#2d3a18" />
          <rect x="130" y="72" width="48" height="54" rx="4" fill="#324418" stroke="#263610" strokeWidth="1" />
          <line x1="130" y1="98" x2="178" y2="98" stroke="#263610" strokeWidth="1.5" />
          <rect x="144" y="70" width="18" height="7" rx="2" fill="#263610" />
          <line x1="100" y1="32" x2="100" y2="108" stroke="#2d3a18" strokeWidth="2" opacity="0.6" />
          <rect x="14" y="158" width="74" height="10" rx="3" fill="#2d3a18" />
          <rect x="112" y="158" width="74" height="10" rx="3" fill="#2d3a18" />
        </svg>
      );

    // Coach jacket
    case "coach":
      return (
        <svg viewBox="0 0 200 240" {...props}>
          <defs>
            <linearGradient id={`co-${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3a3a3a" /><stop offset="100%" stopColor="#0a0a0a" />
            </linearGradient>
          </defs>
          <path d="M64 14 Q100 8 136 14 L140 30 L100 26 L60 30Z" fill="#222" />
          <path d="M36 38 L28 190 Q28 204 44 206 L156 206 Q172 204 172 190 L164 38 L136 28 L100 32 L64 28Z" fill={`url(#co-${accent})`} />
          <path d="M36 38 L10 118 L28 126 L46 66Z" fill="#2a2a2a" />
          <path d="M164 38 L190 118 L172 126 L154 66Z" fill="#222" />
          <rect x="8" y="116" width="24" height="14" rx="4" fill="#1a1a1a" />
          <rect x="168" y="116" width="24" height="14" rx="4" fill="#111" />
          {/* Chest zip pocket */}
          <rect x="56" y="60" width="52" height="36" rx="4" fill="#222" stroke="#333" strokeWidth="1" />
          <line x1="56" y1="75" x2="108" y2="75" stroke="#333" strokeWidth="1.5" />
          <rect x="76" y="58" width="12" height="8" rx="2" fill="#c9a84c" />
          {/* Front zip */}
          <rect x="97" y="32" width="6" height="174" fill="#1a1a1a" />
          <rect x="94" y="34" width="12" height="10" rx="2" fill="#c9a84c" />
          <path d="M44 38 L38 190 L52 190 L56 38Z" fill="white" opacity="0.04" />
        </svg>
      );

    // Boxy tee
    case "tee":
    default:
      return (
        <svg viewBox="0 0 200 220" {...props}>
          <defs>
            <linearGradient id={`te-${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f0f0f0" /><stop offset="100%" stopColor="#d0d0d0" />
            </linearGradient>
          </defs>
          {/* Crew neck */}
          <path d="M72 14 Q100 8 128 14 L132 30 Q100 24 68 30Z" fill="#ddd" />
          {/* Body — boxy cut */}
          <path d="M30 38 L22 190 L178 190 L170 38 L132 28 L100 32 L68 28Z" fill={`url(#te-${accent})`} />
          {/* Short sleeves */}
          <path d="M30 38 L10 90 L32 96 L50 58Z" fill="#e0e0e0" />
          <path d="M170 38 L190 90 L168 96 L150 58Z" fill="#d4d4d4" />
          {/* Back logo print placeholder */}
          <text x="66" y="118" fontFamily="'Bebas Neue', sans-serif" fontSize="22" fill="#bbb" letterSpacing="4">ZINC</text>
          <text x="62" y="136" fontFamily="sans-serif" fontSize="9" fill="#ccc" letterSpacing="3">THE STORE</text>
          {/* Hem */}
          <rect x="22" y="182" width="156" height="8" rx="2" fill="#d8d8d8" />
          <path d="M38 38 L34 182 L48 182 L52 38Z" fill="white" opacity="0.06" />
        </svg>
      );
  }
}

// ── Filter Bar ────────────────────────────────────────────────
const FILTERS = ["ALL", "OUTERWEAR", "TOPS", "BOTTOMS", "DENIM", "KNITWEAR"];

// ── Main Lookbook Component ───────────────────────────────────
export default function Lookbook(): React.JSX.Element {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [selectedLook, setSelectedLook] = useState<LookItem | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Entrance animation trigger
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Close lightbox on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if (e.key === "Escape") setSelectedLook(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Filter logic
  const filtered: LookItem[] =
    activeFilter === "ALL"
      ? looks
      : looks.filter((l) => l.category === activeFilter);

  return (
    <>
      {/* ── Fonts ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');

        /* Scroll-lock when lightbox is open */
        body.lightbox-open { overflow: hidden; }

        /* Subtle grain texture on bg */
        .lookbook-bg::before {
          content: '';
          position: fixed; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
          pointer-events: none; z-index: 0;
        }

        /* Masonry-like grid */
        .lookbook-grid {
          columns: 2;
          column-gap: 2px;
        }
        @media (min-width: 768px) {
          .lookbook-grid { columns: 3; }
        }
        @media (min-width: 1200px) {
          .lookbook-grid { columns: 4; }
        }

        .lookbook-item {
          break-inside: avoid;
          margin-bottom: 2px;
        }

        /* Filter button active state */
        .filter-btn-active {
          background: #111 !important;
          color: #fff !important;
        }

        /* Lightbox backdrop */
        .lightbox-backdrop {
          position: fixed; inset: 0;
          background: rgba(255,255,255,0.96);
          backdrop-filter: blur(12px);
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          animation: fadeIn 0.25s ease;
        }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>

      {/* ── Page wrapper ── */}
      <div className="lookbook-bg relative bg-white text-black min-h-screen" ref={scrollRef}>

        {/* ── Header ── */}
        <header className={`
          pt-28 pb-16 px-8 md:px-16 text-center
          transition-all duration-700
          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
        `}>

          {/* Season badge */}
          <p
            className="text-[10px] tracking-[6px] uppercase text-zinc-400 mb-6"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            SS 2025 — Issue 01
          </p>

          {/* Big editorial title */}
          <h1
            className="leading-none text-black mb-3"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(72px, 14vw, 180px)",
              letterSpacing: "4px",
              fontWeight: 900,
              WebkitTextStroke: "1px #111",
            }}
          >
            LOOK
          </h1>

          {/* Italic serif subtitle */}
          <p
            className="text-zinc-500 mb-10"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(18px, 3vw, 32px)",
              fontStyle: "italic",
              fontWeight: 300,
              letterSpacing: "3px",
            }}
          >
            book
          </p>

          {/* Horizontal rule */}
          <div className="w-16 h-px bg-zinc-200 mx-auto mb-10" />

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`
                  px-5 py-2 text-[10px] tracking-[2px] uppercase border transition-all duration-200
                  ${activeFilter === f
                    ? "bg-black text-white border-black"
                    : "bg-white text-zinc-500 border-zinc-200 hover:border-zinc-400 hover:text-black"}
                `}
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {f}
              </button>
            ))}
          </div>
        </header>

        {/* ── Count row ── */}
        <div
          className="px-8 md:px-16 pb-6 flex items-center justify-between"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <p className="text-[10px] tracking-[3px] uppercase text-zinc-400">
            {filtered.length} look{filtered.length !== 1 ? "s" : ""}
          </p>
          <p className="text-[10px] tracking-[3px] uppercase text-zinc-400">
            Zinc Store — Lagos
          </p>
        </div>

        {/* ── Masonry grid ── */}
        <main className="px-8 md:px-16 pb-24">
          <div className="lookbook-grid">
            {filtered.map((look, idx) => (
              <div
                key={look.id}
                className="lookbook-item"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "translateY(0)" : "translateY(24px)",
                  transition: `opacity 0.6s ${idx * 0.07}s, transform 0.6s ${idx * 0.07}s`,
                }}
              >
                {/* Look card */}
                <div
                  className="relative overflow-hidden cursor-pointer group"
                  style={{
                    aspectRatio:
                      look.aspect === "portrait"
                        ? "3/4"
                        : look.aspect === "landscape"
                        ? "4/3"
                        : "1/1",
                    background: `linear-gradient(145deg, ${look.accent}12, ${look.accent}06)`,
                    border: "0.5px solid #f0f0f0",
                  }}
                  onClick={() => setSelectedLook(look)}
                  onMouseEnter={() => setHoveredId(look.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Clothing SVG illustration */}
                  <div
                    className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-500"
                    style={{
                      transform: hoveredId === look.id ? "scale(1.04) translateY(-4px)" : "scale(1)",
                      filter: hoveredId === look.id
                        ? `drop-shadow(0 20px 40px ${look.accent}40)`
                        : "none",
                    }}
                  >
                    <ClothingSVG svgKey={look.svgKey} accent={look.accent} />
                  </div>

                  {/* Hover info overlay */}
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-5 transition-all duration-300"
                    style={{
                      background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)",
                      opacity: hoveredId === look.id ? 1 : 0,
                    }}
                  >
                    <p
                      className="text-white text-[9px] tracking-[3px] uppercase mb-1"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {look.category}
                    </p>
                    <p
                      className="text-white"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: "20px",
                        fontStyle: "italic",
                        fontWeight: 300,
                      }}
                    >
                      {look.title}
                    </p>
                  </div>

                  {/* Index number — top right */}
                  <p
                    className="absolute top-4 right-4 text-zinc-400 text-[10px] tracking-[2px]"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* ── Editorial footer strip ── */}
        <div className="border-t border-zinc-100 px-8 md:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p
            className="text-[10px] tracking-[5px] uppercase text-zinc-400"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            © 2025 Zinc Store — All items are limited drops
          </p>
          <a
            href="#collections"
            className="text-[10px] tracking-[3px] uppercase text-black border-b border-black pb-0.5 hover:text-zinc-500 hover:border-zinc-500 transition-colors duration-200"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Shop the collection →
          </a>
        </div>
      </div>

      {/* ── Lightbox / Look detail ── */}
      {selectedLook && (
        <div
          className="lightbox-backdrop"
          onClick={(e) => e.target === e.currentTarget && setSelectedLook(null)}
        >
          <div
            className="bg-white w-full max-w-3xl flex flex-col md:flex-row overflow-hidden"
            style={{
              animation: "slideUp 0.3s ease",
              border: "0.5px solid #e0e0e0",
              maxHeight: "90vh",
            }}
          >
            {/* SVG pane */}
            <div
              className="flex-1 flex items-center justify-center p-12"
              style={{
                background: `linear-gradient(145deg, ${selectedLook.accent}14, ${selectedLook.accent}06)`,
                minHeight: "300px",
              }}
            >
              <div style={{ width: "200px", height: "260px" }}>
                <ClothingSVG svgKey={selectedLook.svgKey} accent={selectedLook.accent} />
              </div>
            </div>

            {/* Info pane */}
            <div className="flex-1 p-10 flex flex-col justify-between">
              <div>
                {/* Category + season */}
                <div className="flex items-center justify-between mb-8">
                  <p
                    className="text-[9px] tracking-[4px] uppercase text-zinc-400"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {selectedLook.category}
                  </p>
                  <p
                    className="text-[9px] tracking-[3px] uppercase text-zinc-300"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {selectedLook.season}
                  </p>
                </div>

                {/* Title */}
                <h2
                  className="text-black mb-4"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "clamp(32px, 5vw, 52px)",
                    fontStyle: "italic",
                    fontWeight: 400,
                    lineHeight: 1.1,
                  }}
                >
                  {selectedLook.title}
                </h2>

                {/* Divider */}
                <div className="w-8 h-px bg-zinc-200 mb-5" />

                {/* Description */}
                <p
                  className="text-zinc-500 leading-relaxed mb-8"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "14px",
                    fontWeight: 300,
                  }}
                >
                  {selectedLook.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedLook.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] tracking-[2px] uppercase text-zinc-500 border border-zinc-200 px-3 py-1.5"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA + close */}
              <div className="flex gap-3">
                <a
                  href="#collections"
                  className="flex-1 text-center bg-black text-white text-[10px] tracking-[3px] uppercase py-4 hover:bg-zinc-800 transition-colors duration-200"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  onClick={() => setSelectedLook(null)}
                >
                  Shop Now
                </a>
                <button
                  onClick={() => setSelectedLook(null)}
                  className="w-12 h-12 border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-black hover:border-black transition-colors duration-200 text-lg"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}