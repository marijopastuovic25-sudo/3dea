import React, { useEffect, useRef } from 'react';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface TeslaBulbButtonProps {
  isBursting: boolean;
  hasGenerated: boolean;
  onTrigger: () => void;
  disabled?: boolean;
}

export const TeslaBulbButton: React.FC<TeslaBulbButtonProps> = ({
  isBursting,
  hasGenerated,
  onTrigger,
  disabled = false
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isBursting) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.offsetWidth || 320;
    const height = canvas.offsetHeight || 220;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height / 2 - 8;

    const colors = ['#fff7d6', '#ffd98e', '#ffbe55', '#e0f2fe', '#7dd3fc'];
    const newSparks: Spark[] = [];
    const count = 34;

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const speed = 1.9 + Math.random() * 4.2;
      newSparks.push({
        x: cx + Math.cos(angle) * 28,
        y: cy + Math.sin(angle) * 28,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.35,
        life: 0,
        maxLife: 28 + Math.random() * 24,
        size: 1.5 + Math.random() * 2.5,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    sparksRef.current = [...sparksRef.current, ...newSparks];

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const alive: Spark[] = [];

      for (const s of sparksRef.current) {
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.vy += 0.04;

        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        if (alpha > 0.02) {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * alpha + 0.5, 0, Math.PI * 2);
          ctx.fill();

          // Tiny spark tail for Tesla energy feel
          ctx.strokeStyle = s.color;
          ctx.lineWidth = Math.max(0.8, s.size * 0.55 * alpha);
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 2.4, s.y - s.vy * 2.4);
          ctx.stroke();
          ctx.restore();
          alive.push(s);
        }
      }

      sparksRef.current = alive;
      if (alive.length > 0) {
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        rafRef.current = null;
      }
    };

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(animate);
    }
  }, [isBursting]);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div className={`bulb-stage ${isBursting ? 'is-bursting' : ''}`}>
      <canvas ref={canvasRef} className="spark-canvas" aria-hidden="true" />
      <div className="bulb-ambient-glow" aria-hidden="true" />
      <div className="bulb-flash-ring" aria-hidden="true" />

      <button
        id="generate-bulb-btn"
        type="button"
        className={`bulb-button ${isBursting ? 'is-lit' : ''}`}
        onClick={onTrigger}
        disabled={disabled}
        aria-label={hasGenerated ? 'Generiraj tri nove ideje' : 'Upali žarulju za tri ideje'}
      >
        <svg
          className="bulb-svg"
          viewBox="0 0 180 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="glassGlow" cx="50%" cy="42%" r="54%">
              <stop offset="0%" stopColor="#fff4d1" stopOpacity="0.45" />
              <stop offset="40%" stopColor="#ffbe55" stopOpacity="0.22" />
              <stop offset="78%" stopColor="#38250e" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#14161d" stopOpacity="0.72" />
            </radialGradient>
            <radialGradient id="glassGlowBright" cx="50%" cy="42%" r="56%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="32%" stopColor="#ffe29a" stopOpacity="0.72" />
              <stop offset="72%" stopColor="#ffae34" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#1f1810" stopOpacity="0.55" />
            </radialGradient>
            <linearGradient id="brassBase" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4c3919" />
              <stop offset="28%" stopColor="#cfa253" />
              <stop offset="55%" stopColor="#e8c87a" />
              <stop offset="82%" stopColor="#946e2b" />
              <stop offset="100%" stopColor="#3f2e12" />
            </linearGradient>
            <filter id="filamentGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4.5" result="blur1" />
              <feGaussianBlur stdDeviation="9" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="arcGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle Tesla plasma arcs around the glass bulb */}
          <g className="tesla-arcs" filter="url(#arcGlow)">
            <path
              className="arc arc-1"
              d="M36 74 L24 68 L30 59 L18 51"
              stroke="#bae6fd"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="arc arc-2"
              d="M144 68 L158 60 L150 51 L164 43"
              stroke="#7dd3fc"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="arc arc-3"
              d="M52 128 L37 136 L41 146 L27 152"
              stroke="#e0f2fe"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="arc arc-4"
              d="M126 144 L142 152 L138 162 L151 168"
              stroke="#bae6fd"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Vintage Edison bulb glass silhouette */}
          <path
            className="bulb-glass"
            d="M90 16 C52 16 26 44 26 78 C26 102 41 118 52 132 C58 140 61 147 62 154 L118 154 C119 147 122 140 128 132 C139 118 154 102 154 78 C154 44 128 16 90 16 Z"
            fill={isBursting ? 'url(#glassGlowBright)' : 'url(#glassGlow)'}
            stroke={isBursting ? 'rgba(255, 240, 198, 0.92)' : 'rgba(255, 210, 130, 0.42)'}
            strokeWidth="2"
          />

          {/* Glass specular reflections */}
          <path
            d="M48 48 C40 60 39 76 42 88"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M54 37 C56 35 59 33 62 32"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M134 55 C140 66 141 79 138 92"
            stroke="rgba(255,220,160,0.18)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Internal glass stem & wire leads */}
          <path
            d="M82 153 L82 124 L75 112"
            stroke="rgba(255, 224, 166, 0.45)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M98 153 L98 124 L105 112"
            stroke="rgba(255, 224, 166, 0.45)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M90 153 L90 116"
            stroke="rgba(255, 224, 166, 0.35)"
            strokeWidth="2.2"
          />

          {/* Glowing tungsten filament unmistakably shaped as the number 3 */}
          <g className="filament-group" filter="url(#filamentGlow)">
            <path
              className="filament-outer"
              d="M71 58 C73 46 108 45 108 62 C108 75 94 80 84 81 C97 82 112 89 112 103 C112 119 72 121 69 107"
              stroke={isBursting ? '#ffffff' : '#ffd27a'}
              strokeWidth={isBursting ? '6.2' : '5'}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              className="filament-core"
              d="M71 58 C73 46 108 45 108 62 C108 75 94 80 84 81 C97 82 112 89 112 103 C112 119 72 121 69 107"
              stroke={isBursting ? '#fffdf5' : '#fff6d8'}
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>

          {/* Subtle collar line */}
          <rect
            x="61"
            y="153"
            width="58"
            height="7"
            rx="2"
            fill="url(#brassBase)"
          />

          {/* Brass screw base threads */}
          <rect x="64" y="160" width="52" height="7" rx="3.5" fill="url(#brassBase)" />
          <rect x="64" y="168" width="52" height="7" rx="3.5" fill="url(#brassBase)" />
          <rect x="66" y="176" width="48" height="7" rx="3.5" fill="url(#brassBase)" />
          <path d="M74 183 L106 183 L98 193 L82 193 Z" fill="#2c2418" />
          <ellipse cx="90" cy="194" rx="7" ry="3.2" fill="#cfa253" />
        </svg>
      </button>

      <div className="bulb-caption">
        <span className="bulb-cta-label">
          {isBursting
            ? 'Generiram iskre…'
            : hasGenerated
              ? 'Dodirni za 3 nove ideje'
              : 'Upali žarulju'}
        </span>
        <span className="bulb-sub-label">
          Mali projekti za 1–3 dana, puni optimizma
        </span>
      </div>
    </div>
  );
};
