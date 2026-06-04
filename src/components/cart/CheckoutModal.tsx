"use client";

// ─────────────────────────────────────────────────────────────
// components/cart/CheckoutModal.tsx
// Two-step checkout modal:
//   Step 1 — Customer details (name, email, phone, address)
//   Step 2 — Order review + Paystack payment
// On success shows order confirmation and clears the cart.
// ─────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "@/context/CartContext";
import { fmt } from "@/lib/utils";
import { NG_STATES } from "@/data/products";
import type { CheckoutForm } from "@/types";

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

type Step = "details" | "review" | "processing" | "done";

export function CheckoutModal({ open, onClose }: CheckoutModalProps): React.JSX.Element {
  const { items, total, clear } = useCart();
  const [step, setStep] = useState<Step>("details");
  const [focused, setFocused] = useState<string | null>(null);
  const [form, setForm] = useState<CheckoutForm>({
    email: "", firstName: "", lastName: "",
    phone: "", address: "", city: "", state: "",
  });

  // Reset form step when modal closes (after animation completes)
  useEffect(() => {
    if (!open) { setTimeout(() => setStep("details"), 400); }
  }, [open]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // All fields must be non-empty to proceed
  const isValid = Object.values(form).every(v => v.trim() !== "");

  // ── Paystack integration point ─────────────────────────────
  // Currently simulated. To go live:
  //  1. POST to /api/orders with { form, items, total }
  //  2. Backend initialises Paystack transaction → returns auth_url
  //  3. Redirect user or open Paystack popup
  //  4. On callback, POST to /api/paystack/verify with reference
  //  5. If verified → mark order paid, send confirmation email
  const handlePaystack = async (): Promise<void> => {
    setStep("processing");
    await new Promise(r => setTimeout(r, 2200));   // ← replace with real API call
    setStep("done");
    clear();
  };

  // Shared input base style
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
              {/* ── Header ── */}
              <div className="flex items-center justify-between px-7 py-5 border-b border-zinc-100">
                <div>
                  <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px", letterSpacing: "3px" }}>
                    {step === "done" ? "ORDER PLACED" : "CHECKOUT"}
                  </p>
                  {step === "details" && (
                    <p className="text-zinc-400 text-[9px] tracking-[3px] uppercase mt-0.5"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Step 1 of 2 — Your details
                    </p>
                  )}
                  {step === "review" && (
                    <p className="text-zinc-400 text-[9px] tracking-[3px] uppercase mt-0.5"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Step 2 of 2 — Review & pay
                    </p>
                  )}
                </div>
                {step !== "processing" && (
                  <button
                    onClick={onClose}
                    className="w-9 h-9 flex items-center justify-center border border-zinc-200 text-zinc-400 hover:text-black hover:border-black transition-colors text-lg"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* ── Scrollable body ── */}
              <div className="overflow-y-auto flex-1 px-7 py-6">

                {/* Step 1 — Details form */}
                {step === "details" && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>First name</label>
                        <input name="firstName" required value={form.firstName} onChange={handleChange}
                          onFocus={() => setFocused("firstName")} onBlur={() => setFocused(null)}
                          placeholder="John" className={inputCls} style={inputStyle("firstName")} />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>Last name</label>
                        <input name="lastName" required value={form.lastName} onChange={handleChange}
                          onFocus={() => setFocused("lastName")} onBlur={() => setFocused(null)}
                          placeholder="Doe" className={inputCls} style={inputStyle("lastName")} />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5 mb-4">
                      <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>Email address</label>
                      <input type="email" name="email" required value={form.email} onChange={handleChange}
                        onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                        placeholder="john@example.com" className={inputCls} style={inputStyle("email")} />
                    </div>
                    <div className="flex flex-col gap-1.5 mb-4">
                      <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>Phone number</label>
                      <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                        onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
                        placeholder="+234 800 000 0000" className={inputCls} style={inputStyle("phone")} />
                    </div>
                    <div className="flex flex-col gap-1.5 mb-4">
                      <label className="text-[9px] tracking-[3px] uppercase text-zinc-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>Delivery address</label>
                      <input name="address" required value={form.address} onChange={handleChange}
                        onFocus={() => setFocused("address")} onBlur={() => setFocused(null)}
                        placeholder="12 Bode Thomas St." className={inputCls} style={inputStyle("address")} />
                    </div>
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

                {/* Step 2 — Review */}
                {step === "review" && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                    {/* Delivery summary */}
                    <div className="bg-zinc-50 p-4 mb-6 border border-zinc-100">
                      <p className="text-[9px] tracking-[3px] uppercase text-zinc-400 mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>Delivering to</p>
                      <p className="text-black text-sm font-medium mb-0.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>{form.firstName} {form.lastName}</p>
                      <p className="text-zinc-500 text-sm" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>{form.address}, {form.city}, {form.state}</p>
                      <p className="text-zinc-500 text-sm" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>{form.email} · {form.phone}</p>
                    </div>
                    {/* Items */}
                    <p className="text-[9px] tracking-[3px] uppercase text-zinc-400 mb-3" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Order summary ({items.length} item{items.length !== 1 ? "s" : ""})
                    </p>
                    <div className="space-y-3 mb-6">
                      {items.map(item => (
                        <div key={`${item.product.id}-${item.size}`}
                          className="flex items-center justify-between py-3 border-b border-zinc-100">
                          <div>
                            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "16px" }} className="text-black">{item.product.name}</p>
                            <p className="text-zinc-400 text-[10px] tracking-wide" style={{ fontFamily: "'DM Sans', sans-serif" }}>Size {item.size} · Qty {item.qty}</p>
                          </div>
                          <p className="text-black text-sm font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>{fmt(item.product.price * item.qty)}</p>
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
                    <div className="flex items-center gap-2 mt-4 p-3 bg-zinc-50 border border-zinc-100">
                      <span className="text-lg">🔒</span>
                      <p className="text-zinc-500 text-[10px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        Secured by Paystack. You&apos;ll be redirected to complete payment.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Processing spinner */}
                {step === "processing" && (
                  <motion.div className="flex flex-col items-center justify-center py-16 gap-6"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                    <motion.div
                      className="w-12 h-12 border-2 border-zinc-200 border-t-black rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                    />
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontStyle: "italic" }}>Processing payment...</p>
                    <p className="text-zinc-400 text-sm text-center" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>Please don&apos;t close this window</p>
                  </motion.div>
                )}

                {/* Order confirmed */}
                {step === "done" && (
                  <motion.div className="flex flex-col items-center justify-center py-12 gap-5 text-center"
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                    <motion.div
                      className="w-16 h-16 bg-black flex items-center justify-center text-white text-2xl"
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
                    >✓</motion.div>
                    <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "28px", letterSpacing: "4px" }}>ORDER CONFIRMED</p>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontStyle: "italic", color: "#555" }}>Thank you, {form.firstName}!</p>
                    <p className="text-zinc-400 text-sm max-w-xs" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, lineHeight: 1.7 }}>
                      Your order has been received. We&apos;ll send a confirmation to <strong>{form.email}</strong> and reach out via WhatsApp when it ships.
                    </p>
                    <button onClick={onClose}
                      className="mt-4 bg-black text-white text-[10px] tracking-[3px] uppercase px-8 py-3"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Continue Shopping
                    </button>
                  </motion.div>
                )}
              </div>

              {/* ── Footer actions ── */}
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