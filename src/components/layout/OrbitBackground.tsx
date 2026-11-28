interface StarPoint {
  x: number;
  y: number;
  r: number;
  warm: boolean;
  baseOpacity: number;
}

// Dihitung sekali di tingkat modul (nol alokasi ulang)
const ALL_STARS: StarPoint[] = Array.from({ length: 68 }, (_, i) => ({
  x: (i * 173 + 47) % 1440,
  y: (i * 293 + 89) % 900,
  r: i % 11 === 0 ? 1.4 : i % 4 === 0 ? 0.95 : 0.55,
  warm: i % 6 === 0,
  baseOpacity: i % 3 === 0 ? 0.42 : 0.16,
}));

const STATIC_STARS = ALL_STARS.filter((_, i) => i % 5 !== 0 && i % 7 !== 0);
const TWINKLE_STARS_A = ALL_STARS.filter((_, i) => i % 5 === 0);
const TWINKLE_STARS_B = ALL_STARS.filter((_, i) => i % 5 !== 0 && i % 7 === 0);

/**
 * Seluruh latar disatukan ke 1 viewport SVG tanpa layer raksasa 1120px yang diputar tiap frame:
 * cincin utama statis (nol beban raster), hanya satelit kecil, kedip bintang, dan pulsa lintasan yang bergerak di GPU.
 */
export function OrbitBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-[#080a0c]"
    >
      {/* Pencahayaan atmosfer statis */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 52% 40% at 82% 12%, rgba(217,164,65,0.07), transparent 70%),
            radial-gradient(ellipse 48% 38% at 12% 84%, rgba(52,211,153,0.05), transparent 70%)
          `,
        }}
      />

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="crescentRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#d9a441" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#080a0c" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="amberHalo">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pulseTrail" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
            <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Bintang statis */}
        <g>
          {STATIC_STARS.map((s, idx) => (
            <circle
              key={`s-${idx}`}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={s.warm ? '#d9b46a' : '#dce5e8'}
              opacity={s.baseOpacity}
            />
          ))}
        </g>

        {/* Dua grup bintang kecil yang berkedip bergantian (hanya animasi opacity) */}
        <g className="star-twinkle-a">
          {TWINKLE_STARS_A.map((s, idx) => (
            <circle
              key={`ta-${idx}`}
              cx={s.x}
              cy={s.y}
              r={s.r + 0.25}
              fill={s.warm ? '#f3cf82' : '#e6eff2'}
            />
          ))}
        </g>

        <g className="star-twinkle-b">
          {TWINKLE_STARS_B.map((s, idx) => (
            <circle
              key={`tb-${idx}`}
              cx={s.x}
              cy={s.y}
              r={s.r + 0.2}
              fill={s.warm ? '#e8c274' : '#dce5e8'}
            />
          ))}
        </g>

        {/* Rasi bintang tipis */}
        <g stroke="#dce5e8" strokeOpacity="0.1" strokeWidth="0.65">
          <path d="M1040 130 L1100 185 L1170 145 L1235 215 L1310 170" />
          <path d="M1100 185 L1130 265 L1235 215" />
        </g>
        <g fill="#e4c17b" opacity="0.72">
          <circle cx="1040" cy="130" r="1.6" />
          <circle cx="1100" cy="185" r="2.1" />
          <circle cx="1170" cy="145" r="1.3" />
          <circle cx="1235" cy="215" r="1.7" />
          <circle cx="1310" cy="170" r="1.3" />
        </g>

        {/* Sistem orbit kanan atas (cincin statis = nol biaya GPU per frame) */}
        <g>
          <circle cx="1260" cy="110" r="420" stroke="#ffffff" strokeOpacity="0.05" strokeDasharray="2 14" />
          <circle cx="1260" cy="110" r="320" stroke="#ffffff" strokeOpacity="0.07" />
          <circle cx="1260" cy="110" r="215" stroke="#ffffff" strokeOpacity="0.045" strokeDasharray="5 11" />
          <ellipse
            cx="1260"
            cy="110"
            rx="420"
            ry="155"
            transform="rotate(-32 1260 110)"
            stroke="#d9a441"
            strokeOpacity="0.16"
          />

          {/* Planet sabit bercincin */}
          <g transform="translate(1015 245)">
            <ellipse rx="48" ry="13" transform="rotate(-24)" stroke="#d9a441" strokeOpacity="0.28" />
            <circle r="23" fill="#0b0e12" />
            <circle r="23" fill="url(#crescentRim)" />
            <circle r="23" stroke="#e8b85d" strokeOpacity="0.28" strokeWidth="0.9" />
          </g>

          {/* Hanya grup satelit kecil yang berputar mengorbit pusat (1260, 110) */}
          <g style={{ transformOrigin: '1260px 110px' }} className="orbit-spin-medium">
            <circle cx="940" cy="110" r="12" fill="url(#amberHalo)" />
            <circle cx="940" cy="110" r="3" fill="#fbbf24" />
            <circle cx="940" cy="110" r="8.5" stroke="#fbbf24" strokeOpacity="0.26" strokeWidth="0.9" />
            <circle cx="1260" cy="325" r="2.4" fill="#34d399" />
          </g>
        </g>

        {/* Sistem orbit kiri bawah */}
        <g>
          <circle cx="160" cy="810" r="310" stroke="#ffffff" strokeOpacity="0.045" strokeDasharray="3 14" />
          <circle cx="160" cy="810" r="215" stroke="#34d399" strokeOpacity="0.12" strokeDasharray="2 9" />

          <g style={{ transformOrigin: '160px 810px' }} className="orbit-spin-reverse-slow">
            <circle cx="375" cy="810" r="10" stroke="#34d399" strokeOpacity="0.32" className="orbit-node-ping" />
            <circle cx="375" cy="810" r="3.4" fill="#34d399" />
            <circle cx="375" cy="810" r="9.5" stroke="#34d399" strokeOpacity="0.2" />
          </g>
        </g>

        {/* Lintasan elips diagonal dengan pulsa sinyal tipis */}
        <ellipse
          cx="720"
          cy="450"
          rx="900"
          ry="250"
          transform="rotate(-18 720 450)"
          stroke="#ffffff"
          strokeOpacity="0.035"
          strokeDasharray="3 14"
        />
        <ellipse
          cx="720"
          cy="450"
          rx="900"
          ry="250"
          transform="rotate(-18 720 450)"
          stroke="url(#pulseTrail)"
          strokeWidth="1.2"
          strokeDasharray="130 2380"
          className="orbit-trajectory-pulse"
        />

        {/* Reticle telemetri kanan bawah */}
        <g transform="translate(1260 720)" opacity="0.24">
          <circle cx="60" cy="60" r="52" stroke="#34d399" strokeOpacity="0.22" />
          <circle cx="60" cy="60" r="34" stroke="#34d399" strokeOpacity="0.18" strokeDasharray="2 6" />
          <path d="M60 8V112 M8 60H112" stroke="#34d399" strokeOpacity="0.12" />
          <g style={{ transformOrigin: '60px 60px' }} className="orbit-radar-sweep">
            <path d="M60 60 L60 8 A52 52 0 0 1 96 22 Z" fill="#34d399" fillOpacity="0.12" />
          </g>
          <circle cx="60" cy="60" r="1.8" fill="#34d399" />
        </g>
      </svg>

      {/* Vignette halus */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, transparent 70%, rgba(8,10,12,0.42))',
        }}
      />
    </div>
  );
}
