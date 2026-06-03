"use client";

// ─────────────────────────────────────────────────────────────
// ZincContact.tsx — Zinc Store Contact page
// Animations: motion.dev accordion + scroll reveals
// ─────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useAnimation,
} from "motion/react";
import { useRef } from "react";

// ── Types ─────────────────────────────────────────────────────
interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactDetail {
  label: string;
  value: string;
  href?: string;
}

type SubmitStatus = "idle" | "sending" | "sent";

// ── Data ──────────────────────────────────────────────────────
const contactDetails: ContactDetail[] = [
  { label: "Location",  value: "Yaba, Lagos, Nigeria" },
  { label: "WhatsApp",  value: "+234 800 000 0000",  href: "https://wa.me/2348000000000" },
  { label: "Instagram", value: "@zincstore",          href: "https://instagram.com/zincstore" },
  { label: "TikTok",    value: "@zincstore",          href: "https://tiktok.com/@zincstore" },
  { label: "Email",     value: "hello@zincstore.ng",  href: "mailto:hello@zincstore.ng" },
  { label: "Hours",     value: "Mon – Sat, 9am – 7pm WAT" },
];

const faqs = [
  { q: "Do you ship outside Lagos?",       a: "Yes — we ship nationwide across Nigeria and internationally. Shipping rates are calculated at checkout." },
  { q: "Can I return or exchange an item?", a: "We accept exchanges within 7 days of delivery for unworn items with tags attached. No returns on sale items." },
  { q: "How do I know my size?",           a: "Each product page has a detailed size guide. When in doubt, DM us on WhatsApp and we'll help you pick the right fit." },
  { q: "Do you do custom or bulk orders?", a: "Yes — reach out via the form or WhatsApp for custom embroidery, bulk corporate orders, and event merch." },
];

// ── Reusable scroll-reveal wrapper using motion.dev ───────────
// Fades + slides up when the element enters the viewport
function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  // once:true so the animation only fires the first time
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ── Contact detail row — slides in from the left on scroll ────
function DetailRow({
  item,
  index,
}: {
  item: ContactDetail;
  index: number;
}): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      className="flex items-center justify-between py-5"
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07, ease: "easeOut" }}
    >
      <p className="text-zinc-400 text-[10px] tracking-[3px] uppercase"
         style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {item.label}
      </p>
      {item.href ? (
        <a href={item.href} target="_blank" rel="noopener noreferrer"
           className="text-black hover:text-zinc-500 transition-colors duration-200"
           style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontStyle: "italic" }}>
          {item.value}
        </a>
      ) : (
        <p className="text-black"
           style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontStyle: "italic" }}>
          {item.value}
        </p>
      )}
    </motion.div>
  );
}


