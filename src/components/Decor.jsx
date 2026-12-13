/* Hand-drawn stationery decorations, all as lightweight inline SVG. */
import { useId } from 'react';

const CHERRY = '#8C293E';
const CHERRY_DARK = '#6B1D2E';
const BLUSH = '#E9C4C6';
const SAGE = '#788568';
const KRAFT = '#D6B58C';
const INK = '#49382E';

/* deterministic pseudo random so shapes look the same on every render */
export function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/* A torn-paper clip-path polygon (top and/or bottom edges torn) */
export function tornClip(seed = 7, { top = true, bottom = true, depth = 2.2, step = 2.5 } = {}) {
  const rnd = seeded(seed);
  const pts = [];
  for (let x = 0; x <= 100; x += step) {
    pts.push(`${x}% ${top ? (rnd() * depth).toFixed(2) : 0}%`);
  }
  for (let x = 100; x >= 0; x -= step) {
    pts.push(`${x}% ${bottom ? (100 - rnd() * depth).toFixed(2) : 100}%`);
  }
  return `polygon(${pts.join(',')})`;
}

export function Heart({ size = 14, color = CHERRY, filled = true, className = '', style, strokeWidth = 5 }) {
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M50 86 C 30 70, 8 54, 10 32 C 12 16, 30 8, 42 18 C 46 22, 49 27, 50 31 C 52 24, 57 16, 66 13 C 80 9, 93 20, 90 36 C 87 56, 66 72, 50 86 Z"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={filled ? 2 : strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Burgundy ribbon bow with tails */
export function Bow({ className = '', style, width = 92 }) {
  return (
    <svg
      className={className}
      style={style}
      width={width}
      viewBox="0 0 120 104"
      aria-hidden="true"
      focusable="false"
    >
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* tails */}
        <path
          d="M56 46 C 50 62, 42 78, 30 96 L 41 93 L 45 102 C 54 84, 59 64, 61 48 Z"
          fill={CHERRY}
          stroke={CHERRY_DARK}
          strokeWidth="1.2"
        />
        <path
          d="M64 46 C 70 62, 79 76, 92 92 L 81 91 L 78 100 C 68 82, 61 64, 59 48 Z"
          fill={CHERRY}
          stroke={CHERRY_DARK}
          strokeWidth="1.2"
        />
        {/* loops */}
        <path
          d="M60 42 C 46 20, 16 12, 11 30 C 7 46, 34 52, 60 44 Z"
          fill={CHERRY}
          stroke={CHERRY_DARK}
          strokeWidth="1.3"
        />
        <path
          d="M60 42 C 74 20, 104 12, 109 30 C 113 46, 86 52, 60 44 Z"
          fill={CHERRY}
          stroke={CHERRY_DARK}
          strokeWidth="1.3"
        />
        {/* fold shading in the loops */}
        <path d="M54 40 C 42 28, 26 24, 20 30" fill="none" stroke={CHERRY_DARK} strokeWidth="1.4" opacity="0.7" />
        <path d="M66 40 C 78 28, 94 24, 100 30" fill="none" stroke={CHERRY_DARK} strokeWidth="1.4" opacity="0.7" />
        <path d="M18 26 C 24 20, 34 20, 42 25" fill="none" stroke="#B4546A" strokeWidth="1.2" opacity="0.6" />
        <path d="M102 26 C 96 20, 86 20, 78 25" fill="none" stroke="#B4546A" strokeWidth="1.2" opacity="0.6" />
        {/* knot */}
        <ellipse cx="60" cy="44" rx="7.5" ry="8.5" fill={CHERRY} stroke={CHERRY_DARK} strokeWidth="1.4" />
        <path d="M56 40 C 58 44, 58 47, 56 50" fill="none" stroke={CHERRY_DARK} strokeWidth="1" opacity="0.7" />
      </g>
    </svg>
  );
}

