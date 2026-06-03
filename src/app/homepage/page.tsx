"use client";

// ─────────────────────────────────────────────────────────────
// ZincLanding.tsx — Zinc Store complete landing page
// Includes: Hero, Marquee, Featured Collections, About strip,
//           New Arrivals, Testimonials, Mini Contact strip
// Style: Editorial white/black — Bebas Neue + Cormorant Garamond
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";

// ── Types ──────────────────────────────────────────────────────
interface ClothingItem {
  label: string;
  color: string;
  light: string;
  dark: string;
  svg: React.ReactNode;
}

interface Collection {
  id: number;
  tag: string;
  name: string;
  price: string;
  desc: string;
  aspect: string;
  accent: string;
  svgKey: string;
}

interface Testimonial {
  quote: string;
  author: string;
  location: string;
}

// ── Scroll reveal wrapper ──────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right";
}): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const from =
    direction === "left" ? { opacity: 0, x: -32 }
    : direction === "right" ? { opacity: 0, x: 32 }
    : { opacity: 0, y: 28 };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={from}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ── Scramble hook ──────────────────────────────────────────────
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#&";
function useScramble(words: string[], interval = 2800) {
  const [display, setDisplay] = useState<string>(words[0]);
  const [scrambling, setScrambling] = useState<boolean>(false);
  const wordIdx = useRef<number>(0);
  const frameRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const cycle = (): void => {
      wordIdx.current = (wordIdx.current + 1) % words.length;
      const target = words[wordIdx.current];
      let iter = 0;
      setScrambling(true);
      if (frameRef.current) clearInterval(frameRef.current);
      frameRef.current = setInterval(() => {
        setDisplay(
          target.split("").map((ch, i) =>
            i < iter ? ch : CHARS[Math.floor(Math.random() * CHARS.length)]
          ).join("")
        );
        iter += 0.35;
        if (iter >= target.length + 1) {
          if (frameRef.current) clearInterval(frameRef.current);
          setDisplay(target);
          setScrambling(false);
        }
      }, 28);
    };
    const t = setInterval(cycle, interval);
    return () => { clearInterval(t); if (frameRef.current) clearInterval(frameRef.current); };
  }, [words, interval]);

  return { display, scrambling };
}

