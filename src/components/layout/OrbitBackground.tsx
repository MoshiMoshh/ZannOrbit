interface StarPoint {
  x: number;
  y: number;
  r: number;
  warm: boolean;
  baseOpacity: number;
}

const ALL_STARS: StarPoint[] = Array.from({ length: 68 }, (_, i) => ({
  x: (i * 173 + 47) % 1440,
  y: (i * 293 + 89) % 900,
  r: i % 11 === 0 ? 1.4 : i % 4 === 0 ? 0.95 : 0.55,
  warm: i % 7 === 0,
  baseOpacity: i % 3 === 0 ? 0.38 : 0.14,
}));

const STATIC_STARS = ALL_STARS.filter((_, i) => i % 5 !== 0 && i % 7 !== 0);
const TWINKLE_STARS_A = ALL_STARS.filter((_, i) => i % 5 === 0);
const TWINKLE_STARS_B = ALL_STARS.filter((_, i) => i % 5 !== 0 && i % 7 === 0);

/**
 * Latar belakang ZannOrbit dengan komposisi 70-20-10:
 * kanvas obsidian (#0a0a0b), garis orbit & bintang monokrom netral, serta satu aksen hangat (#e8b24c).
 */
export function OrbitBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-background"
    >
      {/* Cahaya atmosfer sangat lembut satu aksen */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 52% 40% at 82% 12%, rgba(232,178,76,0.065), transparent 70%),
            radial-gradient(ellipse 46% 36% at 14% 84%, rgba(255,255,255,0.025), transparent 70%)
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
            <stop offset="0%" stopColor="#f5cc78" stopOpacity="0.82" />
            <stop offset="45%" stopColor="#e8b24c" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0a0a0b" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="accentHalo">
            <stop offset="0%" stopColor="#e8b24c" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#e8b24c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pulseTrail" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e8b24c" stopOpacity="0" />
            <stop offset="50%" stopColor="#e8b24c" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#e8b24c" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g>
          {STATIC_STARS.map((s, idx) => (
            <circle
              key={`s-${idx}`}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={s.warm ? '#e8b24c' : '#e4e4e7'}
              opacity={s.baseOpacity}
            />
          ))}
        </g>

        <g className="star-twinkle-a">
          {TWINKLE_STARS_A.map((s, idx) => (
            <circle
              key={`ta-${idx}`}
              cx={s.x}
              cy={s.y}
              r={s.r + 0.25}
              fill={s.warm ? '#f5cc78' : '#f2f2f3'}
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
              fill={s.warm ? '#e8b24c' : '#d4d4d8'}
            />
          ))}
        </g>

        {/* Rasi bintang netral */}
        <g stroke="#f2f2f3" strokeOpacity="0.08" strokeWidth="0.65">
          <path d="M1040 130 L1100 185 L1170 145 L1235 215 L1310 170" />
          <path d="M1100 185 L1130 265 L1235 215" />
        </g>
        <g fill="#e8b24c" opacity="0.65">
          <circle cx="1040" cy="130" r="1.5" />
          <circle cx="1100" cy="185" r="2" />
          <circle cx="1170" cy="145" r="1.2" />
          <circle cx="1235" cy="215" r="1.6" />
          <circle cx="1310" cy="170" r="1.2" />
        </g>

        {/* Sistem orbit kanan atas */}
        <g>
          <circle cx="1260" cy="110" r="420" stroke="#ffffff" strokeOpacity="0.045" strokeDasharray="2 14" />
          <circle cx="1260" cy="110" r="320" stroke="#ffffff" strokeOpacity="0.065" />
          <circle cx="1260" cy="110" r="215" stroke="#ffffff" strokeOpacity="0.04" strokeDasharray="5 11" />
          <ellipse
            cx="1260"
            cy="110"
            rx="420"
            ry="155"
            transform="rotate(-32 1260 110)"
            stroke="#e8b24c"
            strokeOpacity="0.15"
          />

          {/* Planet sabit bercincin */}
          <g transform="translate(1015 245)">
            <ellipse rx="48" ry="13" transform="rotate(-24)" stroke="#e8b24c" strokeOpacity="0.26" />
            <circle r="23" fill="#0d0d10" />
            <circle r="23" fill="url(#crescentRim)" />
            <circle r="23" stroke="#e8b24c" strokeOpacity="0.26" strokeWidth="0.9" />
          </g>

          {/* Satelit mengorbit pusat (1260, 110) */}
          <g style={{ transformOrigin: '1260px 110px' }} className="orbit-spin-medium">
            <circle cx="940" cy="110" r="12" fill="url(#accentHalo)" />
            <circle cx="940" cy="110" r="3" fill="#e8b24c" />
            <circle cx="940" cy="110" r="8.5" stroke="#e8b24c" strokeOpacity="0.26" strokeWidth="0.9" />
            <circle cx="1260" cy="325" r="2.2" fill="#f2f2f3" opacity="0.65" />
          </g>
        </g>

        {/* Sistem orbit kiri bawah (monokrom netral + satu node aksen) */}
        <g>
          <circle cx="160" cy="810" r="310" stroke="#ffffff" strokeOpacity="0.04" strokeDasharray="3 14" />
          <circle cx="160" cy="810" r="215" stroke="#ffffff" strokeOpacity="0.07" strokeDasharray="2 9" />

          <g style={{ transformOrigin: '160px 810px' }} className="orbit-spin-reverse-slow">
            <circle cx="375" cy="810" r="10" stroke="#e8b24c" strokeOpacity="0.28" className="orbit-node-ping" />
            <circle cx="375" cy="810" r="3" fill="#f2f2f3" opacity="0.85" />
            <circle cx="375" cy="810" r="9" stroke="#ffffff" strokeOpacity="0.18" />
          </g>
        </g>

        {/* Lintasan elips diagonal dengan pulsa tipis */}
        <ellipse
          cx="720"
          cy="450"
          rx="900"
          ry="250"
          transform="rotate(-18 720 450)"
          stroke="#ffffff"
          strokeOpacity="0.032"
          strokeDasharray="3 14"
        />
        <ellipse
          cx="720"
          cy="450"
          rx="900"
          ry="250"
          transform="rotate(-18 720 450)"
          stroke="url(#pulseTrail)"
          strokeWidth="1.15"
          strokeDasharray="130 2380"
          className="orbit-trajectory-pulse"
        />

        {/* Reticle telemetri monokrom di kanan bawah */}
        <g transform="translate(1260 720)" opacity="0.2">
          <circle cx="60" cy="60" r="52" stroke="#ffffff" strokeOpacity="0.22" />
          <circle cx="60" cy="60" r="34" stroke="#ffffff" strokeOpacity="0.16" strokeDasharray="2 6" />
          <path d="M60 8V112 M8 60H112" stroke="#ffffff" strokeOpacity="0.12" />
          <g style={{ transformOrigin: '60px 60px' }} className="orbit-radar-sweep">
            <path d="M60 60 L60 8 A52 52 0 0 1 96 22 Z" fill="#e8b24c" fillOpacity="0.14" />
          </g>
          <circle cx="60" cy="60" r="1.8" fill="#e8b24c" />
        </g>
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, transparent 70%, rgba(10,10,11,0.45))',
        }}
      />
    </div>
  );
}