/* Wax seal with an embossed heart */
export function WaxSeal({ size = 64, className = '', style }) {
  const id = useId().replace(/:/g, '');
  const rnd = seeded(11);
  const pts = [];
  const n = 22;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 45 + (rnd() - 0.5) * 5.5;
    pts.push([50 + Math.cos(a) * r, 50 + Math.sin(a) * r]);
  }
  let d = '';
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    const mx = (p[0] + q[0]) / 2;
    const my = (p[1] + q[1]) / 2;
    d += i === 0 ? `M${mx.toFixed(1)} ${my.toFixed(1)} ` : '';
    d += `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${((q[0] + pts[(i + 2) % n][0]) / 2).toFixed(1)} ${(
      (q[1] + pts[(i + 2) % n][1]) /
      2
    ).toFixed(1)} `;
  }
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`wax-${id}`} cx="38%" cy="34%" r="75%">
          <stop offset="0%" stopColor="#A8394F" />
          <stop offset="55%" stopColor={CHERRY} />
          <stop offset="100%" stopColor="#5E1828" />
        </radialGradient>
      </defs>
      <path d={d + 'Z'} fill={`url(#wax-${id})`} />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#5E1828" strokeWidth="2.4" opacity="0.55" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#B8566B" strokeWidth="1" opacity="0.5" transform="translate(-0.8 -0.8)" />
      <g transform="translate(30 31) scale(0.4)">
        <path
          d="M50 86 C 30 70, 8 54, 10 32 C 12 16, 30 8, 42 18 C 46 22, 49 27, 50 31 C 52 24, 57 16, 66 13 C 80 9, 93 20, 90 36 C 87 56, 66 72, 50 86 Z"
          fill="#6E1F31"
          stroke="#B8566B"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
      <path d="M24 34 C 28 26, 36 21, 44 20" fill="none" stroke="#C9788A" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

/* Delicate botanical sprig */
export function Sprig({ width = 70, className = '', style, color = SAGE, flip = false }) {
  return (
    <svg
      className={className}
      style={{ ...style, transform: `${style?.transform || ''} ${flip ? 'scaleX(-1)' : ''}` }}
      width={width}
      viewBox="0 0 120 60"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round">
        <path d="M6 48 C 34 40, 66 30, 114 14" />
        {[
          [24, 43, -1],
          [40, 38, 1],
          [56, 33, -1],
          [72, 27, 1],
          [88, 22, -1],
          [102, 17, 1],
        ].map(([x, y, s], i) => (
          <path
            key={i}
            d={`M${x} ${y} C ${x + 2} ${y - 12 * s}, ${x + 12} ${y - 14 * s}, ${x + 14} ${y - 10 * s} C ${x + 12} ${
              y - 4 * s
            }, ${x + 6} ${y - 1 * s}, ${x} ${y}`}
            fill={color}
            fillOpacity="0.22"
          />
        ))}
      </g>
    </svg>
  );
}

/* Pressed flower: translucent petals, a little faded */
export function PressedFlower({ size = 80, className = '', style }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size * 1.5}
      viewBox="0 0 100 150"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M50 52 C 48 80, 56 104, 46 146" fill="none" stroke={SAGE} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M50 96 C 36 88, 24 92, 18 100 C 30 104, 42 102, 50 96 Z" fill={SAGE} fillOpacity="0.5" stroke={SAGE} strokeWidth="0.8" />
      <path d="M51 116 C 64 106, 76 108, 82 114 C 72 120, 60 120, 51 116 Z" fill={SAGE} fillOpacity="0.45" stroke={SAGE} strokeWidth="0.8" />
      <g transform="translate(50 42)">
        {petals.map((a, i) => (
          <path
            key={a}
            transform={`rotate(${a + (i % 2 ? 4 : -3)})`}
            d="M0 -3 C -12 -12, -14 -30, -2 -35 C 3 -36, 8 -33, 9 -27 C 12 -18, 8 -9, 0 -3 Z"
            fill={BLUSH}
            fillOpacity="0.78"
            stroke="#C99A9E"
            strokeWidth="0.8"
          />
        ))}
        {petals.map((a) => (
          <path key={`v${a}`} transform={`rotate(${a})`} d="M0 -5 C -1 -14, 0 -22, 2 -28" fill="none" stroke="#C99A9E" strokeWidth="0.6" />
        ))}
        <circle r="5.5" fill={CHERRY} fillOpacity="0.75" />
        <circle r="2.2" cx="-1.5" cy="-1.5" fill="#B4546A" fillOpacity="0.7" />
      </g>
    </svg>
  );
}

/* Small hand-drawn monogram mark used when no logo image is configured */
export function LogoMark({ size = 34 }) {
  return (
    <svg width={size * 1.6} height={size} viewBox="0 0 80 50" aria-hidden="true" focusable="false">
      <g fill="none" stroke={CHERRY} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 9 L 12 25" />
        <path d="M12 25 L 30 41" opacity="0.75" />
        <path d="M50 9 L 68 25" opacity="0.75" />
        <path d="M68 25 L 50 41" />
      </g>
    </svg>
  );
}

/* Hand-drawn curved arrow */
export function Arrow({ d, className = '', style, color = CHERRY }) {
  return (
    <path
      className={className}
      style={style}
      d={d}
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  );
}