// ── WhatsApp icon ─────────────────────────────────────────────
function WAIcon(): React.JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ── Main component ────────────────────────────────────────────
export default function Contact(): React.JSX.Element {
  const [mounted, setMounted] = useState<boolean>(false);
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ): void => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Simulated submit — replace with real API/email handler
  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1600));
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputBase: React.CSSProperties = {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "14px",
    fontWeight: 300,
    background: "white",
    color: "#111",
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400;1,600&family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');
        .zinc-contact::before {
          content:'';position:fixed;inset:0;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
          pointer-events:none;z-index:0;
        }
        .zinc-input:focus { outline:none; border-color:#111 !important; }
        .zinc-input::placeholder { color:#bbb; }
        @keyframes wa-pulse {
          0%,100% { box-shadow:0 0 0 0 rgba(37,211,102,0.3); }
          50%      { box-shadow:0 0 0 10px rgba(37,211,102,0); }
        }
        .wa-btn { animation: wa-pulse 2.5s infinite; }
      `}</style>

      <div className="zinc-contact relative bg-white text-black min-h-screen overflow-x-hidden">

        {/* ── HERO HEADER ─────────────────────────────────── */}
        <header className="pt-32 pb-0 px-8 md:px-16 relative overflow-hidden">

          {/* Watermark — slides in from right */}
          <motion.p
            className="absolute top-14 right-0 text-zinc-50 pointer-events-none select-none leading-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(100px,20vw,260px)", letterSpacing: "3px" }}
            initial={{ x: 80, opacity: 0 }}
            animate={mounted ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            TALK
          </motion.p>

          {/* Tag line */}
          <motion.p
            className="text-[10px] tracking-[6px] uppercase text-zinc-400 mb-8 relative z-10"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            initial={{ opacity: 0, y: 16 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Get in touch
          </motion.p>

          {/* LET'S + talk. staggered headline */}
          <div className="relative z-10 mb-12">
            <motion.h1
              className="leading-none text-black"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(64px,12vw,150px)", letterSpacing: "4px", fontWeight: 900, WebkitTextStroke: "1px #111" }}
              initial={{ opacity: 0, y: 32 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              LET&apos;S
            </motion.h1>
            <motion.h1
              className="leading-none"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(60px,11vw,140px)", fontStyle: "italic", fontWeight: 300, color: "#555", letterSpacing: "2px" }}
              initial={{ opacity: 0, y: 32 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.32 }}
            >
              talk.
            </motion.h1>
          </div>

          <motion.div
            className="w-full h-px bg-zinc-100 relative z-10"
            initial={{ scaleX: 0, transformOrigin: "left" }}
            animate={mounted ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }}
          />
        </header>

        {/* ── MAIN SPLIT ──────────────────────────────────── */}
        <section className="px-8 md:px-16 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT — details + WhatsApp */}
          <div className="space-y-12">
            <div className="divide-y divide-zinc-100">
              {contactDetails.map((d, i) => (
                <DetailRow key={d.label} item={d} index={i} />
              ))}
            </div>

            {/* WhatsApp card */}
            <ScrollReveal delay={0.1}>
              <motion.div
                className="border border-zinc-100 p-8"
                whileHover={{ borderColor: "#25D366", transition: { duration: 0.3 } }}
              >
                <p className="text-[10px] tracking-[4px] uppercase text-zinc-400 mb-4"
                   style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Fastest response
                </p>
                <p className="text-black mb-6"
                   style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontStyle: "italic", fontWeight: 300, lineHeight: 1.5 }}>
                  Need a quick answer? DM us on WhatsApp — we typically reply within 30 minutes.
                </p>
                <motion.a
                  href="https://wa.me/2348000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wa-btn inline-flex items-center gap-3 bg-[#25D366] text-white text-[11px] tracking-[2px] uppercase px-7 py-4"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                >
                  <WAIcon /> Chat on WhatsApp
                </motion.a>
              </motion.div>
            </ScrollReveal>
          </div>

          {/* RIGHT — form */}
          <ScrollReveal delay={0.12}>
            <p className="text-[10px] tracking-[5px] uppercase text-zinc-400 mb-8"
               style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Send a message
            </p>

            <AnimatePresence mode="wait">
              {status === "sent" ? (
                // ── Success state ──
                <motion.div
                  key="success"
                  className="border border-zinc-100 p-10 text-center"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="text-black mb-3"
                     style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontStyle: "italic", fontWeight: 300 }}>
                    Message sent.
                  </p>
                  <p className="text-zinc-400 text-sm mb-8"
                     style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
                    We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-[10px] tracking-[3px] uppercase text-zinc-400 border-b border-zinc-200 hover:text-black hover:border-black transition-colors duration-200"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                // ── Contact form ──
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(["name", "email"] as const).map((field) => (
                      <div key={field} className="flex flex-col gap-2">
                        <label className="text-[9px] tracking-[3px] uppercase text-zinc-400"
                               style={{ fontFamily: "'DM Sans', sans-serif" }}>
                          {field}
                        </label>
                        <input
                          type={field === "email" ? "email" : "text"}
                          name={field}
                          required
                          value={form[field]}
                          onChange={handleChange}
                          onFocus={() => setFocusedField(field)}
                          onBlur={() => setFocusedField(null)}
                          placeholder={field === "name" ? "John Doe" : "john@example.com"}
                          className="zinc-input py-4 px-4 border transition-colors duration-200"
                          style={{ ...inputBase, borderColor: focusedField === field ? "#111" : "#e5e5e5" }}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] tracking-[3px] uppercase text-zinc-400"
                           style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Subject
                    </label>
                    <select
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("subject")}
                      onBlur={() => setFocusedField(null)}
                      className="zinc-input py-4 px-4 border transition-colors duration-200 appearance-none"
                      style={{ ...inputBase, borderColor: focusedField === "subject" ? "#111" : "#e5e5e5" }}
                    >
                      <option value="" disabled>Select a subject</option>
                      <option>Order enquiry</option>
                      <option>Sizing & fit</option>
                      <option>Returns & exchanges</option>
                      <option>Custom / bulk order</option>
                      <option>Collaboration</option>
                      <option>Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] tracking-[3px] uppercase text-zinc-400"
                           style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Tell us what you need..."
                      className="zinc-input py-4 px-4 border transition-colors duration-200 resize-none"
                      style={{ ...inputBase, borderColor: focusedField === "message" ? "#111" : "#e5e5e5" }}
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-black text-white text-[11px] tracking-[3px] uppercase py-5 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    whileHover={{ backgroundColor: "#333" }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    {status === "sending" ? "Sending..." : "Send Message →"}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </ScrollReveal>
        </section>

    

      </div>
    </>
  );
}