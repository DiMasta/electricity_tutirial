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

// ---------- More pieces, shared by the later modules ----------

/** Picks a label: l('English', 'Bulgarian'). */
export type L = (en: string, bg: string) => string;

export const K = {
  copper: '#d9864a',
  copperLight: '#f0b07c',
  coat: '#2fa36b',
  zinc: '#b4bccb',
  steel: '#8f98ab',
  lemon: '#f6d443',
  lemonRim: '#e0b41f',
  juice: '#f6d44355',
  potato: '#c79a63',
  card: '#cdb48a',
  panel: '#151927',
};

// ---------- Moving parts ----------

/** Something that travels along a path for ever. `at` (0 to 1) is where it starts. */
export function Along({ d, dur, at = 0, children }: { d: string; dur: number; at?: number; children: ComponentChildren }) {
  return (
    <g>
      <animateMotion {...({ path: d } as object)} dur={`${dur}s`} begin={`${(-at * dur).toFixed(2)}s`} repeatCount="indefinite" />
      {children}
    </g>
  );
}

/** A row of electrons flowing along a path. */
export const Flow = ({ d, n, dur, r = 7 }: { d: string; n: number; dur: number; r?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <Along key={i} d={d} dur={dur} at={i / n}>
        <Q r={r} s="-" />
      </Along>
    ))}
  </g>
);

/** Goes from A to B once per cycle, then waits: `from` and `to` are the moments (0 to 1) it leaves and arrives. */
export function Trip({ d, dur, from, to, children }: { d: string; dur: number; from: number; to: number; children: ComponentChildren }) {
  return (
    <g>
      <animateMotion {...({ path: d, keyPoints: '0;0;1;1', keyTimes: `0;${from};${to};1` } as object)} calcMode="linear" dur={`${dur}s`} repeatCount="indefinite" />
      {children}
    </g>
  );
}

/** Shows its children only between two moments (0 to 1) of a repeating cycle. */
export function Show({ dur, from, to, children }: { dur: number; from: number; to: number; children: ComponentChildren }) {
  const start = from === 0;
  const end = to === 1;
  const times = [0, ...(start ? [] : [from, from + 0.03]), ...(end ? [] : [to - 0.03, to]), 1];
  const values = [start ? 1 : 0, ...(start ? [] : [0, 1]), ...(end ? [] : [1, 0]), end ? 1 : 0];
  return (
    <g opacity={start ? 1 : 0}>
      <animate attributeName="opacity" values={values.join(';')} keyTimes={times.join(';')} dur={`${dur}s`} repeatCount="indefinite" />
      {children}
    </g>
  );
}

export const Wire = ({ d, w = 10, c = K.copper }: { d: string; w?: number; c?: string }) => (
  <path d={d} fill="none" stroke={c} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />
);

// ---------- Things ----------

export const Ball = ({ x, y, r = 68 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#727b8f" />
    <circle cx={x} cy={y} r={r} fill="none" stroke="#a4adc0" stroke-width={2} />
    <ellipse cx={x - r * 0.32} cy={y - r * 0.42} rx={r * 0.26} ry={r * 0.15} fill="#dfe5f0" opacity={0.35} />
  </g>
);

/** n points spread evenly around a ball, just inside its edge. */
export const around = (x: number, y: number, r: number, n: number, turn = 0): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + turn;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });

export const Nail = ({ x, y, h = 110, w = 11 }: { x: number; y: number; h?: number; w?: number }) => (
  <g>
    <rect x={x - w} y={y} width={w * 2} height={6} rx={2} fill={K.zinc} />
    <path d={`M${x - w / 2} ${y + 6} h${w} v${h - 18} l${-w / 2} 12 l${-w / 2} -12 Z`} fill={K.zinc} />
  </g>
);

export const Coin = ({ x, y, r = 26 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={K.copper} stroke={K.copperLight} stroke-width={3} />
    <circle cx={x} cy={y} r={r * 0.68} fill="none" stroke={K.copperLight} stroke-width={1.5} opacity={0.7} />
  </g>
);

/** A lemon battery centred on x, y: nail on the left (−), coin on the right (+). The metal goes in from the top. */
export function Lemon({ x, y, s = 1, kind = 'lemon' }: { x: number; y: number; s?: number; kind?: 'lemon' | 'potato' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Nail x={-32} y={-88} h={100} />
      <Coin x={32} y={-52} r={24} />
      {kind === 'lemon' ? (
        <path d="M-92 4 C-84 -2 -78 -10 -68 -22 C-38 -56 38 -56 68 -22 C78 -10 84 -2 92 4 C84 10 78 18 68 30 C38 62 -38 62 -68 30 C-78 18 -84 10 -92 4 Z" fill={K.lemon} stroke={K.lemonRim} stroke-width={3} />
      ) : (
        <path d="M-84 6 C-88 -30 -46 -46 -8 -42 C34 -50 84 -36 86 2 C90 44 44 58 4 54 C-40 60 -80 48 -84 6 Z" fill={K.potato} stroke="#a67b48" stroke-width={3} />
      )}
      {kind === 'lemon' ? (
        <path d="M-56 -10 C-42 -28 -22 -36 0 -38" fill="none" stroke="#fff3b0" stroke-width={6} stroke-linecap="round" opacity={0.8} />
      ) : (
        [[-50, 0], [-18, 26], [24, 8], [54, 24], [48, -16]].map(([a, b]) => <ellipse key={a} cx={a} cy={b} rx={5} ry={3} fill="#8f673a" />)
      )}
    </g>
  );
}

export const Lamp = ({ x, y, r = 24, children }: { x: number; y: number; r?: number; children?: ComponentChildren }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#2b2f3d" stroke={C.ink} stroke-width={2.5} />
    {children}
    <path d={`M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7} M${x + r * 0.7} ${y - r * 0.7} L${x - r * 0.7} ${y + r * 0.7}`} stroke={C.ink} stroke-width={2.5} />
  </g>
);

export const Glow = ({ x, y, r, c = C.spark }: { x: number; y: number; r: number; c?: string }) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.8} fill={c} opacity={0.18} />
    <circle cx={x} cy={y} r={r} fill={c} />
  </g>
);

export const BatteryBox = ({ x, y, w = 96, h = 44 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect x={x - w / 2} y={y - h / 2} width={w / 2} height={h} fill={C.e} />
    <rect x={x} y={y - h / 2} width={w / 2} height={h} fill={C.p} />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill="none" stroke={C.ink} stroke-width={2} />
    <Tx x={x - w / 4} y={y + 8} s={24} c="#fff" w={800}>−</Tx>
    <Tx x={x + w / 4} y={y + 8} s={24} c="#fff" w={800}>+</Tx>
  </g>
);

export const Cross = ({ x, y, r = 16 }: { x: number; y: number; r?: number }) => (
  <path d={`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`} stroke={C.p} stroke-width={7} stroke-linecap="round" />
);

export const Flame = ({ x, y, s = 1, at = 0 }: { x: number; y: number; s?: number; at?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g>
      <animateTransform attributeName="transform" type="scale" values="1 1;0.92 1.16;1.05 0.9;1 1" dur="0.8s" begin={`${-at}s`} repeatCount="indefinite" />
      <path d="M-20 0 C-34 -26 -12 -34 -8 -66 C10 -48 6 -36 16 -30 C20 -36 20 -42 20 -46 C34 -26 30 -10 20 0 Z" fill="#ff7a2e" />
      <path d="M-10 0 C-18 -14 -4 -20 -2 -36 C10 -24 16 -12 10 0 Z" fill={C.spark} />
    </g>
  </g>
);
