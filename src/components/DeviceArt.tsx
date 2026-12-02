import { useId } from "react";
import type { DeviceKind } from "@/lib/products";

// Stylised product illustrations used until real product photos are available.
export function DeviceArt({ kind, className }: { kind: DeviceKind; className?: string }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const body = `body${raw}`;
  const glass = `glass${raw}`;
  const screen = `screen${raw}`;

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={kind}>
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dbe4f0" />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7dd3fc" stopOpacity="0.85" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={screen} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0a1a3a" />
          <stop offset="1" stopColor="#163266" />
        </linearGradient>
      </defs>

      {/* soft floor shadow */}
      <ellipse cx="100" cy="182" rx="62" ry="7" fill="#000" opacity="0.18" />

      {kind === "concentrator" && (
        <g>
          <rect x="58" y="26" width="84" height="148" rx="16" fill={`url(#${body})`} stroke="#b8c6da" strokeWidth="1.5" />
          <rect x="66" y="36" width="68" height="34" rx="8" fill={`url(#${screen})`} />
          <text x="76" y="58" fontSize="13" fontWeight="700" fill="#2ec4a6" fontFamily="monospace">93%</text>
          <circle cx="120" cy="47" r="4" fill="#2ec4a6" />
          <circle cx="120" cy="60" r="4" fill="#f47b2a" />
          <rect x="72" y="80" width="56" height="20" rx="10" fill="#e2e8f0" />
          <circle cx="100" cy="90" r="6" fill="#2563eb" />
          {[112, 120, 128, 136, 144].map((y) => (
            <rect key={y} x="72" y={y} width="56" height="3" rx="1.5" fill="#cbd5e1" />
          ))}
          <path d="M142 92 C 172 96, 176 140, 150 156" stroke="#7dd3fc" strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="58" y="158" width="84" height="16" rx="8" fill="#163266" />
          <circle cx="72" cy="176" r="5" fill="#0a1a3a" />
          <circle cx="128" cy="176" r="5" fill="#0a1a3a" />
          <rect x="84" y="18" width="32" height="10" rx="5" fill="#163266" />
        </g>
      )}

      {kind === "bipap" && (
        <g>
          <path d="M150 96 C 170 70, 150 40, 118 44" stroke="#7dd3fc" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M92 30 q 26 -8 34 16 q 4 22 -16 30 q -24 6 -30 -16 q -4 -20 12 -30z" fill="#e0f2fe" stroke="#38a3e8" strokeWidth="2" />
          <path d="M96 40 q 14 -4 20 10" stroke="#38a3e8" strokeWidth="2" fill="none" />
          <rect x="30" y="92" width="140" height="78" rx="18" fill={`url(#${body})`} stroke="#b8c6da" strokeWidth="1.5" />
          <rect x="40" y="104" width="62" height="40" rx="8" fill={`url(#${screen})`} />
          <path d="M46 128 l10 0 l5 -12 l6 22 l5 -10 l30 0" stroke="#2ec4a6" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
          <text x="46" y="116" fontSize="8" fontWeight="700" fill="#7dd3fc" fontFamily="sans-serif">IPAP 14 / 6</text>
          <rect x="112" y="102" width="48" height="56" rx="10" fill={`url(#${glass})`} />
          <rect x="116" y="126" width="40" height="28" rx="6" fill="#2563eb" opacity="0.45" />
          <circle cx="54" cy="156" r="5" fill="#f47b2a" />
          <rect x="66" y="152" width="34" height="8" rx="4" fill="#cbd5e1" />
        </g>
      )}

      {kind === "cpap" && (
        <g>
          <path d="M140 108 C 168 80, 150 46, 120 52" stroke="#7dd3fc" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M98 40 q 22 -4 26 14 q 0 16 -16 18 q -18 0 -20 -14 q 0 -14 10 -18z" fill="#e0f2fe" stroke="#38a3e8" strokeWidth="2" />
          <rect x="46" y="100" width="108" height="72" rx="22" fill={`url(#${body})`} stroke="#b8c6da" strokeWidth="1.5" />
          <circle cx="82" cy="136" r="20" fill={`url(#${screen})`} />
          <circle cx="82" cy="136" r="13" fill="none" stroke="#2ec4a6" strokeWidth="3" strokeDasharray="60 30" />
          <text x="76" y="140" fontSize="10" fontWeight="700" fill="#fff" fontFamily="sans-serif">10</text>
          <rect x="110" y="120" width="34" height="8" rx="4" fill="#cbd5e1" />
          <rect x="110" y="134" width="24" height="8" rx="4" fill="#cbd5e1" />
          <circle cx="138" cy="156" r="5" fill="#f47b2a" />
        </g>
      )}

      {kind === "cylinder" && (
        <g>
          <rect x="74" y="46" width="52" height="128" rx="26" fill={`url(#${body})`} stroke="#b8c6da" strokeWidth="1.5" />
          <path d="M74 72 a26 26 0 0 1 52 0 v4 h-52z" fill="#163266" />
          <rect x="74" y="100" width="52" height="34" fill="#2ec4a6" opacity="0.9" />
          <text x="86" y="122" fontSize="12" fontWeight="800" fill="#fff" fontFamily="sans-serif">O₂</text>
          <rect x="92" y="30" width="16" height="18" rx="3" fill="#94a3b8" />
          <circle cx="100" cy="24" r="12" fill="#fff" stroke="#163266" strokeWidth="3" />
          <path d="M100 24 l6 -5" stroke="#f47b2a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M112 30 C 140 34, 150 60, 140 80" stroke="#7dd3fc" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      )}

      {kind === "bed" && (
        <g>
          <rect x="22" y="72" width="12" height="96" rx="5" fill="#163266" />
          <rect x="166" y="100" width="12" height="68" rx="5" fill="#163266" />
          <path d="M34 112 L 70 84 L 70 112 Z" fill="#cbd5e1" />
          <rect x="34" y="112" width="132" height="14" rx="4" fill="#94a3b8" />
          <path d="M36 110 L 72 80 L 76 86 L 44 112 Z" fill="#e0f2fe" />
          <rect x="70" y="96" width="96" height="16" rx="6" fill={`url(#${body})`} stroke="#b8c6da" />
          <rect x="40" y="88" width="26" height="12" rx="6" fill="#fff" transform="rotate(-38 53 94)" />
          <rect x="84" y="126" width="64" height="6" rx="3" fill="#2ec4a6" />
          {[50, 150].map((x) => (
            <g key={x}>
              <rect x={x - 3} y="126" width="6" height="40" fill="#64748b" />
              <circle cx={x} cy="172" r="6" fill="#0a1a3a" />
            </g>
          ))}
          <rect x="176" y="40" width="3" height="66" fill="#94a3b8" />
          <rect x="166" y="40" width="22" height="3" rx="1.5" fill="#94a3b8" />
          <rect x="182" y="44" width="10" height="18" rx="3" fill={`url(#${glass})`} />
        </g>
      )}

      {kind === "wheelchair" && (
        <g>
          <circle cx="84" cy="132" r="42" fill="none" stroke="#163266" strokeWidth="7" />
          <circle cx="84" cy="132" r="33" fill="none" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="84" cy="132" r="6" fill="#163266" />
          {[0, 45, 90, 135].map((a) => (
            <line key={a} x1="84" y1="100" x2="84" y2="164" stroke="#cbd5e1" strokeWidth="1.5" transform={`rotate(${a} 84 132)`} />
          ))}
          <path d="M62 58 L 70 108 L 136 108" stroke="#64748b" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="66" y="98" width="72" height="14" rx="6" fill="#2563eb" />
          <path d="M60 50 L 68 100" stroke="#2563eb" strokeWidth="14" strokeLinecap="round" />
          <path d="M52 52 L 40 52" stroke="#0a1a3a" strokeWidth="6" strokeLinecap="round" />
          <path d="M136 108 L 150 156" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
          <path d="M150 156 L 162 156" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
          <circle cx="150" cy="166" r="9" fill="#0a1a3a" />
          <path d="M92 86 L 128 86" stroke="#f47b2a" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {kind === "oximeter" && (
        <g>
          <path d="M40 120 C 40 60, 160 60, 160 120 L 160 140 C 160 160, 40 160, 40 140 Z" fill={`url(#${body})`} stroke="#b8c6da" strokeWidth="1.5" />
          <path d="M40 104 C 60 92, 140 92, 160 104" stroke="#2563eb" strokeWidth="6" fill="none" />
          <rect x="62" y="110" width="76" height="34" rx="8" fill={`url(#${screen})`} />
          <text x="70" y="134" fontSize="18" fontWeight="800" fill="#2ec4a6" fontFamily="monospace">98</text>
          <text x="104" y="134" fontSize="14" fontWeight="800" fill="#f5a524" fontFamily="monospace">76</text>
          <path d="M60 60 q 40 -36 80 0" stroke="#f47b2a" strokeWidth="3" fill="none" strokeDasharray="4 6" />
        </g>
      )}

      {kind === "suction" && (
        <g>
          <rect x="36" y="110" width="128" height="62" rx="14" fill={`url(#${body})`} stroke="#b8c6da" strokeWidth="1.5" />
          <rect x="60" y="46" width="44" height="66" rx="10" fill={`url(#${glass})`} />
          <rect x="56" y="40" width="52" height="10" rx="5" fill="#163266" />
          <rect x="64" y="84" width="36" height="24" rx="6" fill="#2563eb" opacity="0.5" />
          <circle cx="138" cy="134" r="14" fill={`url(#${screen})`} />
          <path d="M138 134 l7 -6" stroke="#2ec4a6" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="50" y="152" width="56" height="8" rx="4" fill="#cbd5e1" />
          <path d="M104 50 C 140 40, 160 70, 150 100" stroke="#7dd3fc" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      )}

      {kind === "nebulizer" && (
        <g>
          <rect x="40" y="118" width="120" height="54" rx="16" fill={`url(#${body})`} stroke="#b8c6da" strokeWidth="1.5" />
          <circle cx="70" cy="145" r="9" fill="#2ec4a6" />
          {[96, 106, 116, 126, 136].map((x) => (
            <rect key={x} x={x} y="134" width="4" height="22" rx="2" fill="#cbd5e1" />
          ))}
          <path d="M146 120 C 160 90, 150 70, 126 70" stroke="#7dd3fc" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M98 50 h28 l-4 34 h-20z" fill={`url(#${glass})`} />
          <path d="M90 40 q 22 -18 44 0 l-6 12 h-32z" fill="#e0f2fe" stroke="#38a3e8" strokeWidth="2" />
          <circle cx="106" cy="30" r="3" fill="#7dd3fc" opacity="0.6" />
          <circle cx="116" cy="22" r="4" fill="#7dd3fc" opacity="0.4" />
        </g>
      )}

      {kind === "monitor" && (
        <g>
          <rect x="28" y="44" width="144" height="104" rx="14" fill="#163266" />
          <rect x="36" y="52" width="102" height="88" rx="8" fill="#050f24" />
          <path d="M42 84 h16 l5 -16 l7 30 l5 -14 h20 l5 -10 l6 18 l4 -8 h22" stroke="#2ec4a6" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
          <path d="M42 118 q 12 -14 24 0 t 24 0 t 24 0 t 18 0" stroke="#38a3e8" strokeWidth="2" fill="none" />
          <text x="144" y="72" fontSize="11" fontWeight="800" fill="#2ec4a6" fontFamily="monospace">78</text>
          <text x="144" y="98" fontSize="11" fontWeight="800" fill="#38a3e8" fontFamily="monospace">98</text>
          <text x="141" y="124" fontSize="9" fontWeight="800" fill="#f5a524" fontFamily="monospace">120</text>
          <rect x="86" y="148" width="28" height="18" fill="#94a3b8" />
          <rect x="64" y="164" width="72" height="10" rx="5" fill="#163266" />
        </g>
      )}
    </svg>
  );
}