// ── SVG Clothing Illustrations ─────────────────────────────────
function ClothingSVG({ svgKey, accent }: { svgKey: string; accent: string }): React.JSX.Element {
  switch (svgKey) {
    case "bomber":
      return (
        <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id={`b${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a2a2a"/><stop offset="100%" stopColor="#080808"/>
            </linearGradient>
          </defs>
          <path d="M68 15 Q100 10 132 15 L136 32 L100 28 L64 32Z" fill="#111"/>
          <path d="M35 40 L28 185 Q28 200 44 202 L156 202 Q172 200 172 185 L165 40 L136 30 L100 34 L64 30Z" fill={`url(#b${accent})`}/>
          <path d="M35 40 L8 125 L26 134 L46 70Z" fill="#222"/>
          <path d="M165 40 L192 125 L174 134 L154 70Z" fill="#1a1a1a"/>
          <rect x="5" y="122" width="25" height="16" rx="6" fill="#111"/>
          <rect x="170" y="122" width="25" height="16" rx="6" fill="#0a0a0a"/>
          <rect x="97" y="34" width="6" height="168" fill="#1a1a1a"/>
          <rect x="94" y="36" width="12" height="12" rx="2" fill="#c9a84c"/>
          <path d="M28 185 Q28 202 44 202 L156 202 Q172 200 172 185 L170 178 L30 178Z" fill="#111"/>
          <text x="108" y="98" fontFamily="serif" fontSize="11" fill="#c9a84c" opacity="0.9" fontWeight="bold">ZINC</text>
          <path d="M42 40 L36 175 L50 175 L54 40Z" fill="white" opacity="0.04"/>
        </svg>
      );
    case "jeans":
      return (
        <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id={`j${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a5a8c"/><stop offset="100%" stopColor="#0d1f33"/>
            </linearGradient>
          </defs>
          <rect x="22" y="12" width="156" height="26" rx="5" fill="#0a1828"/>
          <rect x="22" y="12" width="156" height="10" rx="4" fill="#0d2236"/>
          {[38, 88, 138].map(x => <rect key={x} x={x} y="10" width="10" height="16" rx="2" fill="#061016"/>)}
          <circle cx="100" cy="22" r="6" fill="#c9a84c"/><circle cx="100" cy="22" r="4" fill="#a07830"/>
          <path d="M22 38 L22 210 Q22 222 38 224 L90 224 L100 136 L110 224 L162 224 Q178 222 178 210 L178 38Z" fill={`url(#j${accent})`}/>
          <line x1="100" y1="38" x2="100" y2="224" stroke="#0d2236" strokeWidth="2" strokeDasharray="7 5"/>
          <path d="M38 38 L48 208 L62 208 L60 38Z" fill="white" opacity="0.05"/>
          <rect x="22" y="212" width="68" height="12" rx="3" fill="#0a1828"/>
          <rect x="110" y="212" width="68" height="12" rx="3" fill="#0a1828"/>
        </svg>
      );
    case "shirt":
      return (
        <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id={`s${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff"/><stop offset="100%" stopColor="#d4ccb8"/>
            </linearGradient>
          </defs>
          <path d="M72 12 L100 34 L128 12 L136 22 L100 50 L64 22Z" fill="#e8e0cc"/>
          <path d="M38 38 L22 100 L40 106 L40 220 L160 220 L160 106 L178 100 L162 38 L128 12 L100 34 L72 12Z" fill={`url(#s${accent})`}/>
          <path d="M38 38 L10 112 L28 120 L48 64Z" fill="#e8e0cc"/>
          <rect x="8" y="110" width="22" height="12" rx="3" fill="#d0c8b4"/>
          <path d="M162 38 L190 112 L172 120 L152 64Z" fill="#d8d0bc"/>
          <rect x="170" y="110" width="22" height="12" rx="3" fill="#c8c0ac"/>
          <rect x="96" y="34" width="8" height="186" fill="#e0d8c4"/>
          {[62,86,110,134,158,182].map(y => (
            <g key={y}><circle cx="100" cy={y} r="5" fill="#c8c0ac"/><circle cx="100" cy={y} r="3" fill="#b8b0a0"/></g>
          ))}
        </svg>
      );
    case "sweater":
      return (
        <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id={`sw${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e74c3c"/><stop offset="100%" stopColor="#7f2618"/>
            </linearGradient>
            <pattern id="kp" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M0 5 Q2.5 0 5 5 Q7.5 10 10 5" stroke="rgba(0,0,0,0.1)" strokeWidth="1" fill="none"/>
            </pattern>
          </defs>
          <path d="M64 10 Q100 5 136 10 L138 34 Q100 28 62 34Z" fill="#a93226"/>
          {[0,5,10,15,20].map(i => <line key={i} x1={64+i*14} y1="10" x2={62+i*14} y2="34" stroke="#922b21" strokeWidth="1.5"/>)}
          <path d="M35 42 L30 210 L170 210 L165 42 L138 32 L100 38 L62 32Z" fill={`url(#sw${accent})`}/>
          <rect x="30" y="10" width="140" height="140" fill="url(#kp)"/>
          <path d="M35 42 L8 135 L28 143 L48 70Z" fill="#d44132"/>
          <path d="M165 42 L192 135 L172 143 L152 70Z" fill="#c0392b"/>
          <rect x="5" y="133" width="26" height="14" rx="5" fill="#922b21"/>
          <rect x="169" y="133" width="26" height="14" rx="5" fill="#7f2618"/>
          <rect x="30" y="196" width="140" height="14" rx="5" fill="#922b21"/>
        </svg>
      );
    case "cargo":
    default:
      return (
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id={`c${accent}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6b8a3a"/><stop offset="100%" stopColor="#2d3a18"/>
            </linearGradient>
          </defs>
          <rect x="20" y="10" width="160" height="22" rx="5" fill="#2d3a18"/>
          <rect x="10" y="14" width="180" height="12" rx="4" fill="#1e2810"/>
          <circle cx="100" cy="20" r="7" fill="#c9a84c"/><circle cx="100" cy="20" r="4" fill="#a07830"/>
          <path d="M20 32 L14 168 L88 168 L100 108 L112 168 L186 168 L180 32Z" fill={`url(#c${accent})`}/>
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
  }
}

// ── Carousel (from hero) ───────────────────────────────────────
const carouselItems: ClothingItem[] = [
  { label: "DENIM JEANS",    color: "#1a3a5c", light: "#2a5a8c", dark: "#0d1f33", svg: <ClothingSVG svgKey="jeans"   accent="j1"/> },
  { label: "LINEN SHIRT",    color: "#f0ebe0", light: "#ffffff", dark: "#c8bfa8", svg: <ClothingSVG svgKey="shirt"   accent="s1"/> },
  { label: "BOMBER JACKET",  color: "#1a1a1a", light: "#3a3a3a", dark: "#000000", svg: <ClothingSVG svgKey="bomber"  accent="b1"/> },
  { label: "KNIT SWEATER",   color: "#c0392b", light: "#e74c3c", dark: "#7f2618", svg: <ClothingSVG svgKey="sweater" accent="sw1"/> },
  { label: "CARGO SHORTS",   color: "#556b2f", light: "#6b8a3a", dark: "#2d3a18", svg: <ClothingSVG svgKey="cargo"   accent="c1"/> },
];

function Carousel(): React.JSX.Element {
  const [active, setActive] = useState<number>(0);
  const [dragging, setDragging] = useState<boolean>(false);
  const startX = useRef<number>(0);
  const total = carouselItems.length;

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % total), 3200);
    return () => clearInterval(t);
  }, [total]);

  const prev = () => setActive(a => (a - 1 + total) % total);
  const next = () => setActive(a => (a + 1) % total);

  const getCardStyle = (i: number): React.CSSProperties => {
    const diff = (i - active + total) % total;
    const pos = diff <= total / 2 ? diff : diff - total;
    const abs = Math.abs(pos);
    if (abs > 2) return { display: "none" };
    return {
      position: "absolute",
      transform: `translateX(calc(-50% + ${pos * 200}px)) scale(${1 - abs * 0.18})`,
      zIndex: 100 - abs * 35,
      opacity: 1 - abs * 0.35,
      transition: dragging ? "none" : "all 0.55s cubic-bezier(0.34,1.2,0.64,1)",
      left: "50%", top: 0,
    };
  };

  return (
    <div className="w-full relative pb-8">
      <div className="relative overflow-visible" style={{ height: "320px" }}
        onMouseDown={e => { setDragging(true); startX.current = e.clientX; }}
        onMouseUp={e => { setDragging(false); const dx = e.clientX - startX.current; if (dx < -40) next(); if (dx > 40) prev(); }}
        onTouchStart={e => { startX.current = e.touches[0].clientX; }}
        onTouchEnd={e => { const dx = e.changedTouches[0].clientX - startX.current; if (dx < -40) next(); if (dx > 40) prev(); }}
      >
        {carouselItems.map((item, i) => (
          <div key={i} style={{ ...getCardStyle(i), width: "200px", cursor: "pointer" }} onClick={() => setActive(i)}>
            <div className="rounded-2xl p-6"
              style={{
                width: "200px",
                background: `linear-gradient(145deg, ${item.light}18, ${item.dark}22)`,
                border: `1px solid ${item.color}28`,
                boxShadow: i === active ? `0 32px 80px ${item.color}30` : "0 8px 32px rgba(0,0,0,0.06)",
              }}
            >
              <div className="flex items-center justify-center" style={{
                height: "190px",
                filter: i === active ? "drop-shadow(0 16px 32px rgba(0,0,0,0.18))" : "none",
                transform: i === active ? "translateY(-6px)" : "translateY(0)",
                transition: "all 0.4s",
              }}>
                {item.svg}
              </div>
              <p className="text-center mt-3 tracking-widest" style={{
                fontFamily: "'Cormorant Garamond', serif", fontSize: "12px",
                color: "#111", opacity: i === active ? 1 : 0.5, transition: "opacity 0.4s",
              }}>
                {item.label}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-2 mt-2">
        {carouselItems.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} className="h-2 rounded-full border-none cursor-pointer transition-all duration-300 p-0"
            style={{ width: i === active ? "24px" : "8px", background: i === active ? "#111" : "#ccc" }}
          />
        ))}
      </div>
      <button onClick={prev} className="absolute left-2 top-32 w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center shadow-md hover:-translate-y-0.5 transition-transform text-xl z-50">‹</button>
      <button onClick={next} className="absolute right-2 top-32 w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center shadow-md hover:-translate-y-0.5 transition-transform text-xl z-50">›</button>
    </div>
  );
}

// ── Collections data ───────────────────────────────────────────
const collections: Collection[] = [
  { id: 1, tag: "OUTERWEAR", name: "The Varsity",    price: "₦32,000", desc: "Heavyweight satin bomber. Gold hardware. Limited 50 units.", aspect: "tall",   accent: "#1a1a1a", svgKey: "bomber"  },
  { id: 2, tag: "DENIM",     name: "Dark Wash",      price: "₦18,000", desc: "Straight-leg dark indigo. Raw hem. Double-stitched seams.", aspect: "wide",   accent: "#1a3a5c", svgKey: "jeans"   },
  { id: 3, tag: "KNITWEAR",  name: "Ribbed Knit",    price: "₦24,000", desc: "Drop shoulder, heavy gauge. Logo embroidery at chest.",      aspect: "square", accent: "#c0392b", svgKey: "sweater" },
  { id: 4, tag: "TOPS",      name: "Classic Linen",  price: "₦12,000", desc: "Camp collar. Breathable linen. For Lagos heat, done right.", aspect: "square", accent: "#c8bfa8", svgKey: "shirt"   },
  { id: 5, tag: "BOTTOMS",   name: "Cargo Series",   price: "₦15,000", desc: "Olive ripstop. Six pockets. Adjustable hem ties.",           aspect: "wide",   accent: "#556b2f", svgKey: "cargo"   },
];

// ── Testimonials ───────────────────────────────────────────────
const testimonials: Testimonial[] = [
  { quote: "The bomber sold out in 48 hours for a reason. Best quality I've seen from a Lagos brand.", author: "Tunde A.",     location: "Victoria Island, Lagos" },
  { quote: "Finally a store that understands Lagos style. Everything fits exactly how it should.",      author: "Kemi O.",      location: "Lekki, Lagos"          },
  { quote: "Bought the cargo shorts and three people asked me where I got them on the same day.",       author: "David E.",     location: "Ikeja, Lagos"          },
  { quote: "The linen shirt is my go-to for everything. Church, meetings, dates — it works every time.", author: "Chidi N.",   location: "Abuja"                 },
];

// ── Scramble words ─────────────────────────────────────────────
const SCRAMBLE_WORDS = ["DENIM JEANS","LINEN SHIRTS","BOMBERS","WIDE TROUSERS","KNIT SWEATERS","CARGO SHORTS"];

// ── WhatsApp icon ──────────────────────────────────────────────
function WAIcon(): React.JSX.Element {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

// ── MAIN LANDING PAGE ──────────────────────────────────────────
export default function ZincLanding(): React.JSX.Element {
  const { display, scrambling } = useScramble(SCRAMBLE_WORDS, 2800);
  const [mounted, setMounted] = useState<boolean>(false);
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Auto-advance testimonials
  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(a => (a + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, []);

  const dm = (cls: string) => `${cls} font-dm`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');

        /* Subtle paper grain */
        .zinc-landing::before {
          content:''; position:fixed; inset:0; pointer-events:none; z-index:0;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
        }
        .font-bebas { font-family:'Bebas Neue',sans-serif; }
        .font-cormorant { font-family:'Cormorant Garamond',Georgia,serif; }
        .font-dm { font-family:'DM Sans',sans-serif; }

        /* Marquee */
        .marquee-track { display:inline-flex; animation:marquee 20s linear infinite; }
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }

        /* Collection card hover */
        .col-card:hover .col-svg { transform:scale(1.05) translateY(-6px); filter:drop-shadow(0 20px 40px rgba(0,0,0,0.15)); }
        .col-card:hover .col-overlay { opacity:1; }
        .col-svg { transition:transform 0.5s ease, filter 0.5s ease; }
        .col-overlay { opacity:0; transition:opacity 0.3s; }

        /* Testimonial dots */
        @keyframes wa-pulse {
          0%,100%{box-shadow:0 0 0 0 rgba(37,211,102,0.4);}
          50%{box-shadow:0 0 0 12px rgba(37,211,102,0);}
        }
        .wa-pulse { animation: wa-pulse 2.5s infinite; }
      `}</style>

      <div className="zinc-landing relative bg-white text-black min-h-screen overflow-x-hidden">

        {/* ════════════════════════════════════════════════
            SECTION 1 — HERO
        ════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col items-center justify-start pt-24 px-6 overflow-hidden">

          {/* Watermark */}
          <motion.p
            className="absolute top-8 right-[-20px] text-zinc-50 pointer-events-none select-none leading-none font-bebas"
            style={{ fontSize: "clamp(100px,22vw,280px)", letterSpacing: "4px" }}
            initial={{ x: 60, opacity: 0 }}
            animate={mounted ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.25,0.1,0.25,1] }}
          >
            ZINC
          </motion.p>

          {/* Season tag */}
          <motion.p
            className="text-[10px] tracking-[5px] uppercase text-zinc-400 mb-6 font-dm relative z-10"
            initial={{ opacity: 0, y: 12 }} animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            SS 2025 — Lagos, Nigeria
          </motion.p>

          {/* Main title */}
          <motion.h1
            className="font-bebas text-center leading-none text-black relative z-10"
            style={{ fontSize: "clamp(80px,15vw,172px)", fontWeight: 900, letterSpacing: "6px", WebkitTextStroke: "1px #111" }}
            initial={{ opacity: 0, y: 32 }} animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            ZINC STORE
          </motion.h1>

          {/* Scramble subtitle */}
          <motion.div
            className="h-14 flex items-center justify-center mb-8 relative z-10"
            initial={{ opacity: 0, y: 16 }} animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p
              className="font-bebas text-center tracking-[6px] transition-colors duration-100"
              style={{
                fontSize: "clamp(28px,4vw,44px)",
                fontWeight: 900,
                color: scrambling ? "#bbb" : "#111",
                WebkitTextStroke: scrambling ? "0px" : "0.5px #111",
                minWidth: "320px",
              }}
            >
              {display}
            </p>
          </motion.div>

          {/* Divider */}
          <motion.div
            className="w-px h-10 bg-gradient-to-b from-transparent via-zinc-300 to-transparent mx-auto mb-7 relative z-10"
            initial={{ scaleY: 0 }} animate={mounted ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          />

          {/* CTA row */}
          <motion.div
            className="flex gap-4 justify-center mb-12 relative z-10"
            initial={{ opacity: 0, y: 16 }} animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <motion.a href="#collections"
              className="bg-black text-white text-[11px] font-light tracking-[3px] uppercase px-9 py-3.5 font-dm"
              whileHover={{ backgroundColor: "#333", y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              Shop Now
            </motion.a>
            <motion.a href="/lookbook"
              className="bg-transparent text-black text-[11px] font-light tracking-[3px] uppercase px-9 py-3.5 border border-zinc-300 font-dm"
              whileHover={{ borderColor: "#111", y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              View Lookbook
            </motion.a>
          </motion.div>

          {/* Carousel */}
          <motion.div
            className="w-full max-w-4xl relative z-10"
            initial={{ opacity: 0, y: 32 }} animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <p className="text-center text-[10px] tracking-[4px] uppercase text-zinc-400 mb-6 font-dm">
              Drag or tap to explore
            </p>
            <Carousel />
          </motion.div>
        </section>

        {/* ════════════════════════════════════════════════
            MARQUEE STRIP
        ════════════════════════════════════════════════ */}
        <div className="bg-black py-4 overflow-hidden my-2">
          <div className="marquee-track">
            {["New Arrivals","SS 2025","Lagos Streetwear","Limited Drops","Premium Quality","Worldwide Shipping",
              "New Arrivals","SS 2025","Lagos Streetwear","Limited Drops","Premium Quality","Worldwide Shipping"].map((t, i) => (
              <span key={i} className="font-bebas text-white text-sm tracking-[4px] px-8">
                {t} <span className="text-zinc-600 mx-2">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════════════
            SECTION 2 — FEATURED COLLECTIONS
        ════════════════════════════════════════════════ */}
        <section id="collections" className="px-8 md:px-16 py-24">
          <Reveal>
            <p className="text-[10px] tracking-[5px] uppercase text-zinc-400 mb-4 font-dm">SS 2025</p>
            <div className="flex items-end justify-between mb-14">
              <h2 className="font-bebas leading-none text-black"
                style={{ fontSize: "clamp(48px,9vw,110px)", letterSpacing: "3px", fontWeight: 900, WebkitTextStroke: "1px #111" }}>
                COLLECTIONS
              </h2>
              <a href="/lookbook"
                className="hidden md:block text-[10px] tracking-[3px] uppercase text-zinc-400 border-b border-zinc-200 hover:text-black hover:border-black transition-colors duration-200 pb-0.5 font-dm">
                View all →
              </a>
            </div>
          </Reveal>

          {/* Bento-style asymmetric grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {collections.map((col, i) => (
              <Reveal key={col.id} delay={i * 0.08}
                className={i === 0 ? "col-span-2 md:col-span-1 md:row-span-2" : ""}>
                <div
                  className="col-card relative overflow-hidden cursor-pointer group"
                  style={{
                    aspectRatio: i === 0 ? "3/4" : col.aspect === "wide" ? "4/3" : "1/1",
                    background: `linear-gradient(145deg, ${col.accent}14, ${col.accent}06)`,
                    border: "0.5px solid #f0f0f0",
                  }}
                >
                  {/* SVG */}
                  <div className="col-svg absolute inset-0 flex items-center justify-center p-8">
                    <ClothingSVG svgKey={col.svgKey} accent={`col${col.id}`} />
                  </div>

                  {/* Info overlay on hover */}
                  <div className="col-overlay absolute inset-0 flex flex-col justify-end p-5"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)" }}>
                    <p className="text-white text-[9px] tracking-[3px] uppercase mb-1 font-dm">{col.tag}</p>
                    <p className="text-white font-cormorant mb-1"
                      style={{ fontSize: "22px", fontStyle: "italic", fontWeight: 300 }}>{col.name}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-zinc-300 text-[10px] font-dm">{col.desc.substring(0, 40)}...</p>
                      <p className="text-white font-bebas text-lg tracking-wide">{col.price}</p>
                    </div>
                  </div>

                  {/* Index */}
                  <p className="absolute top-4 right-4 text-zinc-300 text-[10px] tracking-[2px] font-dm">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="flex justify-center mt-10 md:hidden">
            <a href="/lookbook"
              className="text-[10px] tracking-[3px] uppercase text-black border-b border-black pb-0.5 font-dm">
              View all collections →
            </a>
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            SECTION 3 — ABOUT STRIP
        ════════════════════════════════════════════════ */}
        <section className="bg-black px-8 md:px-16 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Stats */}
          <Reveal direction="left">
            <div className="grid grid-cols-2 gap-px bg-zinc-800">
              {[["500+","Pieces Sold"],["3","Collections"],["100%","Lagos Made"],["4.9★","Avg. Rating"]].map(([v,l]) => (
                <div key={l} className="bg-black px-8 py-10 text-center">
                  <p className="font-bebas text-white mb-2 leading-none"
                    style={{ fontSize: "clamp(36px,5vw,56px)", letterSpacing: "2px" }}>{v}</p>
                  <p className="text-zinc-500 text-[9px] tracking-[3px] uppercase font-dm">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal direction="right" delay={0.1}>
            <p className="text-zinc-500 text-[10px] tracking-[5px] uppercase mb-6 font-dm">Our story</p>
            <p className="font-cormorant text-white mb-6 leading-tight"
              style={{ fontSize: "clamp(28px,4vw,48px)", fontStyle: "italic", fontWeight: 300 }}>
              "Born in Lagos.<br/>Worn worldwide."
            </p>
            <p className="text-zinc-400 leading-relaxed mb-8 font-dm"
              style={{ fontSize: "14px", fontWeight: 300 }}>
              Zinc Store was built for the streets of Lagos — premium quality, limited drops, every piece
              made with intention. We don't do restocks. Once it's gone, it's gone.
            </p>
            <a href="/about"
              className="inline-block text-white text-[10px] tracking-[3px] uppercase border-b border-zinc-600 hover:border-white transition-colors duration-200 pb-0.5 font-dm">
              Read our story →
            </a>
          </Reveal>
        </section>

        {/* ════════════════════════════════════════════════
            MARQUEE 2 — white version
        ════════════════════════════════════════════════ */}
        <div className="border-y border-zinc-100 py-4 overflow-hidden">
          <div className="marquee-track" style={{ animationDirection: "reverse" }}>
            {["The Varsity","Dark Wash Jeans","Ribbed Knit","Classic Linen","Cargo Series","Limited Drops",
              "The Varsity","Dark Wash Jeans","Ribbed Knit","Classic Linen","Cargo Series","Limited Drops"].map((t, i) => (
              <span key={i} className="font-cormorant text-zinc-400 tracking-[2px] px-8"
                style={{ fontSize: "18px", fontStyle: "italic", fontWeight: 300 }}>
                {t} <span className="text-zinc-200 mx-2">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════════════
            SECTION 4 — NEW ARRIVALS
        ════════════════════════════════════════════════ */}
        <section className="px-8 md:px-16 py-24">
          <Reveal>
            <p className="text-[10px] tracking-[5px] uppercase text-zinc-400 mb-4 font-dm">Just dropped</p>
            <h2 className="font-bebas leading-none text-black mb-16"
              style={{ fontSize: "clamp(48px,9vw,110px)", letterSpacing: "3px", fontWeight: 900, WebkitTextStroke: "1px #111" }}>
              NEW ARRIVALS
            </h2>
          </Reveal>

          {/* Horizontal scroll card row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { name: "Lagos Puffer", tag: "OUTERWEAR", price: "₦45,000", svgKey: "bomber", accent: "#1a1a1a", badge: "NEW" },
              { name: "Pleated Wide", tag: "BOTTOMS",   price: "₦22,000", svgKey: "cargo",  accent: "#556b2f", badge: "NEW" },
              { name: "Camp Collar",  tag: "TOPS",      price: "₦14,500", svgKey: "shirt",  accent: "#c8bfa8", badge: "LOW STOCK" },
              { name: "Burgundy Knit",tag: "KNITWEAR",  price: "₦26,000", svgKey: "sweater",accent: "#c0392b", badge: "NEW" },
            ].map((item, i) => (
              <Reveal key={item.name} delay={i * 0.08}>
                <div className="group cursor-pointer">
                  {/* Card image area */}
                  <div className="relative overflow-hidden mb-3"
                    style={{ aspectRatio: "3/4", background: `linear-gradient(145deg, ${item.accent}14, ${item.accent}06)`, border: "0.5px solid #f0f0f0" }}>
                    <div className="absolute inset-0 flex items-center justify-center p-6 group-hover:scale-105 transition-transform duration-500"
                      style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.1))" }}>
                      <ClothingSVG svgKey={item.svgKey} accent={`new${i}`} />
                    </div>
                    {/* Badge */}
                    <span className="absolute top-3 left-3 bg-black text-white text-[8px] tracking-[2px] uppercase px-2 py-1 font-dm">
                      {item.badge}
                    </span>
                    {/* Quick add overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-black text-white text-[9px] tracking-[3px] uppercase py-3 text-center font-dm translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      Quick Add
                    </div>
                  </div>
                  <p className="text-zinc-400 text-[9px] tracking-[2px] uppercase mb-1 font-dm">{item.tag}</p>
                  <p className="text-black font-cormorant mb-1"
                    style={{ fontSize: "18px", fontStyle: "italic", fontWeight: 400 }}>{item.name}</p>
                  <p className="text-black text-sm font-dm" style={{ fontWeight: 500 }}>{item.price}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            SECTION 5 — TESTIMONIALS
        ════════════════════════════════════════════════ */}
        <section className="bg-zinc-50 px-8 md:px-16 py-24 overflow-hidden">
          <Reveal>
            <p className="text-[10px] tracking-[5px] uppercase text-zinc-400 mb-4 font-dm">What people say</p>
            <h2 className="font-bebas leading-none text-black mb-16"
              style={{ fontSize: "clamp(48px,9vw,110px)", letterSpacing: "3px", fontWeight: 900 }}>
              REVIEWS
            </h2>
          </Reveal>

          {/* Animated testimonial */}
          <div className="max-w-3xl mx-auto text-center">
            <AnimatePresence mode="wait">
              <motion.div key={activeTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <p className="font-cormorant text-black mb-8 leading-tight"
                  style={{ fontSize: "clamp(24px,4vw,40px)", fontStyle: "italic", fontWeight: 300 }}>
                  "{testimonials[activeTestimonial].quote}"
                </p>
                <p className="text-black font-cormorant mb-1"
                  style={{ fontSize: "16px", fontWeight: 400 }}>
                  — {testimonials[activeTestimonial].author}
                </p>
                <p className="text-zinc-400 text-[10px] tracking-[3px] uppercase font-dm">
                  {testimonials[activeTestimonial].location}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-10">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setActiveTestimonial(i)}
                  className="h-1.5 rounded-full transition-all duration-300 border-none cursor-pointer p-0"
                  style={{ width: i === activeTestimonial ? "28px" : "8px", background: i === activeTestimonial ? "#111" : "#ccc" }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            SECTION 6 — MINI CONTACT STRIP
            (shorter than full /contact page — just a
             quick reach-out with WhatsApp + form link)
        ════════════════════════════════════════════════ */}
        <section className="px-8 md:px-16 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-start border-t border-zinc-100">

          {/* Left — brief copy */}
          <Reveal direction="left">
            <p className="text-[10px] tracking-[5px] uppercase text-zinc-400 mb-6 font-dm">Get in touch</p>
            <h2 className="font-bebas leading-none text-black mb-6"
              style={{ fontSize: "clamp(48px,8vw,96px)", letterSpacing: "3px", fontWeight: 900, WebkitTextStroke: "1px #111" }}>
              TALK TO US
            </h2>
            <p className="font-cormorant text-zinc-500 mb-8 leading-relaxed"
              style={{ fontSize: "22px", fontStyle: "italic", fontWeight: 300 }}>
              Questions about sizing, availability, or a bulk order? We reply fast.
            </p>

            {/* Contact details — minimal 3 items only */}
            <div className="space-y-4 mb-8">
              {[
                { label: "WhatsApp", value: "+234 800 000 0000", href: "https://wa.me/2348000000000" },
                { label: "Instagram", value: "@zincstore", href: "https://instagram.com/zincstore" },
                { label: "Location", value: "Yaba, Lagos, Nigeria" },
              ].map(d => (
                <div key={d.label} className="flex items-center justify-between py-3 border-b border-zinc-100">
                  <p className="text-zinc-400 text-[9px] tracking-[3px] uppercase font-dm">{d.label}</p>
                  {d.href ? (
                    <a href={d.href} target="_blank" rel="noopener noreferrer"
                      className="font-cormorant text-black hover:text-zinc-500 transition-colors duration-200"
                      style={{ fontSize: "17px", fontStyle: "italic" }}>{d.value}</a>
                  ) : (
                    <p className="font-cormorant text-black" style={{ fontSize: "17px", fontStyle: "italic" }}>{d.value}</p>
                  )}
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/2348000000000"
              target="_blank" rel="noopener noreferrer"
              className="wa-pulse inline-flex items-center gap-3 bg-[#25D366] text-white text-[11px] tracking-[2px] uppercase px-7 py-4 font-dm"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
            >
              <WAIcon /> Chat on WhatsApp
            </motion.a>
          </Reveal>

          {/* Right — quick form (name + message only, no FAQ) */}
          <Reveal direction="right" delay={0.1}>
            <p className="text-[10px] tracking-[5px] uppercase text-zinc-400 mb-6 font-dm">Or send a message</p>
            <QuickContactForm />

            {/* Link to full contact page */}
            <p className="text-zinc-400 text-[10px] tracking-[2px] uppercase mt-4 font-dm">
              Need more options?{" "}
              <a href="/contact" className="text-black border-b border-black hover:text-zinc-500 transition-colors duration-200">
                Visit our full contact page →
              </a>
            </p>
          </Reveal>
        </section>

      
      </div>
    </>
  );
}

// ── Quick contact form — for homepage only ─────────────────────
// Simpler than the full /contact page — just name + message + submit
function QuickContactForm(): React.JSX.Element {
  const [form, setForm] = useState({ name: "", message: "" });
  const [sent, setSent] = useState<boolean>(false);
  const [sending, setSending] = useState<boolean>(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setSending(true);
    await new Promise(r => setTimeout(r, 1400));
    setSent(true);
    setSending(false);
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "14px",
    fontWeight: 300,
    background: "white",
    color: "#111",
    borderColor: focused === field ? "#111" : "#e5e5e5",
  });

  if (sent) {
    return (
      <motion.div
        className="border border-zinc-100 p-8 text-center"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-cormorant text-black mb-2"
          style={{ fontSize: "28px", fontStyle: "italic", fontWeight: 300 }}>Message sent.</p>
        <p className="text-zinc-400 text-sm font-dm" style={{ fontWeight: 300 }}>
          We'll reply within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div className="flex flex-col gap-2">
        <label className="text-[9px] tracking-[3px] uppercase text-zinc-400 font-dm">Your name</label>
        <input
          type="text" required value={form.name}
          onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
          onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
          placeholder="John Doe"
          className="py-4 px-4 border transition-colors duration-200"
          style={inputStyle("name")}
        />
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2">
        <label className="text-[9px] tracking-[3px] uppercase text-zinc-400 font-dm">Message</label>
        <textarea
          required rows={4} value={form.message}
          onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
          onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
          placeholder="What do you need to know?"
          className="py-4 px-4 border transition-colors duration-200 resize-none"
          style={inputStyle("message")}
        />
      </div>

      {/* Submit */}
      <motion.button
        type="submit" disabled={sending}
        className="w-full bg-black text-white text-[11px] tracking-[3px] uppercase py-4 font-dm disabled:opacity-50"
        whileHover={{ backgroundColor: "#333" }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {sending ? "Sending..." : "Send Message →"}
      </motion.button>
    </form>
  );
}