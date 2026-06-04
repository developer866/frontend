"use client";

// ─────────────────────────────────────────────────────────────
// components/ui/ScrollReveal.tsx
// Reusable scroll-triggered reveal wrapper using motion/react.
// Wraps any content and animates it in when it enters viewport.
// Used across ZincAbout, ZincContact, ZincLookbook, ZincLanding.
//
// Usage:
//   <ScrollReveal delay={0.1} direction="left">
//     <p>This fades in from the left</p>
//   </ScrollReveal>
// ─────────────────────────────────────────────────────────────

import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;                          // seconds before animation starts
  direction?: "up" | "left" | "right";    // which axis to slide from
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: ScrollRevealProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);

  // Fires once when element enters viewport, then never again
  const inView = useInView(ref, { once: true, margin: "-60px" });

  // Starting position based on direction
  const initial =
    direction === "left"  ? { opacity: 0, x: -32, y: 0 }
    : direction === "right" ? { opacity: 0, x: 32,  y: 0 }
    : { opacity: 0, x: 0, y: 28 };   // default: up

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </motion.div>
  );
}