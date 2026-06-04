// ─────────────────────────────────────────────────────────────
// lib/utils.ts
// Shared utility helpers used across the entire app
// ─────────────────────────────────────────────────────────────

// ── Format Naira ───────────────────────────────────────────────
// Always use this — never inline toLocaleString in components
// fmt(18000) → "₦18,000"
export const fmt = (amount: number): string =>
  `₦${amount.toLocaleString("en-NG")}`;

// ── Naira → Kobo (for Paystack) ────────────────────────────────
// Paystack accepts amounts in kobo (smallest unit)
// toKobo(18000) → 1800000
export const toKobo = (naira: number): number => naira * 100;

// ── Kobo → Naira ──────────────────────────────────────────────
export const toNaira = (kobo: number): number => kobo / 100;

// ── Classname merger ───────────────────────────────────────────
// Simple cn() — merge Tailwind classes without clsx dependency
// cn("px-4", condition && "bg-black") → "px-4 bg-black"
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

// ── Generate Paystack reference ────────────────────────────────
// Unique reference per transaction e.g. "ZINC-1719847362-a3f2"
export const generateRef = (): string => {
  const ts = Date.now();
  const rand = Math.random().toString(36).substring(2, 6);
  return `ZINC-${ts}-${rand}`;
};

// ── Truncate text ──────────────────────────────────────────────
// truncate("A very long description here", 40) → "A very long description here..."
export const truncate = (text: string, max: number): string =>
  text.length > max ? `${text.slice(0, max)}...` : text;

// ── Pad number to 2 digits ─────────────────────────────────────
// pad(3) → "03"
export const pad = (n: number): string => String(n).padStart(2, "0");