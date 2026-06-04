// ─────────────────────────────────────────────────────────────
// hooks/useScramble.ts
// Matrix-style text scramble effect.
// Cycles through an array of words, revealing each character
// one by one with random noise in front of the cursor.
//
// Usage:
//   const { display, scrambling } = useScramble(["JEANS", "SHIRTS"], 2800);
//   <p style={{ color: scrambling ? "#bbb" : "#111" }}>{display}</p>
// ─────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";

// Character pool used for the noise effect
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#&";

interface UseScrambleReturn {
  display: string;     // current text to render
  scrambling: boolean; // true while the animation is in progress
}

export function useScramble(
  words: string[],
  interval: number = 2800   // ms between each word change
): UseScrambleReturn {
  const [display, setDisplay] = useState<string>(words[0]);
  const [scrambling, setScrambling] = useState<boolean>(false);
  const wordIdx = useRef<number>(0);
  const frameRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const cycle = (): void => {
      // Advance to next word (wraps around)
      wordIdx.current = (wordIdx.current + 1) % words.length;
      const target = words[wordIdx.current];
      let iter = 0;
      setScrambling(true);

      // Clear any running frame loop before starting a new one
      if (frameRef.current) clearInterval(frameRef.current);

      // Each tick: reveal chars up to `iter`, fill rest with noise
      frameRef.current = setInterval(() => {
        setDisplay(
          target
            .split("")
            .map((ch: string, i: number) =>
              i < iter
                ? ch  // already revealed
                : CHARS[Math.floor(Math.random() * CHARS.length)]  // noise
            )
            .join("")
        );
        iter += 0.35;  // fractional so it feels smooth not jumpy

        if (iter >= target.length + 1) {
          if (frameRef.current) clearInterval(frameRef.current);
          setDisplay(target);
          setScrambling(false);
        }
      }, 28);
    };

    const t = setInterval(cycle, interval);
    return () => {
      clearInterval(t);
      if (frameRef.current) clearInterval(frameRef.current);
    };
  }, [words, interval]);

  return { display, scrambling };
}