/* Hand-inked rectangle border that stretches with its container */
export function InkBorder({ inset = 14, color = CHERRY }) {
  return (
    <svg
      className="ink-border"
      style={{ top: inset, left: inset, width: `calc(100% - ${2 * inset}px)`, height: `calc(100% - ${2 * inset}px)` }}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0.6 0.9 C 20 0.3, 45 1.1, 70 0.5 S 96 0.8, 99.4 0.6 C 99.7 20, 99.1 45, 99.5 70 S 99.2 95, 99.3 99.4 C 80 99.7, 55 99.0, 30 99.5 S 4 99.2, 0.7 99.3 C 0.3 80, 0.9 55, 0.5 30 S 0.8 5, 0.6 0.9 Z"
        fill="none"
        stroke={color}
        strokeWidth="1.15"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M1.2 1.6 C 25 1.2, 60 1.9, 98.6 1.3 C 98.9 30, 98.4 70, 98.7 98.6 C 70 98.9, 30 98.3, 1.4 98.7 C 1.1 70, 1.7 30, 1.2 1.6 Z"
        fill="none"
        stroke={color}
        strokeWidth="0.6"
        opacity="0.45"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* Washi tape strip */
export function Washi({ variant = 'blush', className = '', style }) {
  return <span className={`washi washi--${variant} ${className}`} style={style} aria-hidden="true" />;
}

/* Vintage postage stamp with perforated edge + postmark */
export function Stamp({ className = '', style }) {
  const id = useId().replace(/:/g, '');
  const W = 92;
  const H = 112;
  const r = 3.4;
  const gap = 9.2;
  const holes = [];
  for (let x = gap / 2; x < W; x += gap) {
    holes.push([x, 0], [x, H]);
  }
  for (let y = gap / 2; y < H; y += gap) {
    holes.push([0, y], [W, y]);
  }
  return (
    <svg
      className={className}
      style={style}
      width={W}
      height={H}
      viewBox={`-2 -2 ${W + 4} ${H + 4}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <mask id={`perf-${id}`}>
          <rect x="0" y="0" width={W} height={H} fill="#fff" />
          {holes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#000" />
          ))}
        </mask>
        <path id={`pm-${id}`} d="M 18 70 a 24 24 0 1 1 48 0 a 24 24 0 1 1 -48 0" />
      </defs>
      <g mask={`url(#perf-${id})`}>
        <rect x="0" y="0" width={W} height={H} fill="#FBF7EE" />
        <rect x="8" y="8" width={W - 16} height={H - 16} fill="#F1DCDA" />
        <rect x="8" y="8" width={W - 16} height={H - 16} fill="none" stroke={CHERRY} strokeWidth="0.8" />
      </g>
      {/* little botanical illustration */}
      <g transform="translate(46 64)">
        <path d="M0 26 C -2 10, 2 -4, 0 -20" stroke={SAGE} strokeWidth="1.3" fill="none" />
        <path d="M0 6 C -10 0, -18 2, -20 8 C -12 12, -4 10, 0 6 Z" fill={SAGE} fillOpacity="0.55" />
        <path d="M0 -4 C 10 -10, 18 -8, 20 -2 C 12 2, 4 0, 0 -4 Z" fill={SAGE} fillOpacity="0.55" />
        <g transform="translate(0 -24) scale(0.24) translate(-50 -50)">
          <path
            d="M50 86 C 30 70, 8 54, 10 32 C 12 16, 30 8, 42 18 C 46 22, 49 27, 50 31 C 52 24, 57 16, 66 13 C 80 9, 93 20, 90 36 C 87 56, 66 72, 50 86 Z"
            fill={CHERRY}
          />
        </g>
      </g>
      <text x="14" y="22" fontFamily="Cormorant Garamond, serif" fontSize="9" fill={CHERRY} letterSpacing="1.2">
        GDG ♡
      </text>
      <text x={W - 14} y={H - 14} textAnchor="end" fontFamily="Cormorant Garamond, serif" fontSize="12" fontStyle="italic" fill={CHERRY}>
        26
      </text>
      {/* postmark */}
      <g opacity="0.5" stroke={INK} fill="none" strokeWidth="0.9">
        <circle cx="42" cy="70" r="27" />
        <circle cx="42" cy="70" r="20" strokeDasharray="1.5 2.2" />
        <path d="M66 58 C 76 54, 86 62, 96 58 M66 66 C 76 62, 86 70, 96 66 M66 74 C 76 70, 86 78, 96 74" />
      </g>
      <text fontFamily="Cormorant Garamond, serif" fontSize="6" fill={INK} opacity="0.55" letterSpacing="0.6">
        <textPath href={`#pm-${id}`}>SUNDAR NURSERY · 17 XII 2026 ·</textPath>
      </text>
    </svg>
  );
}

/* Hand-drawn little twine string for the kraft tag */
export function Twine({ className = '', style }) {
  return (
    <svg className={className} style={style} width="70" height="46" viewBox="0 0 70 46" aria-hidden="true" focusable="false">
      <path d="M8 40 C 18 10, 40 4, 62 8" fill="none" stroke={KRAFT} strokeWidth="2" strokeLinecap="round" />
      <path d="M8 40 C 22 16, 42 12, 64 14" fill="none" stroke="#B9946A" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export const COLORS = { CHERRY, CHERRY_DARK, BLUSH, SAGE, KRAFT, INK };

/* A little posy of leaves + baby's breath, tucked under a wax seal */
export function Posy({ className = '', style }) {
  const leaf = (x, y, rot, s = 1, o = 0.55) => (
    <path
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
      d="M0 0 C 4 -9, 14 -11, 20 -6 C 14 -1, 6 2, 0 0 Z"
      fill={SAGE}
      fillOpacity={o}
      stroke={SAGE}
      strokeWidth="0.7"
    />
  );
  const bud = (x, y, r = 2.6) => (
    <circle cx={x} cy={y} r={r} fill="#FBF7EE" stroke="#D9AEB1" strokeWidth="0.9" />
  );
  return (
    <svg className={className} style={style} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <g fill="none" stroke={SAGE} strokeWidth="1.3" strokeLinecap="round">
        <path d="M100 104 C 82 84, 60 64, 24 46" />
        <path d="M100 104 C 122 80, 146 64, 180 52" />
        <path d="M100 104 C 98 76, 96 50, 98 16" />
        <path d="M100 104 C 84 96, 66 98, 40 112" strokeWidth="1" />
        <path d="M100 104 C 118 100, 140 104, 164 118" strokeWidth="1" />
      </g>
      {leaf(70, 74, -150, 1.1)}
      {leaf(52, 62, -140, 1)}
      {leaf(80, 78, -100, 0.9, 0.4)}
      {leaf(128, 76, -30, 1.1)}
      {leaf(150, 66, -20, 1)}
      {leaf(118, 82, -70, 0.9, 0.4)}
      {leaf(98, 52, -95, 0.9)}
      {leaf(97, 64, -60, 0.8, 0.4)}
      {leaf(60, 102, 160, 0.8, 0.45)}
      {leaf(142, 110, 25, 0.8, 0.45)}
      {bud(24, 46)}
      {bud(30, 38, 2)}
      {bud(18, 52, 1.8)}
      {bud(180, 52)}
      {bud(172, 44, 2)}
      {bud(186, 60, 1.8)}
      {bud(40, 112, 2.2)}
      {bud(164, 118, 2.2)}
      <g transform="translate(98 16)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} transform={`rotate(${a}) translate(0 -5)`} rx="3.6" ry="5.4" fill={BLUSH} stroke="#C99A9E" strokeWidth="0.6" />
        ))}
        <circle r="2.4" fill={CHERRY} fillOpacity="0.8" />
      </g>
    </svg>
  );
}

/* Calligraphic swash */
export function Swash({ className = '', style, width = 170 }) {
  return (
    <svg className={className} style={style} width={width} viewBox="0 0 200 30" aria-hidden="true" focusable="false">
      <path
        d="M6 18 C 40 8, 80 26, 120 16 C 150 9, 176 8, 192 14 C 198 17, 194 24, 186 22 C 178 20, 182 12, 192 12"
        fill="none"
        stroke={CHERRY}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path d="M30 20 C 60 14, 90 24, 118 19" fill="none" stroke={CHERRY} strokeWidth="0.7" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

/* Heart flourish divider */
export function HeartDivider({ className = '', width = 150 }) {
  return (
    <svg className={className} width={width} viewBox="0 0 150 20" aria-hidden="true" focusable="false">
      <g fill="none" stroke={CHERRY} strokeWidth="0.9" strokeLinecap="round" opacity="0.7">
        <path d="M4 10 C 22 6, 40 14, 62 10" />
        <path d="M146 10 C 128 6, 110 14, 88 10" />
      </g>
      <g transform="translate(66 1) scale(0.18)">
        <path
          d="M50 86 C 30 70, 8 54, 10 32 C 12 16, 30 8, 42 18 C 46 22, 49 27, 50 31 C 52 24, 57 16, 66 13 C 80 9, 93 20, 90 36 C 87 56, 66 72, 50 86 Z"
          fill={CHERRY}
        />
      </g>
    </svg>
  );
}

/* A single soft petal */
export function Petal({ size = 14, color = BLUSH }) {
  return (
    <svg width={size} height={size} viewBox="-2 -12 20 24" aria-hidden="true" focusable="false">
      <path d="M0 0 C 4 -10, 15 -9, 15 0 C 15 8, 5 10, 0 0 Z" fill={color} stroke="#C99A9E" strokeWidth="0.6" />
      <path d="M2 0 C 6 -2, 10 -2, 13 0" fill="none" stroke="#C99A9E" strokeWidth="0.5" opacity="0.7" />
    </svg>
  );
}
