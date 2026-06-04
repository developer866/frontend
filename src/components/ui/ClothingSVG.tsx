// ─────────────────────────────────────────────────────────────
// components/ui/ClothingSVG.tsx
// Reusable SVG clothing illustrations.
// Used in: ProductCard, CartModal thumbnails, ZincLookbook,
//          ZincLanding new arrivals, ZincHero carousel
//
// Usage:
//   <ClothingSVG svgKey="bomber" accent="#1a1a1a" />
//
// Each gradient ID is made unique by combining svgKey + accent
// so multiple instances on the same page don't clash.
// ─────────────────────────────────────────────────────────────

interface ClothingSVGProps {
  svgKey: string;
  accent: string;
}

export function ClothingSVG({ svgKey, accent }: ClothingSVGProps): React.JSX.Element {
  // Unique gradient ID per instance — strips # from hex
  const id = svgKey + accent.replace("#", "");

  switch (svgKey) {

    // ── Bomber / Coach jacket ────────────────────────────────
    case "bomber":
      return (
        <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a2a2a" />
              <stop offset="100%" stopColor="#080808" />
            </linearGradient>
          </defs>
          <path d="M68 15 Q100 10 132 15 L136 32 L100 28 L64 32Z" fill="#111" />
          <path d="M35 40 L28 185 Q28 200 44 202 L156 202 Q172 200 172 185 L165 40 L136 30 L100 34 L64 30Z" fill={`url(#${id})`} />
          <path d="M35 40 L8 125 L26 134 L46 70Z" fill="#222" />
          <path d="M165 40 L192 125 L174 134 L154 70Z" fill="#1a1a1a" />
          <rect x="5" y="122" width="25" height="16" rx="6" fill="#111" />
          <rect x="170" y="122" width="25" height="16" rx="6" fill="#0a0a0a" />
          <rect x="97" y="34" width="6" height="168" fill="#1a1a1a" />
          <rect x="94" y="36" width="12" height="12" rx="2" fill="#c9a84c" />
          <path d="M28 185 Q28 202 44 202 L156 202 Q172 200 172 185 L170 178 L30 178Z" fill="#111" />
          <text x="108" y="98" fontFamily="serif" fontSize="11" fill="#c9a84c" opacity="0.9" fontWeight="bold">ZINC</text>
          <path d="M42 40 L36 175 L50 175 L54 40Z" fill="white" opacity="0.04" />
          <path d="M30 90 L30 120 L58 120 L58 92 Q44 84 30 90Z" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
          <path d="M142 90 L142 120 L170 120 L170 92 Q156 84 142 90Z" fill="#151515" stroke="#2a2a2a" strokeWidth="1" />
        </svg>
      );

    // ── Denim jeans ──────────────────────────────────────────
    case "jeans":
      return (
        <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#0d1f33" />
            </linearGradient>
          </defs>
          <rect x="22" y="12" width="156" height="26" rx="5" fill="#0a1828" />
          {[38, 88, 138].map(x => (
            <rect key={x} x={x} y="10" width="10" height="16" rx="2" fill="#061016" />
          ))}
          <circle cx="100" cy="22" r="6" fill="#c9a84c" />
          <circle cx="100" cy="22" r="4" fill="#a07830" />
          <path d="M22 38 L22 210 Q22 222 38 224 L90 224 L100 136 L110 224 L162 224 Q178 222 178 210 L178 38Z" fill={`url(#${id})`} />
          <line x1="100" y1="38" x2="100" y2="224" stroke="#0d2236" strokeWidth="2" strokeDasharray="7 5" />
          <path d="M38 44 Q54 52 68 46 L68 70 Q54 74 38 68Z" fill="#0d2236" opacity="0.5" />
          <rect x="22" y="212" width="68" height="12" rx="3" fill="#0a1828" />
          <rect x="110" y="212" width="68" height="12" rx="3" fill="#0a1828" />
        </svg>
      );

    // ── Knit sweater ─────────────────────────────────────────
    case "sweater":
      return (
        <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#3a0a08" />
            </linearGradient>
            {/* Knit texture pattern */}
            <pattern id={`kp${id}`} width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M0 5 Q2.5 0 5 5 Q7.5 10 10 5" stroke="rgba(0,0,0,0.1)" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          {/* Ribbed collar */}
          <path d="M64 10 Q100 5 136 10 L138 34 Q100 28 62 34Z" fill="#a93226" />
          {[0, 5, 10, 15, 20].map(i => (
            <line key={i} x1={64 + i * 14} y1="10" x2={62 + i * 14} y2="34" stroke="#922b21" strokeWidth="1.5" />
          ))}
          {/* Body */}
          <path d="M35 42 L30 210 L170 210 L165 42 L138 32 L100 38 L62 32Z" fill={`url(#${id})`} />
          <rect x="30" y="10" width="140" height="140" fill={`url(#kp${id})`} />
          {/* Sleeves */}
          <path d="M35 42 L8 135 L28 143 L48 70Z" fill={accent} />
          <path d="M165 42 L192 135 L172 143 L152 70Z" fill={accent} />
          {/* Ribbed cuffs */}
          <rect x="5" y="133" width="26" height="14" rx="5" fill="#922b21" />
          <rect x="169" y="133" width="26" height="14" rx="5" fill="#7f2618" />
          {/* Ribbed hem */}
          <rect x="30" y="196" width="140" height="14" rx="5" fill="#922b21" />
        </svg>
      );

    // ── Cargo shorts / pants ─────────────────────────────────
    case "cargo":
      return (
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor="#1a2410" />
            </linearGradient>
          </defs>
          <rect x="20" y="10" width="160" height="22" rx="5" fill="#2d3a18" />
          <rect x="10" y="14" width="180" height="12" rx="4" fill="#1e2810" />
          <circle cx="100" cy="20" r="7" fill="#c9a84c" />
          <circle cx="100" cy="20" r="4" fill="#a07830" />
          <path d="M20 32 L14 168 L88 168 L100 108 L112 168 L186 168 L180 32Z" fill={`url(#${id})`} />
          {/* Left cargo pocket */}
          <rect x="22" y="72" width="48" height="54" rx="4" fill="#3a4d1e" stroke="#2d3a18" strokeWidth="1" />
          <line x1="22" y1="98" x2="70" y2="98" stroke="#2d3a18" strokeWidth="1.5" />
          <rect x="36" y="70" width="18" height="7" rx="2" fill="#2d3a18" />
          {/* Right cargo pocket */}
          <rect x="130" y="72" width="48" height="54" rx="4" fill="#324418" stroke="#263610" strokeWidth="1" />
          <line x1="130" y1="98" x2="178" y2="98" stroke="#263610" strokeWidth="1.5" />
          <line x1="100" y1="32" x2="100" y2="108" stroke="#2d3a18" strokeWidth="2" opacity="0.6" />
          <rect x="14" y="158" width="74" height="10" rx="3" fill="#2d3a18" />
          <rect x="112" y="158" width="74" height="10" rx="3" fill="#2d3a18" />
        </svg>
      );

    // ── Shirt / tops (default fallback) ─────────────────────
    default:
      return (
        <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5f0e8" />
              <stop offset="100%" stopColor="#d4ccb8" />
            </linearGradient>
          </defs>
          {/* Collar */}
          <path d="M72 12 L100 34 L128 12 L136 22 L100 50 L64 22Z" fill="#e8e0cc" />
          {/* Body */}
          <path d="M38 38 L22 100 L40 106 L40 220 L160 220 L160 106 L178 100 L162 38 L128 12 L100 34 L72 12Z" fill={`url(#${id})`} />
          {/* Left sleeve */}
          <path d="M38 38 L10 112 L28 120 L48 64Z" fill="#e8e0cc" />
          {/* Right sleeve */}
          <path d="M162 38 L190 112 L172 120 L152 64Z" fill="#d8d0bc" />
          <rect x="8" y="110" width="22" height="12" rx="3" fill="#d0c8b4" />
          <rect x="170" y="110" width="22" height="12" rx="3" fill="#c8c0ac" />
          {/* Button placket */}
          <rect x="96" y="34" width="8" height="186" fill="#e0d8c4" />
          {/* Buttons */}
          {[62, 86, 110, 134, 158, 182].map(y => (
            <g key={y}>
              <circle cx="100" cy={y} r="5" fill="#c8c0ac" />
              <circle cx="100" cy={y} r="3" fill="#b8b0a0" />
            </g>
          ))}
          {/* Chest pocket */}
          <path d="M52 72 L52 110 L78 110 L78 76 Q65 66 52 72Z" fill="#e0d8c4" opacity="0.8" />
        </svg>
      );
  }
}