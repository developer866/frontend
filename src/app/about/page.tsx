"use client";

// ─────────────────────────────────────────────────────────────
// ZincAbout.tsx — Zinc Store About page
// Style: Clean editorial white/black — newspaper column
// layout, oversized pull quotes, staggered entrance
// ─────────────────────────────────────────────────────────────

import { useEffect, useState, useRef } from "react";

// ── Types ─────────────────────────────────────────────────────
interface Stat {
  value: string;
  label: string;
}

interface Value {
  number: string;
  title: string;
  body: string;
}

interface TeamMember {
  initials: string;
  name: string;
  role: string;
}

// ── Data ──────────────────────────────────────────────────────

const stats: Stat[] = [
  { value: "500+", label: "Pieces Sold" },
  { value: "3", label: "Collections" },
  { value: "100%", label: "Lagos Made" },
  { value: "4.9★", label: "Avg. Rating" },
];

const brandValues: Value[] = [
  {
    number: "01",
    title: "Quality First",
    body: "Every garment passes through a 12-point quality check before it reaches you. We source premium fabrics and work exclusively with skilled Lagos tailors.",
  },
  {
    number: "02",
    title: "Limited Drops",
    body: "We never mass-produce. Each collection is a limited run — once it's gone, it's gone. That's what makes every Zinc piece special.",
  },
  {
    number: "03",
    title: "Lagos Identity",
    body: "Rooted in Lagos culture, designed for the world. Our cuts, colours, and fabrics are inspired by the energy of the city we call home.",
  },
  {
    number: "04",
    title: "Sustainability",
    body: "Slow fashion over fast fashion. We produce in small batches to minimise waste and ensure every piece is made with intention.",
  },
];

const team: TeamMember[] = [
  { initials: "AO", name: "Ayeni Opeyemi", role: "Founder & Creative Director" },
  { initials: "TK", name: "Tunde Kareem", role: "Head of Production" },
  { initials: "NB", name: "Nike Bello", role: "Brand & Marketing" },
];

