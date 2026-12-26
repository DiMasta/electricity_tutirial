// Shared pieces for the hand-built diagrams: colours, charges, atoms, labels, arrows.
// Colours are fixed across all modules: electrons blue with a minus, protons red with a plus, neutrons grey.
import type { ComponentChildren, JSX } from 'preact';

export type Lang = 'en' | 'bg';

export const C = {
  e: '#4da3ff',
  p: '#ff5a4e',
  n: '#7d8494',
  ink: '#eeece6',
  soft: '#a3a9b6',
  line: '#3a4054',
  amber: '#f2a33a',
  wool: '#e9dfc8',
  glass: '#9fd6ea',
  silk: '#d7b6ea',
  spark: '#ffd23f',
  green: '#7be3a0',
  gold: '#e3b84a',
};

// ---------- Building blocks ----------

/** A charge: '+' proton, '-' electron, '0' neutron. */
export function Q({ x = 0, y = 0, r = 10, s }: { x?: number; y?: number; r?: number; s: '+' | '-' | '0' }) {
  const fill = s === '+' ? C.p : s === '-' ? C.e : C.n;
  const k = r * 0.48;
  const sw = Math.max(1.6, r * 0.24);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={fill} />
      {s !== '0' && <line x1={-k} x2={k} y1={0} y2={0} stroke="#fff" stroke-width={sw} stroke-linecap="round" />}
      {s === '+' && <line x1={0} x2={0} y1={-k} y2={k} stroke="#fff" stroke-width={sw} stroke-linecap="round" />}
    </g>
  );
}

/** Text, centred by default. Pass `lines` for several lines. */
export function Tx({ x, y, s = 16, c = C.ink, a = 'middle', w = 600, lines, children }: { x: number; y: number; s?: number; c?: string; a?: string; w?: number; lines?: string[]; children?: ComponentChildren }) {
  const all = lines ?? [([] as unknown[]).concat(children ?? []).join('')];
  return (
    <text class={/^[+−\d\s]+$/.test(all.join('')) ? 'sign' : undefined} x={x} y={y} font-size={s} fill={c} text-anchor={a} font-weight={w}>
      {all.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : s * 1.2}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

export function Lead({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <g class="lead-line" stroke={C.soft} stroke-width={1.5}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <circle cx={x2} cy={y2} r={2.5} fill={C.soft} />
    </g>
  );
}

export function Arrow({ x1, y1, x2, y2, c = C.soft, w = 3 }: { x1: number; y1: number; x2: number; y2: number; c?: string; w?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 6 + w * 2;
  const p1 = `${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)}`;
  const p2 = `${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}`;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - (h * 0.6) * Math.cos(a)} y2={y2 - (h * 0.6) * Math.sin(a)} stroke={c} stroke-width={w} stroke-linecap="round" />
      <polygon points={`${x2},${y2} ${p1} ${p2}`} fill={c} />
    </g>
  );
}

/** A nucleus of protons and neutrons packed in a sunflower pattern. */
export function Nucleus({ cx, cy, p, n, r = 6 }: { cx: number; cy: number; p: number; n: number; r?: number }) {
  const total = p + n;
  const out: JSX.Element[] = [];
  let pl = p;
  let nl = n;
  for (let i = 0; i < total; i++) {
    const rad = r * 1.05 * Math.sqrt(i + 0.3);
    const ang = i * 2.39996;
    const isP = nl === 0 || (pl > 0 && i % 2 === 0);
    if (isP) pl--;
    else nl--;
    out.push(<Q key={i} x={cx + rad * Math.cos(ang)} y={cy + rad * Math.sin(ang)} r={r} s={isP ? '+' : '0'} />);
  }
  return <g>{out.reverse()}</g>;
}

/** An atom: nucleus plus electrons on rings. shells = electrons per ring, inner first. */
export function Atom({ cx, cy, p, n, shells, R, er = 8, nr = 6, speed = 1, ringOpacity = 1 }: { cx: number; cy: number; p: number; n: number; shells: number[]; R: number; er?: number; nr?: number; speed?: number; ringOpacity?: number }) {
  const inner = Math.max(nr * 1.05 * Math.sqrt(p + n) + nr * 2.2, R * 0.35);
  return (
    <g>
      {shells.map((count, k) => {
        const rr = shells.length === 1 ? R : inner + ((R - inner) * k) / (shells.length - 1);
        return (
          <g key={k}>
            <circle cx={cx} cy={cy} r={rr} fill="none" stroke={C.line} stroke-width={1.5} opacity={ringOpacity} />
            {Array.from({ length: count }, (_, i) => {
              const dur = (5 + k * 3) / speed;
              const orbit = `M${cx + rr} ${cy} A${rr} ${rr} 0 1 1 ${cx - rr} ${cy} A${rr} ${rr} 0 1 1 ${cx + rr} ${cy}`;
              const start = -((i / count + k * 0.11) % 1) * dur;
              return (
                <g key={i}>
                  <animateMotion {...({ path: orbit } as object)} dur={`${dur}s`} begin={`${start.toFixed(2)}s`} repeatCount="indefinite" />
                  <Q r={er} s="-" />
                </g>
              );
            })}
          </g>
        );
      })}
      <Nucleus cx={cx} cy={cy} p={p} n={n} r={nr} />
    </g>
  );
}

/** A block of material holding pairs of + and − (neutral pairs), with optional extras. */
export function Block({ x, y, w, h, fill, label, cols, rows, extraE = 0, missingE = 0 }: { x: number; y: number; w: number; h: number; fill: string; label?: string; cols: number; rows: number; extraE?: number; missingE?: number }) {
  const cells: JSX.Element[] = [];
  const dx = w / cols;
  const dy = h / rows;
  let idx = 0;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const cx = x + dx * (i + 0.5);
      const cy = y + dy * (j + 0.5);
      const isMissing = idx >= cols * rows - missingE;
      cells.push(
        <g key={idx}>
          <Q x={cx - 7} y={cy} r={6.5} s="+" />
          {!isMissing && <Q x={cx + 7} y={cy} r={6.5} s="-" />}
        </g>,
      );
      idx++;
    }
  for (let k = 0; k < extraE; k++) cells.push(<Q key={`x${k}`} x={x + w * ((k + 0.5) / extraE)} y={y + h + 14} r={7} s="-" />);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={fill} />
      {cells}
      {label && (
        <Tx x={x + w / 2} y={y - 12} s={17} c={C.ink}>
          {label}
        </Tx>
      )}
    </g>
  );
}

export function Badge({ x, y, text, c }: { x: number; y: number; text: string; c: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={22} fill={c} />
      <Tx x={x} y={y + 7} s={20} c="#fff" w={800}>
        {text}
      </Tx>
    </g>
  );
}

/** A lump of amber centred on x, y. */
export const amberBlob = (x: number, y: number, s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 10 C-70 -30 -30 -55 5 -50 C45 -48 70 -20 62 15 C55 48 15 60 -20 52 C-45 46 -55 35 -60 10 Z" fill={C.amber} />
    <path d="M-35 -25 C-20 -40 5 -42 20 -36" stroke="#ffd79a" stroke-width={6} fill="none" stroke-linecap="round" opacity={0.8} />
  </g>
);
