"use client";

// ─────────────────────────────────────────────────────────────
// components/ui/Carousel.tsx
// Draggable 3D fan carousel for clothing items.
// Auto-rotates every 3.2s, supports mouse drag + touch swipe.
// Used in ZincHero and ZincLanding.
//
// Usage:
//   <Carousel items={carouselItems} />
// ─────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";

export interface CarouselItem {
  label: string;
  color: string;   // dominant colour for card glow
  light: string;   // lighter shade for gradient
  dark: string;    // darker shade for gradient
  svg: React.ReactNode;
}

interface CarouselProps {
  items: CarouselItem[];
  autoInterval?: number;   // ms between auto-advances (default 3200)
}

export function Carousel({ items, autoInterval = 3200 }: CarouselProps): React.JSX.Element {
  const [active, setActive] = useState<number>(0);
  const [dragging, setDragging] = useState<boolean>(false);
  const startX = useRef<number>(0);
  const total = items.length;

  // Auto-advance on a timer
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % total), autoInterval);
    return () => clearInterval(t);
  }, [total, autoInterval]);

  const prev = (): void => setActive(a => (a - 1 + total) % total);
  const next = (): void => setActive(a => (a + 1) % total);

  // Calculate 3D fan position for each card relative to active index
  const getCardStyle = (i: number): React.CSSProperties => {
    const diff = (i - active + total) % total;
    const pos = diff <= total / 2 ? diff : diff - total;
    const abs = Math.abs(pos);

    // Hide cards that are too far from center (more than 2 positions away)
    if (abs > 2) return { display: "none" };

    return {
      position: "absolute",
      transform: `translateX(calc(-50% + ${pos * 200}px)) scale(${1 - abs * 0.18})`,
      zIndex: 100 - abs * 35,
      opacity: 1 - abs * 0.35,
      transition: dragging ? "none" : "all 0.55s cubic-bezier(0.34,1.2,0.64,1)",
      left: "50%",
      top: 0,
    };
  };

  return (
    <div className="w-full relative pb-8">

      {/* 3D fan track */}
      <div
        className="relative overflow-visible"
        style={{ height: "320px" }}
        onMouseDown={e => { setDragging(true); startX.current = e.clientX; }}
        onMouseUp={e => {
          setDragging(false);
          const dx = e.clientX - startX.current;
          if (dx < -40) next();
          if (dx > 40) prev();
        }}
        onTouchStart={e => { startX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          const dx = e.changedTouches[0].clientX - startX.current;
          if (dx < -40) next();
          if (dx > 40) prev();
        }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            style={{ ...getCardStyle(i), width: "200px", cursor: "pointer" }}
            onClick={() => setActive(i)}
          >
            <div
              className="rounded-2xl p-6"
              style={{
                width: "200px",
                background: `linear-gradient(145deg, ${item.light}18, ${item.dark}22)`,
                border: `1px solid ${item.color}28`,
                boxShadow: i === active
                  ? `0 32px 80px ${item.color}30, 0 8px 24px rgba(0,0,0,0.1)`
                  : "0 8px 32px rgba(0,0,0,0.06)",
                transition: "box-shadow 0.4s",
              }}
            >
              {/* SVG illustration — lifts when active */}
              <div
                className="flex items-center justify-center"
                style={{
                  height: "190px",
                  filter: i === active ? "drop-shadow(0 16px 32px rgba(0,0,0,0.18))" : "none",
                  transform: i === active ? "translateY(-6px)" : "translateY(0)",
                  transition: "filter 0.4s, transform 0.4s",
                }}
              >
                {item.svg}
              </div>

              {/* Item label */}
              <p
                className="text-center mt-3 tracking-widest"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "12px",
                  color: "#111",
                  opacity: i === active ? 1 : 0.5,
                  transition: "opacity 0.4s",
                }}
              >
                {item.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="h-2 rounded-full border-none cursor-pointer transition-all duration-300 p-0"
            style={{
              width: i === active ? "24px" : "8px",
              background: i === active ? "#111" : "#ccc",
            }}
            aria-label={`Go to item ${i + 1}`}
          />
        ))}
      </div>

      {/* Prev / next arrows */}
      <button
        onClick={prev}
        className="absolute left-2 top-32 w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center shadow-md hover:-translate-y-0.5 transition-transform text-xl z-50"
        aria-label="Previous"
      >‹</button>
      <button
        onClick={next}
        className="absolute right-2 top-32 w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center shadow-md hover:-translate-y-0.5 transition-transform text-xl z-50"
        aria-label="Next"
      >›</button>
    </div>
  );
}