// ── Scroll reveal hook ────────────────────────────────────────
function useReveal(threshold: number = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ── Reveal wrapper component ──────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}): React.JSX.Element {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ${delay}s, transform 0.7s ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────
export default function About(): React.JSX.Element {
  const [mounted, setMounted] = useState<boolean>(false);

  // Entrance animation trigger
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');

        /* Grain overlay */
        .zinc-about::before {
          content: '';
          position: fixed; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
          pointer-events: none; z-index: 0;
        }

        /* Team avatar hover */
        .team-card:hover .team-initials {
          background: #111;
          color: #fff;
        }
      `}</style>

      <div className="zinc-about relative bg-white text-black min-h-screen overflow-x-hidden">

        {/* ── HERO HEADER ─────────────────────────────────── */}
        <header className="pt-32 pb-0 px-8 md:px-16 relative overflow-hidden">

          {/* Large background watermark */}
          <p
            className="absolute top-16 right-0 text-zinc-50 pointer-events-none select-none leading-none"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(120px, 22vw, 280px)",
              letterSpacing: "4px",
            }}
          >
            ZINC
          </p>

          {/* Season label */}
          <p
            className={`
              text-[10px] tracking-[6px] uppercase text-zinc-400 mb-8 relative z-10
              transition-all duration-700 delay-100
              ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Est. Lagos — 2023
          </p>

          {/* Headline — two lines with serif/sans mix */}
          <div
            className={`
              relative z-10 mb-12
              transition-all duration-700 delay-200
              ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
          >
            <h1
              className="leading-none text-black"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(64px, 12vw, 150px)",
                letterSpacing: "3px",
                fontWeight: 900,
                WebkitTextStroke: "1px #111",
              }}
            >
              OUR
            </h1>
            <h1
              className="leading-none"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(60px, 11vw, 140px)",
                fontStyle: "italic",
                fontWeight: 300,
                color: "#555",
                letterSpacing: "2px",
              }}
            >
              story.
            </h1>
          </div>

          {/* Horizontal rule */}
          <div
            className={`
              w-full h-px bg-zinc-100 relative z-10
              transition-all duration-700 delay-300
              ${mounted ? "opacity-100" : "opacity-0"}
            `}
          />
        </header>

        {/* ── STORY SECTION — two-column editorial ────────── */}
        <section className="px-8 md:px-16 py-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

          {/* Pull quote — left */}
          <Reveal>
            <p
              className="leading-tight text-black mb-8"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(28px, 4vw, 48px)",
                fontStyle: "italic",
                fontWeight: 300,
                letterSpacing: "1px",
              }}
            >
              We don't make clothes.<br />
              We make <span style={{ fontWeight: 600 }}>statements.</span>"
            </p>
            {/* Attribution */}
            <p
              className="text-zinc-400 text-[10px] tracking-[3px] uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              — Ayeni Opeyemi, Founder
            </p>
          </Reveal>

          {/* Body copy — right */}
          <Reveal delay={0.15}>
            <div
              className="space-y-5 text-zinc-600"
              style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "15px", lineHeight: 1.9 }}
            >
              <p>
                <span className="text-black font-medium">Zinc Store</span> was born in 2023 from
                a simple frustration — Lagos had incredible style but nowhere to buy
                clothes that matched its energy. So we built it ourselves.
              </p>
              <p>
                Every piece in our catalogue is designed in-house, cut and sewn by
                skilled artisans in Lagos, and released in limited runs. We don't do
                restocks. We don't do mass production. We do{" "}
                <span className="text-black">intention</span>.
              </p>
              <p>
                From our first 50-piece bomber drop that sold out in 48 hours, to our
                current SS 2025 collection — every release is a love letter to the city
                that raised us.
              </p>
            </div>
          </Reveal>
        </section>

        {/* ── STATS STRIP ─────────────────────────────────── */}
        <section className="border-t border-b border-zinc-100 px-8 md:px-16 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-100">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="bg-white px-8 py-10 text-center">
                  <p
                    className="leading-none mb-2 text-black"
                    style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "clamp(40px, 6vw, 64px)",
                      letterSpacing: "2px",
                    }}
                  >
                    {s.value}
                  </p>
                  <p
                    className="text-zinc-400 text-[10px] tracking-[3px] uppercase"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── VALUES ──────────────────────────────────────── */}
        <section className="px-8 md:px-16 py-24">

          {/* Section header */}
          <Reveal>
            <p
              className="text-[10px] tracking-[6px] uppercase text-zinc-400 mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              What we stand for
            </p>
            <h2
              className="leading-none mb-16"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(48px, 8vw, 100px)",
                letterSpacing: "3px",
                fontWeight: 900,
                WebkitTextStroke: "1px #111",
              }}
            >
              VALUES
            </h2>
          </Reveal>

          {/* Values list — numbered editorial rows */}
          <div className="divide-y divide-zinc-100">
            {brandValues.map((v, i) => (
              <Reveal key={v.number} delay={i * 0.08}>
                <div className="py-10 grid grid-cols-1 md:grid-cols-[80px_1fr_2fr] gap-6 md:gap-12 items-start group">

                  {/* Number */}
                  <p
                    className="text-zinc-200 leading-none group-hover:text-zinc-400 transition-colors duration-300"
                    style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "40px",
                      letterSpacing: "2px",
                    }}
                  >
                    {v.number}
                  </p>

                  {/* Title */}
                  <p
                    className="text-black"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "clamp(22px, 3vw, 32px)",
                      fontStyle: "italic",
                      fontWeight: 400,
                      paddingTop: "4px",
                    }}
                  >
                    {v.title}
                  </p>

                  {/* Body */}
                  <p
                    className="text-zinc-500 leading-relaxed"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14px",
                      fontWeight: 300,
                    }}
                  >
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── TEAM ────────────────────────────────────────── */}
        <section className="bg-zinc-50 px-8 md:px-16 py-24">

          <Reveal>
            <p
              className="text-[10px] tracking-[6px] uppercase text-zinc-400 mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              The people
            </p>
            <h2
              className="leading-none mb-16"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(48px, 8vw, 100px)",
                letterSpacing: "3px",
                fontWeight: 900,
              }}
            >
              TEAM
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.1}>
                <div className="team-card bg-white p-10 flex flex-col gap-6 hover:bg-zinc-50 transition-colors duration-300 cursor-default">

                  {/* Avatar initials circle */}
                  <div
                    className="team-initials w-14 h-14 border border-zinc-200 flex items-center justify-center transition-colors duration-300"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "18px",
                      fontStyle: "italic",
                      color: "#555",
                    }}
                  >
                    {member.initials}
                  </div>

                  <div>
                    <p
                      className="text-black mb-1"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: "22px",
                        fontStyle: "italic",
                        fontWeight: 400,
                      }}
                    >
                      {member.name}
                    </p>
                    <p
                      className="text-zinc-400 text-[10px] tracking-[2px] uppercase"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {member.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── CTA STRIP ───────────────────────────────────── */}
        <Reveal>
          <section className="px-8 md:px-16 py-24 text-center border-t border-zinc-100">
            <p
              className="text-zinc-400 text-[10px] tracking-[5px] uppercase mb-6"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Ready to wear
            </p>
            <h2
              className="leading-none text-black mb-10"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(48px, 8vw, 96px)",
                letterSpacing: "4px",
                fontWeight: 900,
              }}
            >
              SHOP THE DROP
            </h2>
            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href="#collections"
                className="bg-black text-white text-[11px] tracking-[3px] uppercase px-10 py-4 hover:bg-zinc-800 transition-colors duration-200"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                View Collections
              </a>
              <a
                href="/contact"
                className="border border-zinc-300 text-black text-[11px] tracking-[3px] uppercase px-10 py-4 hover:border-black transition-colors duration-200"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Contact Us
              </a>
            </div>
          </section>
        </Reveal>

      </div>
    </>
  );
}