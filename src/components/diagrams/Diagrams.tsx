// Hand-built animated diagrams for the electrons module. One diagram per card id.
// Everything is plain SVG with SMIL animation (<animate>, <animateTransform>, <animateMotion>), so the
// diagrams move without JavaScript and render on the server too. Colours are fixed across all diagrams:
// electrons blue with a minus, protons red with a plus, neutrons grey.
import type { ComponentChildren, JSX } from 'preact';

type Lang = 'en' | 'bg';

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

// ---------- Labels in both languages ----------
const T = {
  amber: { en: 'amber', bg: 'кехлибар' },
  oneAtom: { en: 'one atom, zoomed in', bg: 'един атом, увеличен' },
  zoomTimes: { en: 'about 100 million times', bg: 'около 100 милиона пъти' },
  nucleus: { en: 'nucleus', bg: 'ядро' },
  nucleusParts: { en: 'protons + neutrons', bg: 'протони + неутрони' },
  electrons: { en: 'electrons', bg: 'електрони' },
  notToScale: { en: 'nucleus drawn far too big', bg: 'ядрото е нарисувано огромно' },
  stadium: { en: 'atom = a stadium', bg: 'атом = стадион' },
  pea: { en: 'nucleus = a pea', bg: 'ядро = грахово зърно' },
  emptySpace: { en: 'the rest is empty space', bg: 'останалото е празно пространство' },
  proton: { en: 'proton', bg: 'протон' },
  electron: { en: 'electron', bg: 'електрон' },
  positive: { en: 'positive  +', bg: 'положителен  +' },
  negative: { en: 'negative  −', bg: 'отрицателен  −' },
  sameSize: { en: 'same amount of charge, opposite sign', bg: 'еднакъв заряд, обратен знак' },
  attract: { en: 'opposites attract', bg: 'различните се привличат' },
  repel: { en: 'like charges repel', bg: 'еднаквите се отблъскват' },
  lithium: { en: 'lithium atom', bg: 'атом на литий' },
  threeP: { en: '3 protons', bg: '3 протона' },
  threeE: { en: '3 electrons', bg: '3 електрона' },
  total0: { en: 'total charge: 0 = neutral', bg: 'общ заряд: 0 = неутрален' },
  oneProton: { en: '1 proton', bg: '1 протон' },
  e1836: { en: '1,836 electrons', bg: '1836 електрона' },
  balance: { en: 'they weigh the same', bg: 'тежат еднакво' },
  cathode: { en: 'cathode (−)', bg: 'катод (−)' },
  anode: { en: 'anode (+)', bg: 'анод (+)' },
  rays: { en: 'cathode rays', bg: 'катодни лъчи' },
  glow: { en: 'green glow', bg: 'зелено сияние' },
  vacuum: { en: 'glass tube, air pumped out', bg: 'стъклена тръба без въздух' },
  greekAmber: { en: 'Greek: “amber”', bg: 'гръцки: „кехлибар“' },
  unitCharge: { en: 'the smallest piece of charge', bg: 'най-малкото парче заряд' },
  bendsPlus: { en: 'the beam bends towards +', bg: 'лъчът завива към +' },
  soNegative: { en: 'so the particles are negative', bg: 'значи частиците са отрицателни' },
  pudding: { en: 'positive “pudding”', bg: 'положителен „пудинг“' },
  plums: { en: 'electrons = plums', bg: 'електрони = сливи' },
  wrongModel: { en: '(a model later proved wrong)', bg: '(модел, който се оказва грешен)' },
  oilDrop: { en: 'charged oil drop', bg: 'заредена маслена капка' },
  elecPull: { en: 'electric pull', bg: 'електрично привличане' },
  gravity: { en: 'gravity', bg: 'гравитация' },
  packet: { en: 'charge comes in packets of', bg: 'зарядът идва на порции от' },
  goldFoil: { en: 'gold foil', bg: 'златно фолио' },
  alpha: { en: 'alpha particles', bg: 'алфа-частици' },
  mostThrough: { en: 'most fly straight through', bg: 'повечето минават направо' },
  bounce: { en: '1 in 8,000 bounces back', bg: '1 от 8000 отскача назад' },
  tight: { en: 'held tightly', bg: 'държани здраво' },
  loose: { en: 'held loosely', bg: 'държан слабо' },
  gains: { en: 'gains an electron', bg: 'получава електрон' },
  loses: { en: 'loses an electron', bg: 'губи електрон' },
  negIon: { en: 'negative ion', bg: 'отрицателен йон' },
  posIon: { en: 'positive ion', bg: 'положителен йон' },
  missing: { en: 'missing a minus', bg: 'липсва един минус' },
  extraE: { en: 'extra electrons', bg: 'излишни електрони' },
  missingE: { en: 'missing electrons', bg: 'липсващи електрони' },
  negObj: { en: 'negative', bg: 'отрицателен' },
  posObj: { en: 'positive', bg: 'положителен' },
  oneExtra: { en: '1 extra electron', bg: '1 излишен електрон' },
  per100bn: { en: 'per 100,000,000,000 atoms', bg: 'на 100 000 000 000 атома' },
  stillSticks: { en: 'and the balloon still sticks', bg: 'и балонът пак залепва' },
  wool: { en: 'wool', bg: 'вълна' },
  glass: { en: 'glass', bg: 'стъкло' },
  silk: { en: 'silk', bg: 'коприна' },
  hop: { en: 'electrons hop across', bg: 'електроните прескачат' },
  weakGrip: { en: 'weak grip', bg: 'слаба хватка' },
  strongGrip: { en: 'strong grip', bg: 'силна хватка' },
  moreContact: { en: 'more rubbing = more contact points', bg: 'повече триене = повече допирни точки' },
  givers: { en: 'gives electrons away → becomes +', bg: 'дава електрони → става +' },
  grabbers: { en: 'grabs electrons → becomes −', bg: 'грабва електрони → става −' },
  before: { en: 'before', bg: 'преди' },
  after: { en: 'after', bg: 'след' },
  total: { en: 'total', bg: 'общо' },
  nothingMade: { en: 'nothing made, nothing destroyed', bg: 'нищо не се създава, нищо не изчезва' },
  franklinPos: { en: '“positive”', bg: '„положителен“' },
  franklinNeg: { en: '“negative”', bg: '„отрицателен“' },
  glassRod: { en: 'rubbed glass', bg: 'натрито стъкло' },
  amberRod: { en: 'rubbed amber', bg: 'натрит кехлибар' },
  reallyMissing: { en: 'electrons missing', bg: 'липсват електрони' },
  reallyExtra: { en: 'extra electrons', bg: 'излишни електрони' },
  paper: { en: 'paper', bg: 'хартия' },
  nearPlus: { en: 'near side turns +', bg: 'близката страна става +' },
  pulled: { en: 'so the paper is pulled in', bg: 'затова хартията се привлича' },
  finger: { en: 'your charged finger', bg: 'зареденият ти пръст' },
  doorknob: { en: 'metal doorknob', bg: 'метална дръжка' },
  jump: { en: 'electrons jump the gap', bg: 'електроните прескачат' },
  drain: { en: 'electrons drain away', bg: 'електроните се оттичат' },
  earth: { en: 'Earth (ground)', bg: 'Земя (маса)' },
  water: { en: 'water in the air', bg: 'вода във въздуха' },
  leak: { en: 'carries charge away', bg: 'отнася заряда' },
  feel: { en: 'you feel it above ~3,000 V', bg: 'усещаш я над ~3000 V' },
  harm: { en: 'a chip can be harmed by far less', bg: 'чипът се поврежда от много по-малко' },
  touchMetal: { en: 'touch metal first!', bg: 'първо докосни метал!' },
  pulledIn: { en: 'proton: pulled in', bg: 'протон: привлича се' },
  pushedAway: { en: 'electron: pushed away', bg: 'електрон: отблъсква се' },
  ignores: { en: 'neutron: nothing happens', bg: 'неутрон: нищо не става' },
  chargedAmber: { en: 'charged amber', bg: 'зареден кехлибар' },
  neutron: { en: 'neutron', bg: 'неутрон' },
  massWord: { en: 'mass', bg: 'маса' },
  chargeWord: { en: 'charge', bg: 'заряд' },
  relMass: { en: 'mass compared with an electron', bg: 'маса, сравнена с електрона' },
  feelsGravity: { en: 'feels gravity', bg: 'усеща гравитация' },
  feelsElectric: { en: 'feels electric force', bg: 'усеща електр. сила' },
  onlyPulls: { en: 'only pulls', bg: 'само привлича' },
  pullsPushes: { en: 'pulls or pushes', bg: 'привлича и отблъсква' },
  strongNear: { en: 'strong close by', bg: 'силно отблизо' },
  weakFar: { en: 'weak far away', bg: 'слабо отдалеч' },
  fieldWord: { en: 'electric field', bg: 'електрическо поле' },
  protonsMinus: { en: 'protons − electrons = charge', bg: 'протони − електрони = заряд' },
  whyAmber: { en: 'Why is amber charged?', bg: 'Защо кехлибарът е зареден?' },
  becauseE: { en: 'extra electrons', bg: 'има излишни електрони' },
  whyElectron: { en: 'Why is an electron charged?', bg: 'Защо електронът е зареден?' },
  justIs: { en: 'it just is', bg: 'просто е такъв' },
  battery: { en: 'battery: electron pump', bg: 'батерия: помпа за електрони' },
  current: { en: 'a steady flow = electric current', bg: 'постоянен поток = електричен ток' },
  lamp: { en: 'lamp', bg: 'лампа' },
} satisfies Record<string, Record<Lang, string>>;

type Key = keyof typeof T;

// ---------- Building blocks ----------

/** A charge: '+' proton, '-' electron, '0' neutron. */
function Q({ x = 0, y = 0, r = 10, s }: { x?: number; y?: number; r?: number; s: '+' | '-' | '0' }) {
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
function Tx({ x, y, s = 16, c = C.ink, a = 'middle', w = 600, lines, children }: { x: number; y: number; s?: number; c?: string; a?: string; w?: number; lines?: string[]; children?: ComponentChildren }) {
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

function Lead({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <g class="lead-line" stroke={C.soft} stroke-width={1.5}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <circle cx={x2} cy={y2} r={2.5} fill={C.soft} />
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, c = C.soft, w = 3 }: { x1: number; y1: number; x2: number; y2: number; c?: string; w?: number }) {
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
function Nucleus({ cx, cy, p, n, r = 6 }: { cx: number; cy: number; p: number; n: number; r?: number }) {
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
function Atom({ cx, cy, p, n, shells, R, er = 8, nr = 6, speed = 1, ringOpacity = 1 }: { cx: number; cy: number; p: number; n: number; shells: number[]; R: number; er?: number; nr?: number; speed?: number; ringOpacity?: number }) {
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
function Block({ x, y, w, h, fill, label, cols, rows, extraE = 0, missingE = 0 }: { x: number; y: number; w: number; h: number; fill: string; label?: string; cols: number; rows: number; extraE?: number; missingE?: number }) {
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

function Badge({ x, y, text, c }: { x: number; y: number; text: string; c: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={22} fill={c} />
      <Tx x={x} y={y + 7} s={20} c="#fff" w={800}>
        {text}
      </Tx>
    </g>
  );
}

function Svg({ label, children }: { label: string; children: ComponentChildren }) {
  return (
    <svg class="diagram" viewBox="0 0 400 460" role="img" aria-label={label} preserveAspectRatio="xMidYMid meet" font-family="inherit">
      {children}
    </svg>
  );
}

// ---------- The diagrams ----------

type D = (t: (k: Key) => string, lang: Lang) => JSX.Element;

const amberBlob = (x: number, y: number, s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 10 C-70 -30 -30 -55 5 -50 C45 -48 70 -20 62 15 C55 48 15 60 -20 52 C-45 46 -55 35 -60 10 Z" fill={C.amber} />
    <path d="M-35 -25 C-20 -40 5 -42 20 -36" stroke="#ffd79a" stroke-width={6} fill="none" stroke-linecap="round" opacity={0.8} />
  </g>
);

const diagrams: Record<string, D> = {
  zoom: (t) => (
    <g>
      {amberBlob(85, 350, 0.9)}
      <circle cx={100} cy={330} r={9} fill="none" stroke={C.ink} stroke-width={2} />
      <line x1={93} y1={323} x2={160} y2={240} stroke={C.soft} stroke-width={1.5} stroke-dasharray="4 4" />
      <line x1={108} y1={324} x2={330} y2={260} stroke={C.soft} stroke-width={1.5} stroke-dasharray="4 4" />
      <circle cx={250} cy={165} r={128} fill="#0b0d14" stroke={C.ink} stroke-width={2.5} />
      <Atom cx={250} cy={165} p={6} n={6} shells={[2, 4]} R={105} er={8} nr={6} />
      <Tx x={85} y={420} s={16}>{t('amber')}</Tx>
      <Tx x={250} y={322} s={15} c={C.soft} lines={[t('oneAtom'), t('zoomTimes')]} />
    </g>
  ),

  atom: (t) => (
    <g>
      <Atom cx={200} cy={225} p={6} n={6} shells={[2, 4]} R={160} er={10} nr={9} />
      <Lead x1={110} y1={70} x2={192} y2={214} />
      <Tx x={110} y={42} s={17}>{t('nucleus')}</Tx>
      <Tx x={110} y={62} s={14} c={C.soft}>{t('nucleusParts')}</Tx>
      <Tx x={320} y={42} s={17} c={C.e}>{t('electrons')}</Tx>
      <Tx x={200} y={440} s={13} c={C.soft}>{t('notToScale')}</Tx>
    </g>
  ),

  stadium: (t) => (
    <g>
      <ellipse cx={200} cy={225} rx={180} ry={135} fill="#2a2f3e" />
      <ellipse cx={200} cy={225} rx={160} ry={115} fill="#3b4256" />
      <ellipse cx={200} cy={225} rx={130} ry={88} fill="#2f7a4a" />
      <rect x={110} y={170} width={180} height={110} fill="none" stroke="#9fe0b4" stroke-width={2} opacity={0.6} />
      <line x1={200} y1={170} x2={200} y2={280} stroke="#9fe0b4" stroke-width={2} opacity={0.6} />
      <circle cx={200} cy={225} r={22} fill="none" stroke="#9fe0b4" stroke-width={2} opacity={0.6} />
      <circle cx={200} cy={225} r={10} fill={C.p} opacity={0.35}>
        <animate attributeName="r" values="6;16;6" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx={200} cy={225} r={3.5} fill={C.p} />
      <Lead x1={260} y1={378} x2={203} y2={229} />
      <Tx x={200} y={60} s={19}>{t('stadium')}</Tx>
      <Tx x={200} y={400} s={18} c={C.p}>{t('pea')}</Tx>
      <Tx x={200} y={428} s={14} c={C.soft}>{t('emptySpace')}</Tx>
    </g>
  ),

  'charge-test': (t) => {
    const lane = (y: number, s: '+' | '-' | '0', from: number, to: number, label: string, c: string) => (
      <g>
        <line x1={125} y1={y} x2={375} y2={y} stroke={C.line} stroke-width={1.5} stroke-dasharray="3 6" />
        <g>
          <animateTransform attributeName="transform" type="translate" values={`${from} ${y};${from} ${y};${to} ${y};${to} ${y};${from} ${y}`} keyTimes="0;0.15;0.55;0.92;1" dur="4s" repeatCount="indefinite" />
          <Q r={20} s={s} />
        </g>
        <Tx x={250} y={y + 45} s={16} c={c}>{label}</Tx>
      </g>
    );
    return (
      <g>
        <rect x={25} y={80} width={70} height={310} rx={30} fill={C.amber} />
        {[120, 178, 236, 294, 352].map((y) => <Q key={y} x={60} y={y} r={13} s="-" />)}
        <Tx x={25} y={60} s={16} c={C.amber} a="start">{t('chargedAmber')}</Tx>
        {lane(125, '+', 320, 130, t('pulledIn'), C.p)}
        {lane(235, '-', 160, 350, t('pushedAway'), C.e)}
        {lane(345, '0', 245, 245, t('ignores'), C.soft)}
      </g>
    );
  },

  'charge-id': (t, lang) => {
    const n = (x: number) => x.toLocaleString(lang === 'bg' ? 'fr-FR' : 'en-US').replace(/\s/g, '');
    const idCard = (y: number, s: '+' | '-' | '0', name: string, mass: string, charge: string, c: string) => (
      <g>
        <rect x={35} y={y} width={330} height={112} rx={14} fill="#1b1f2c" stroke={c} stroke-width={2} />
        <rect x={50} y={y + 15} width={82} height={82} rx={10} fill="#0b0d14" />
        <Q x={91} y={y + 56} r={26} s={s} />
        <Tx x={152} y={y + 36} s={20} a="start" w={800}>{name}</Tx>
        <Tx x={152} y={y + 64} s={16} a="start" c={C.soft}>{`${t('massWord')}: ${mass}`}</Tx>
        <Tx x={152} y={y + 92} s={19} a="start" c={c} w={800}>{`${t('chargeWord')}: ${charge}`}</Tx>
      </g>
    );
    return (
      <g>
        {idCard(30, '-', t('electron'), n(1), '−1', C.e)}
        {idCard(158, '+', t('proton'), n(1836), '+1', C.p)}
        {idCard(286, '0', t('neutron'), n(1839), '0', C.soft)}
        <Tx x={200} y={428} s={13} c={C.soft}>{t('relMass')}</Tx>
      </g>
    );
  },

  'charge-gravity': (t) => (
    <g>
      <rect x={12} y={70} width={182} height={300} rx={16} fill="#151927" />
      <rect x={206} y={70} width={182} height={300} rx={16} fill="#151927" />
      <Tx x={103} y={50} s={22} w={800}>{t('massWord')}</Tx>
      <Tx x={297} y={50} s={22} w={800} c={C.spark}>{t('chargeWord')}</Tx>
      <clipPath id="grav-clip"><rect x={12} y={70} width={182} height={300} rx={16} /></clipPath>
      <g clip-path="url(#grav-clip)">
        <circle cx={103} cy={450} r={130} fill="#2f7a4a" />
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 190;0 190;0 0" keyTimes="0;0.2;0.55;0.95;1" calcMode="spline" keySplines="0 0 1 1;0.6 0 1 0.7;0 0 1 1;0 0 1 1" dur="3s" repeatCount="indefinite" />
          <circle cx={103} cy={112} r={17} fill="#e2453c" />
          <path d="M103 97 q2 -10 9 -13" stroke="#8a5a2b" stroke-width={3} fill="none" />
        </g>
        <Arrow x1={150} y1={150} x2={150} y2={225} c={C.green} />
      </g>
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;22 0;0 0" dur="3s" repeatCount="indefinite" />
        <Q x={240} y={145} r={20} s="+" />
      </g>
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;-22 0;0 0" dur="3s" repeatCount="indefinite" />
        <Q x={354} y={145} r={20} s="-" />
      </g>
      <Arrow x1={245} y1={185} x2={285} y2={185} c={C.green} />
      <Arrow x1={349} y1={185} x2={309} y2={185} c={C.green} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;-22 0;0 0" dur="3s" repeatCount="indefinite" />
        <Q x={274} y={275} r={20} s="-" />
      </g>
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;22 0;0 0" dur="3s" repeatCount="indefinite" />
        <Q x={320} y={275} r={20} s="-" />
      </g>
      <Arrow x1={285} y1={315} x2={245} y2={315} c={C.spark} />
      <Arrow x1={309} y1={315} x2={349} y2={315} c={C.spark} />
      <Tx x={103} y={400} s={15}>{t('feelsGravity')}</Tx>
      <Tx x={103} y={424} s={15} c={C.green}>{t('onlyPulls')}</Tx>
      <Tx x={297} y={400} s={15}>{t('feelsElectric')}</Tx>
      <Tx x={297} y={424} s={15} c={C.spark}>{t('pullsPushes')}</Tx>
    </g>
  ),

  field: (t) => {
    const cx = 200;
    const cy = 215;
    const at = (r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const dirs = Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2 + Math.PI / 12);
    return (
      <g>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={cx} cy={cy} r={34} fill="none" stroke={C.p} stroke-width={2} opacity={0}>
            <animate attributeName="r" values="34;170" dur="3.6s" begin={`${-i * 1.2}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0" dur="3.6s" begin={`${-i * 1.2}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {dirs.map((a, i) => {
          const [x1, y1] = at(46, a);
          const [x2, y2] = at(90, a);
          const [x3, y3] = at(108, a);
          const [x4, y4] = at(132, a);
          const [x5, y5] = at(150, a);
          const [x6, y6] = at(164, a);
          return (
            <g key={i}>
              <Arrow x1={x1} y1={y1} x2={x2} y2={y2} c={C.p} w={4} />
              <g opacity={0.65}><Arrow x1={x3} y1={y3} x2={x4} y2={y4} c={C.p} w={2.5} /></g>
              <g opacity={0.4}><Arrow x1={x5} y1={y5} x2={x6} y2={y6} c={C.p} w={1.5} /></g>
            </g>
          );
        })}
        <Q x={cx} y={cy} r={34} s="+" />
        <g>
          <animateTransform attributeName="transform" type="translate" values="372 215;372 215;252 215;252 215;372 215" keyTimes="0;0.15;0.6;0.92;1" calcMode="spline" keySplines="0 0 1 1;0.7 0 1 0.6;0 0 1 1;0 0 1 1" dur="4s" repeatCount="indefinite" />
          <Q r={14} s="-" />
        </g>
        <Tx x={200} y={28} s={18} c={C.p}>{t('fieldWord')}</Tx>
        <Tx x={200} y={416} s={16}>{t('strongNear')}</Tx>
        <Tx x={200} y={440} s={14} c={C.soft}>{t('weakFar')}</Tx>
      </g>
    );
  },

  'charge-count': (t) => {
    const row = (y: number, p: number, e: number, sum: string, c: string) => (
      <g>
        <rect x={20} y={y} width={360} height={92} rx={14} fill="#151927" />
        {Array.from({ length: p }, (_, i) => <Q key={`p${i}`} x={46 + i * 32} y={y + 28} r={12} s="+" />)}
        {Array.from({ length: e }, (_, i) => <Q key={`e${i}`} x={46 + i * 32} y={y + 64} r={12} s="-" />)}
        {/* ring the charges that have no partner */}
        {Array.from({ length: Math.abs(p - e) }, (_, i) => (
          <circle key={`r${i}`} cx={46 + (Math.min(p, e) + i) * 32} cy={y + (p > e ? 28 : 64)} r={15} fill="none" stroke={C.spark} stroke-width={2.5}>
            <animate attributeName="opacity" values="1;0.2;1" dur="1.4s" repeatCount="indefinite" />
          </circle>
        ))}
        <Tx x={222} y={y + 53} s={18} a="start" c={C.soft}>{`${p} − ${e} =`}</Tx>
        <Tx x={345} y={y + 57} s={30} w={800} c={c}>{sum}</Tx>
      </g>
    );
    return (
      <g>
        <Tx x={200} y={50} s={18}>{t('protonsMinus')}</Tx>
        {row(80, 4, 4, '0', C.green)}
        {row(190, 3, 5, '−2', C.e)}
        {row(300, 5, 3, '+2', C.p)}
      </g>
    );
  },

  'charge-why': (t) => (
    <g>
      <Tx x={200} y={45} s={18}>{t('whyAmber')}</Tx>
      {amberBlob(200, 110, 0.75)}
      {[178, 200, 222].map((x) => <Q key={x} x={x} y={112} r={8} s="-" />)}
      <Tx x={200} y={180} s={17} c={C.amber}>{`→ ${t('becauseE')}`}</Tx>
      <Arrow x1={200} y1={196} x2={200} y2={228} />
      <Tx x={200} y={258} s={18}>{t('whyElectron')}</Tx>
      <Q x={200} y={318} r={36} s="-" />
      {[0, 1].map((i) => (
        <circle key={i} cx={200} cy={318} r={36} fill="none" stroke={C.e} stroke-width={2}>
          <animate attributeName="r" values="36;70" dur="2.4s" begin={`${-i * 1.2}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;0" dur="2.4s" begin={`${-i * 1.2}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <Tx x={200} y={420} s={19} c={C.e} w={800}>{`→ ${t('justIs')}`}</Tx>
    </g>
  ),

  'two-charges': (t) => (
    <g>
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="3s" repeatCount="indefinite" />
        <Q x={110} y={200} r={52} s="+" />
      </g>
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 -8;0 0;0 -8" dur="3s" repeatCount="indefinite" />
        <Q x={290} y={200} r={52} s="-" />
      </g>
      <Tx x={110} y={295} s={20}>{t('proton')}</Tx>
      <Tx x={110} y={320} s={16} c={C.p}>{t('positive')}</Tx>
      <Tx x={290} y={295} s={20}>{t('electron')}</Tx>
      <Tx x={290} y={320} s={16} c={C.e}>{t('negative')}</Tx>
      <Tx x={200} y={395} s={15} c={C.soft}>{t('sameSize')}</Tx>
    </g>
  ),

  forces: (t) => {
    const row = (y: number, a: '+' | '-', b: '+' | '-', attract: boolean) => {
      const near = attract ? 40 : -40;
      return (
        <g>
          <g>
            <animateTransform attributeName="transform" type="translate" values={`0 0;${near} 0;${near} 0;0 0`} keyTimes="0;0.45;0.7;1" dur="3s" repeatCount="indefinite" />
            <Q x={130} y={y} r={26} s={a} />
          </g>
          <g>
            <animateTransform attributeName="transform" type="translate" values={`0 0;${-near} 0;${-near} 0;0 0`} keyTimes="0;0.45;0.7;1" dur="3s" repeatCount="indefinite" />
            <Q x={270} y={y} r={26} s={b} />
          </g>
          {attract ? (
            <g>
              <Arrow x1={162} y1={y} x2={190} y2={y} c={C.green} />
              <Arrow x1={238} y1={y} x2={210} y2={y} c={C.green} />
            </g>
          ) : (
            <g>
              <Arrow x1={98} y1={y} x2={60} y2={y} c={C.spark} />
              <Arrow x1={302} y1={y} x2={340} y2={y} c={C.spark} />
            </g>
          )}
        </g>
      );
    };
    return (
      <g>
        <Tx x={200} y={50} s={18} c={C.green}>{t('attract')}</Tx>
        {row(100, '+', '-', true)}
        <Tx x={200} y={190} s={18} c={C.spark}>{t('repel')}</Tx>
        {row(240, '-', '-', false)}
        {row(350, '+', '+', false)}
      </g>
    );
  },

  neutral: (t) => (
    <g>
      <Atom cx={200} cy={180} p={3} n={4} shells={[2, 1]} R={125} er={11} nr={10} />
      <Tx x={200} y={30} s={16} c={C.soft}>{t('lithium')}</Tx>
      <Q x={70} y={360} r={12} s="+" />
      <Tx x={92} y={366} s={17} a="start">{`${t('threeP')}: +3`}</Tx>
      <Q x={70} y={395} r={12} s="-" />
      <Tx x={92} y={401} s={17} a="start">{`${t('threeE')}: −3`}</Tx>
      <Tx x={200} y={444} s={18} c={C.green}>{t('total0')}</Tx>
    </g>
  ),

  mass: (t) => (
    <g>
      <defs>
        <pattern id="dots-mass" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="3" fill={C.e} />
        </pattern>
      </defs>
      <Tx x={200} y={60} s={18}>{t('balance')}</Tx>
      <polygon points="200,330 170,390 230,390" fill={C.line} />
      <rect x={30} y={322} width={340} height={9} rx={4} fill={C.soft} />
      <Q x={95} y={292} r={28} s="+" />
      <rect x={235} y={155} width={120} height={165} rx={8} fill="url(#dots-mass)" stroke={C.e} stroke-width={2} />
      <Tx x={95} y={250} s={17} c={C.p}>{t('oneProton')}</Tx>
      <Tx x={295} y={140} s={17} c={C.e}>{t('e1836')}</Tx>
    </g>
  ),

  crookes: (t) => (
    <g>
      <path d="M40 190 Q40 150 80 150 L300 150 Q370 150 370 225 Q370 300 300 300 L80 300 Q40 300 40 260 Z" fill="#9fd6ea22" stroke={C.glass} stroke-width={2.5} />
      <rect x={58} y={195} width={10} height={60} rx={3} fill={C.e} />
      <line x1={63} y1={195} x2={63} y2={120} stroke={C.soft} stroke-width={2} />
      <rect x={250} y={150} width={10} height={24} fill={C.p} />
      <line x1={255} y1={150} x2={255} y2={120} stroke={C.soft} stroke-width={2} />
      <line x1={63} y1={120} x2={140} y2={120} stroke={C.soft} stroke-width={2} />
      <line x1={255} y1={120} x2={180} y2={120} stroke={C.soft} stroke-width={2} />
      <rect x={140} y={105} width={40} height={30} rx={4} fill={C.line} />
      <Tx x={160} y={126} s={14}>⚡</Tx>
      <line x1={70} y1={225} x2={362} y2={225} stroke={C.green} stroke-width={14} opacity={0.25} />
      <line x1={70} y1={225} x2={362} y2={225} stroke={C.green} stroke-width={4} stroke-dasharray="6 14">
        <animate attributeName="stroke-dashoffset" from="40" to="0" dur="0.6s" repeatCount="indefinite" />
      </line>
      <ellipse cx={364} cy={225} rx={8} ry={60} fill={C.green} opacity={0.5}>
        <animate attributeName="opacity" values="0.3;0.7;0.3" dur="1.5s" repeatCount="indefinite" />
      </ellipse>
      <Tx x={63} y={330} s={15} c={C.e}>{t('cathode')}</Tx>
      <Tx x={255} y={95} s={15} c={C.p}>{t('anode')}</Tx>
      <Tx x={200} y={265} s={16} c={C.green}>{t('rays')}</Tx>
      <Tx x={330} y={330} s={15} c={C.green}>{t('glow')}</Tx>
      <Tx x={200} y={390} s={14} c={C.soft}>{t('vacuum')}</Tx>
    </g>
  ),

  stoney: (t) => (
    <g>
      {amberBlob(200, 105, 0.85)}
      <Tx x={200} y={205} s={30} c={C.amber} w={700}>ēlektron</Tx>
      <Tx x={200} y={232} s={15} c={C.soft}>{t('greekAmber')}</Tx>
      <Arrow x1={200} y1={250} x2={200} y2={295} c={C.soft} />
      <Q x={200} y={335} r={22} s="-" />
      <Tx x={200} y={395} s={30} c={C.e} w={700}>electron</Tx>
      <Tx x={200} y={425} s={15} c={C.soft}>{t('unitCharge')}</Tx>
    </g>
  ),

  thomson: (t) => (
    <g>
      <path d="M30 180 Q30 150 60 150 L340 150 Q370 150 370 180 L370 290 Q370 320 340 320 L60 320 Q30 320 30 290 Z" fill="#9fd6ea18" stroke={C.glass} stroke-width={2.5} />
      <rect x={160} y={162} width={120} height={22} rx={5} fill={C.p} />
      <Tx x={220} y={179} s={17} c="#fff" w={800}>+   +   +</Tx>
      <rect x={160} y={286} width={120} height={22} rx={5} fill={C.e} />
      <Tx x={220} y={303} s={17} c="#fff" w={800}>−   −   −</Tx>
      <rect x={42} y={220} width={10} height={30} rx={3} fill={C.e} />
      <path d="M55 235 L160 235 Q230 235 360 175" fill="none" stroke={C.green} stroke-width={12} opacity={0.22} />
      <path d="M55 235 L160 235 Q230 235 360 175" fill="none" stroke={C.green} stroke-width={4} stroke-dasharray="6 14">
        <animate attributeName="stroke-dashoffset" from="40" to="0" dur="0.6s" repeatCount="indefinite" />
      </path>
      <path d="M160 235 L360 235" fill="none" stroke={C.soft} stroke-width={1.5} stroke-dasharray="3 6" />
      <Tx x={200} y={385} s={17} c={C.green}>{t('bendsPlus')}</Tx>
      <Tx x={200} y={410} s={16} c={C.soft}>{t('soNegative')}</Tx>
    </g>
  ),

  plum: (t) => {
    const pts = [[150, 160], [240, 140], [285, 215], [130, 245], [205, 220], [175, 300], [265, 290], [215, 355], [120, 330], [300, 350]];
    return (
      <g>
        <circle cx={205} cy={250} r={150} fill="#ff5a4e33" stroke={C.p} stroke-width={2} />
        {Array.from({ length: 14 }, (_, i) => [95 + ((i * 53) % 220), 150 + ((i * 71) % 220)])
          .filter(([x, y]) => Math.hypot(x - 205, y - 250) < 135)
          .map(([x, y]) => (
            <Tx key={x} x={x} y={y} s={18} c={C.p} w={800}>+</Tx>
          ))}
        {pts.map(([x, y], i) => (
          <g key={i}>
            <animateTransform attributeName="transform" type="translate" values={`0 0;${(i % 3) - 1} ${((i + 1) % 3) - 1};0 0`} dur={`${0.4 + (i % 4) * 0.1}s`} repeatCount="indefinite" />
            <Q x={x} y={y} r={12} s="-" />
          </g>
        ))}
        <Tx x={205} y={60} s={18} c={C.p}>{t('pudding')}</Tx>
        <Tx x={205} y={84} s={16} c={C.e}>{t('plums')}</Tx>
        <Tx x={205} y={440} s={14} c={C.soft}>{t('wrongModel')}</Tx>
      </g>
    );
  },

  millikan: (t, lang) => (
    <g>
      <rect x={50} y={95} width={300} height={14} rx={4} fill={C.p} />
      <Tx x={200} y={85} s={18} c={C.p}>+ + + + + + +</Tx>
      <rect x={50} y={330} width={300} height={14} rx={4} fill={C.e} />
      <Tx x={200} y={368} s={18} c={C.e}>− − − − − − −</Tx>
      <circle cx={110} cy={130} r={6} fill={C.gold} opacity={0.6}>
        <animate attributeName="cy" values="120;320" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx={300} cy={150} r={5} fill={C.gold} opacity={0.6}>
        <animate attributeName="cy" values="120;320" dur="5s" begin="-2s" repeatCount="indefinite" />
      </circle>
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="2.5s" repeatCount="indefinite" />
        <circle cx={200} cy={220} r={14} fill={C.gold} />
        <Q x={200} y={220} r={6} s="-" />
        <Arrow x1={200} y1={198} x2={200} y2={140} c={C.green} />
        <Arrow x1={200} y1={242} x2={200} y2={300} c={C.soft} />
      </g>
      <Tx x={215} y={165} s={14} c={C.green} a="start">{t('elecPull')}</Tx>
      <Tx x={215} y={285} s={14} c={C.soft} a="start">{t('gravity')}</Tx>
      <Tx x={185} y={225} s={14} c={C.gold} a="end">{t('oilDrop')}</Tx>
      <Tx x={200} y={410} s={15} c={C.soft}>{t('packet')}</Tx>
      <Tx x={200} y={438} s={20} c={C.ink}>{lang === 'bg' ? '1,6 × 10⁻¹⁹ C' : '1.6 × 10⁻¹⁹ C'}</Tx>
    </g>
  ),

  rutherford: (t) => {
    const paths = [
      'M30 150 L380 150',
      'M30 190 L380 190',
      'M30 230 L230 230 L380 205',
      'M30 270 L380 270',
      'M30 310 L380 310',
      'M30 245 L222 245 L40 180',
    ];
    return (
      <g>
        <rect x={222} y={110} width={16} height={240} fill={C.gold} opacity={0.9} />
        {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={230} cy={125 + i * 30} r={2.5} fill="#5a3d00" />)}
        {paths.map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke={i === 5 ? C.spark : C.soft} stroke-width={1.2} stroke-dasharray="3 6" opacity={0.6} />
            <circle r={6} fill={i === 5 ? C.spark : C.p}>
              <animateMotion {...({ path: d } as object)} dur={i === 5 ? '2.4s' : '2s'} begin={`${-i * 0.35}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
        <Tx x={230} y={95} s={16} c={C.gold}>{t('goldFoil')}</Tx>
        <Tx x={80} y={120} s={15} c={C.p}>{t('alpha')}</Tx>
        <Tx x={200} y={390} s={16} c={C.soft}>{t('mostThrough')}</Tx>
        <Tx x={200} y={416} s={16} c={C.spark}>{t('bounce')}</Tx>
      </g>
    );
  },

  outer: (t) => (
    <g>
      <Atom cx={200} cy={230} p={11} n={12} shells={[2, 8]} R={105} er={8} nr={6} />
      <circle cx={200} cy={230} r={165} fill="none" stroke={C.line} stroke-width={1.5} stroke-dasharray="6 6" />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -55;0 -55;0 0" keyTimes="0;0.4;0.6;0.8;1" dur="5s" repeatCount="indefinite" />
        <Q x={200} y={65} r={11} s="-" />
      </g>
      <Tx x={232} y={60} s={16} c={C.spark} a="start">{t('loose')}</Tx>
      <Tx x={200} y={445} s={15} c={C.soft}>{`${t('tight')}: 2 + 8`}</Tx>
    </g>
  ),

  'ion-neg': (t) => (
    <g>
      <Atom cx={180} cy={220} p={3} n={4} shells={[2, 1]} R={110} er={10} nr={9} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="120 -120;0 0;0 0;120 -120" keyTimes="0;0.35;0.85;1" dur="4s" repeatCount="indefinite" />
        <Q x={250} y={135} r={10} s="-" />
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.33;0.4;0.85;1" dur="4s" repeatCount="indefinite" />
        <Badge x={330} y={340} text="−1" c={C.e} />
      </g>
      <Tx x={200} y={400} s={17} c={C.e}>{t('gains')}</Tx>
      <Tx x={200} y={428} s={19} c={C.ink}>{`→ ${t('negIon')}`}</Tx>
    </g>
  ),

  'ion-pos': (t) => (
    <g>
      <Atom cx={180} cy={220} p={3} n={4} shells={[2, 0]} R={110} er={10} nr={9} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;150 -150;150 -150" keyTimes="0;0.15;0.5;1" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;1;1;0" keyTimes="0;0.5;0.85;1" dur="4s" repeatCount="indefinite" />
        <Q x={290} y={220} r={10} s="-" />
      </g>
      <circle cx={290} cy={220} r={10} fill="none" stroke={C.soft} stroke-width={2} stroke-dasharray="3 3" />
      <g opacity={0}>
        <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.4;0.5;0.95;1" dur="4s" repeatCount="indefinite" />
        <Badge x={330} y={340} text="+1" c={C.p} />
      </g>
      <Tx x={200} y={400} s={17} c={C.p}>{`${t('loses')} → ${t('posIon')}`}</Tx>
      <Tx x={200} y={428} s={16} c={C.soft}>{t('missing')}</Tx>
    </g>
  ),

  object: (t) => (
    <g>
      <Block x={22} y={110} w={168} h={200} fill="#2a3a5a" cols={3} rows={4} extraE={3} />
      <Block x={210} y={110} w={168} h={200} fill="#5a2f2f" cols={3} rows={4} missingE={3} />
      <Badge x={106} y={70} text="−" c={C.e} />
      <Badge x={294} y={70} text="+" c={C.p} />
      <Tx x={106} y={362} s={16} c={C.e}>{t('extraE')}</Tx>
      <Tx x={106} y={385} s={16}>{`= ${t('negObj')}`}</Tx>
      <Tx x={294} y={362} s={16} c={C.p}>{t('missingE')}</Tx>
      <Tx x={294} y={385} s={16}>{`= ${t('posObj')}`}</Tx>
    </g>
  ),

  imbalance: (t) => (
    <g>
      <defs>
        <pattern id="dots-imb" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="2.2" fill="#555c6e" />
        </pattern>
      </defs>
      <rect x={20} y={40} width={360} height={280} rx={12} fill="url(#dots-imb)" />
      <circle cx={255} cy={185} r={16} fill={C.e} opacity={0.3}>
        <animate attributeName="r" values="8;26;8" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx={255} cy={185} r={5} fill={C.e} />
      <Tx x={200} y={365} s={19} c={C.e}>{t('oneExtra')}</Tx>
      <Tx x={200} y={392} s={17}>{t('per100bn')}</Tx>
      <Tx x={200} y={428} s={15} c={C.soft}>{t('stillSticks')}</Tx>
    </g>
  ),

  contact: (t) => (
    <g>
      <rect x={40} y={90} width={320} height={130} rx={16} fill={C.wool} />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${60 + i * 34} 100 q12 20 0 40 q-12 20 0 40`} stroke="#cbbf9f" stroke-width={3} fill="none" />
      ))}
      <rect x={40} y={226} width={320} height={130} rx={16} fill={C.amber} />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 44;0 44" keyTimes="0;0.3;0.6;1" dur="2.4s" begin={`${-i * 0.4}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;1;1;0" keyTimes="0;0.6;0.9;1" dur="2.4s" begin={`${-i * 0.4}s`} repeatCount="indefinite" />
          <Q x={75 + i * 50} y={200} r={9} s="-" />
        </g>
      ))}
      <Tx x={200} y={70} s={18}>{t('wool')}</Tx>
      <Tx x={200} y={385} s={18} c={C.amber}>{t('amber')}</Tx>
      <Tx x={200} y={420} s={16} c={C.e}>{`${t('hop')} ↓`}</Tx>
    </g>
  ),

  grip: (t) => (
    <g>
      <Nucleus cx={80} cy={220} p={4} n={4} r={9} />
      <Nucleus cx={320} cy={220} p={4} n={4} r={9} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="-40 0;-40 0;70 0;70 0;-40 0" keyTimes="0;0.2;0.55;0.9;1" dur="4s" repeatCount="indefinite" />
        <line x1={100} y1={220} x2={200} y2={220} stroke={C.wool} stroke-width={2} stroke-dasharray="5 5" />
        <line x1={200} y1={220} x2={300} y2={220} stroke={C.amber} stroke-width={6} />
        <Q x={200} y={220} r={14} s="-" />
      </g>
      <rect x={40} y={180} width={80} height={80} rx={40} fill="none" stroke={C.wool} stroke-width={3} />
      <rect x={280} y={180} width={80} height={80} rx={40} fill="none" stroke={C.amber} stroke-width={3} />
      <Tx x={80} y={150} s={18} c={C.wool}>{t('wool')}</Tx>
      <Tx x={80} y={295} s={15} c={C.soft}>{t('weakGrip')}</Tx>
      <Tx x={320} y={150} s={18} c={C.amber}>{t('amber')}</Tx>
      <Tx x={320} y={295} s={15} c={C.amber}>{t('strongGrip')}</Tx>
    </g>
  ),

  rubbing: (t) => (
    <g>
      <g>
        <animateTransform attributeName="transform" type="translate" values="-40 0;40 0;-40 0" dur="1.2s" repeatCount="indefinite" />
        <rect x={90} y={110} width={220} height={100} rx={16} fill={C.wool} />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d={`M${110 + i * 34} 118 q10 18 0 36 q-10 18 0 36`} stroke="#cbbf9f" stroke-width={3} fill="none" />
        ))}
      </g>
      <rect x={30} y={212} width={340} height={110} rx={16} fill={C.amber} />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} opacity={0}>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.7;1" dur="1.6s" begin={`${i * 0.16}s`} repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="0 0;0 40" dur="1.6s" begin={`${i * 0.16}s`} repeatCount="indefinite" />
          <Q x={60 + ((i * 3) % 10) * 31} y={222} r={7} s="-" />
        </g>
      ))}
      <Tx x={200} y={85} s={18}>{t('wool')}</Tx>
      <Tx x={200} y={350} s={18} c={C.amber}>{t('amber')}</Tx>
      <Tx x={200} y={395} s={16} c={C.soft}>{t('moreContact')}</Tx>
    </g>
  ),

  series: (t, lang) => {
    const items: [string, string][] = [
      ['rabbit fur', 'заешка кожа'],
      ['glass', 'стъкло'],
      ['human hair', 'човешка коса'],
      ['wool', 'вълна'],
      ['silk', 'коприна'],
      ['paper', 'хартия'],
      ['amber', 'кехлибар'],
      ['rubber balloon', 'гумен балон'],
      ['plastic wrap', 'фолио за храна'],
      ['PVC pipe', 'PVC тръба'],
      ['Teflon', 'тефлон'],
    ];
    return (
      <g>
        <defs>
          <linearGradient id="tribo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color={C.p} />
            <stop offset="1" stop-color={C.e} />
          </linearGradient>
        </defs>
        <rect x={60} y={70} width={16} height={320} rx={8} fill="url(#tribo)" />
        <Tx x={68} y={62} s={20} c={C.p} w={800}>+</Tx>
        <Tx x={68} y={414} s={22} c={C.e} w={800}>−</Tx>
        {items.map((it, i) => {
          const y = 84 + i * 29.5;
          const hl = i === 3 || i === 6;
          return (
            <g key={i}>
              <line x1={80} y1={y - 5} x2={100} y2={y - 5} stroke={C.soft} stroke-width={1.5} />
              <text x={110} y={y} font-size={hl ? 18 : 16} fill={hl ? (i === 6 ? C.amber : C.wool) : C.ink} font-weight={hl ? 800 : 500}>
                {it[lang === 'bg' ? 1 : 0]}
              </text>
            </g>
          );
        })}
        <Tx x={200} y={438} s={14} c={C.soft}>{t('givers')}</Tx>
        <Tx x={200} y={456} s={14} c={C.soft}>{t('grabbers')}</Tx>
      </g>
    );
  },

  'amber-wool': (t) => (
    <Transfer t={t} fromFill="#e9dfc8" toFill={C.amber} fromText={t('wool')} toText={t('amber')} />
  ),

  ledger: (t) => (
    <g>
      <polygon points="200,170 180,400 220,400" fill={C.line} />
      <rect x={40} y={160} width={320} height={10} rx={5} fill={C.soft} />
      <line x1={80} y1={170} x2={80} y2={230} stroke={C.soft} stroke-width={2} />
      <line x1={320} y1={170} x2={320} y2={230} stroke={C.soft} stroke-width={2} />
      <path d="M30 230 L130 230 Q80 270 30 230 Z" fill={C.soft} />
      <path d="M270 230 L370 230 Q320 270 270 230 Z" fill={C.soft} />
      <rect x={45} y={190} width={70} height={40} rx={8} fill={C.wool} />
      <Tx x={80} y={217} s={20} c="#5a2f2f" w={800}>+3</Tx>
      <rect x={285} y={190} width={70} height={40} rx={8} fill={C.amber} />
      <Tx x={320} y={217} s={20} c="#123" w={800}>−3</Tx>
      <Tx x={80} y={295} s={17}>{t('wool')}</Tx>
      <Tx x={320} y={295} s={17} c={C.amber}>{t('amber')}</Tx>
      <Tx x={200} y={90} s={22} w={800}>(+3) + (−3) = 0</Tx>
      <Tx x={200} y={440} s={16} c={C.green}>{t('nothingMade')}</Tx>
    </g>
  ),

  'glass-silk': (t) => (
    <Transfer t={t} fromFill={C.glass} toFill={C.silk} fromText={t('glass')} toText={t('silk')} />
  ),

  franklin: (t) => (
    <g>
      <Tx x={200} y={55} s={26} c={C.spark} w={800}>1747</Tx>
      <rect x={60} y={95} width={40} height={230} rx={14} fill={C.glass} opacity={0.85} />
      {[130, 170, 210, 250, 290].map((y) => <Tx key={y} x={80} y={y + 6} s={20} c={C.p} w={800}>+</Tx>)}
      <rect x={300} y={95} width={40} height={230} rx={14} fill={C.amber} />
      {[130, 170, 210, 250, 290].map((y) => <Tx key={y} x={320} y={y + 6} s={22} c="#173a6a" w={800}>−</Tx>)}
      <Tx x={80} y={355} s={15}>{t('glassRod')}</Tx>
      <Tx x={80} y={380} s={17} c={C.p}>{t('franklinPos')}</Tx>
      <Tx x={80} y={404} s={13} c={C.soft}>{t('reallyMissing')}</Tx>
      <Tx x={320} y={355} s={15}>{t('amberRod')}</Tx>
      <Tx x={320} y={380} s={17} c={C.e}>{t('franklinNeg')}</Tx>
      <Tx x={320} y={404} s={13} c={C.soft}>{t('reallyExtra')}</Tx>
      <path d="M170 300 C190 220 230 160 250 110 C232 170 210 230 182 300 Z" fill="#f4f0e6" />
      <line x1={176} y1={300} x2={168} y2={325} stroke="#f4f0e6" stroke-width={2.5} />
    </g>
  ),

  polarize: (t) => (
    <g>
      <rect x={20} y={190} width={140} height={46} rx={23} fill={C.amber} />
      {[45, 75, 105, 135].map((x) => <Tx key={x} x={x} y={220} s={22} c="#173a6a" w={800}>−</Tx>)}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;-60 0;-60 0;0 0" keyTimes="0;0.4;0.6;0.85;1" dur="4s" repeatCount="indefinite" />
        <rect x={240} y={160} width={120} height={106} rx={6} fill="#f4f0e6" />
        <Q x={258} y={190} r={8} s="+" />
        <Q x={258} y={236} r={8} s="+" />
        <g>
          <animateTransform attributeName="transform" type="translate" values="-50 0;0 0;0 0" keyTimes="0;0.3;1" dur="4s" repeatCount="indefinite" />
          <Q x={342} y={190} r={8} s="-" />
          <Q x={342} y={236} r={8} s="-" />
        </g>
      </g>
      <Tx x={90} y={170} s={16} c={C.amber}>{t('amber')}</Tx>
      <Tx x={300} y={140} s={16}>{t('paper')}</Tx>
      <Tx x={200} y={330} s={17} c={C.p}>{t('nearPlus')}</Tx>
      <Tx x={200} y={358} s={16} c={C.soft}>{t('pulled')}</Tx>
    </g>
  ),

  spark: (t) => (
    <g>
      <path d="M0 200 L120 200 Q160 200 160 225 Q160 250 120 250 L0 250 Z" fill="#e8b48e" />
      <path d="M118 205 Q148 207 150 225" stroke="#c98f6a" stroke-width={3} fill="none" />
      {[30, 60, 90].map((x) => <Q key={x} x={x} y={225} r={8} s="-" />)}
      <circle cx={300} cy={225} r={50} fill={C.gold} />
      <circle cx={285} cy={208} r={14} fill="#fff3c4" opacity={0.6} />
      <rect x={340} y={205} width={60} height={40} fill="#8c6f2a" />
      <path d="M162 222 L190 205 L182 228 L214 212 L206 236 L250 220" fill="none" stroke={C.spark} stroke-width={5} stroke-linejoin="round">
        <animate attributeName="opacity" values="0;1;0;0.8;0;0" keyTimes="0;0.05;0.12;0.18;0.25;1" dur="2s" repeatCount="indefinite" />
      </path>
      <circle cx={205} cy={222} r={30} fill={C.spark} opacity={0}>
        <animate attributeName="opacity" values="0;0.35;0;0" keyTimes="0;0.05;0.2;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <Tx x={80} y={180} s={15}>{t('finger')}</Tx>
      <Tx x={300} y={310} s={15}>{t('doorknob')}</Tx>
      <Tx x={200} y={390} s={18} c={C.spark}>{t('jump')}</Tx>
    </g>
  ),

  ground: (t) => (
    <g>
      <circle cx={200} cy={120} r={70} fill="#8a93a8" />
      <circle cx={180} cy={95} r={20} fill="#c4cad8" opacity={0.5} />
      {[[170, 105], [215, 95], [195, 140], [235, 130], [160, 140]].map(([x, y], i) => (
        <g key={i}>
          <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.2;0.6;0.95;1" dur="4s" begin={`${i * 0.15}s`} repeatCount="indefinite" />
          <Q x={x} y={y} r={9} s="-" />
        </g>
      ))}
      <line x1={200} y1={190} x2={200} y2={350} stroke={C.gold} stroke-width={6} />
      <line x1={200} y1={190} x2={200} y2={350} stroke={C.e} stroke-width={6} stroke-dasharray="4 18">
        <animate attributeName="stroke-dashoffset" from="0" to="-44" dur="0.8s" repeatCount="indefinite" />
      </line>
      <line x1={150} y1={352} x2={250} y2={352} stroke={C.ink} stroke-width={5} />
      <line x1={165} y1={368} x2={235} y2={368} stroke={C.ink} stroke-width={5} />
      <line x1={182} y1={384} x2={218} y2={384} stroke={C.ink} stroke-width={5} />
      <Tx x={200} y={35} s={17} c={C.e}>{t('drain')}</Tx>
      <Tx x={200} y={425} s={17}>{t('earth')}</Tx>
    </g>
  ),

  humidity: (t) => (
    <g>
      <path d="M20 330 Q200 230 380 330 L380 420 L20 420 Z" fill="#d84d6a" />
      {[70, 130, 200, 270, 330].map((x, i) => (
        <g key={i}>
          <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.3;0.55;0.95;1" dur="4s" begin={`${-i * 0.7}s`} repeatCount="indefinite" />
          <Q x={x} y={x === 200 ? 292 : x < 200 ? 302 + (200 - x) * 0.18 : 302 + (x - 200) * 0.18} r={9} s="-" />
        </g>
      ))}
      {[90, 180, 260, 340, 140].map((x, i) => (
        <g key={i}>
          <animateTransform attributeName="transform" type="translate" values="0 0;10 -180" dur="4s" begin={`${-i * 0.8}s`} repeatCount="indefinite" />
          <path d={`M${x} 250 q-12 18 0 26 q12 -8 0 -26 Z`} fill={C.glass} opacity={0.85} />
          <circle cx={x} cy={266} r={4} fill={C.e} />
        </g>
      ))}
      <Tx x={200} y={60} s={18} c={C.glass}>{t('water')}</Tx>
      <Tx x={200} y={85} s={16} c={C.soft}>{t('leak')}</Tx>
    </g>
  ),

  esd: (t) => (
    <g>
      <rect x={120} y={210} width={160} height={70} rx={6} fill="#1c1d22" stroke="#4a4d57" stroke-width={2} />
      <circle cx={132} cy={245} r={7} fill="#30323a" />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <rect x={132 + i * 21} y={196} width={8} height={14} fill="#c9ccd4" />
          <rect x={132 + i * 21} y={280} width={8} height={14} fill="#c9ccd4" />
        </g>
      ))}
      <Tx x={210} y={251} s={16} c="#d9dbe0" w={700}>74LS00</Tx>
      <rect x={182} y={20} width={36} height={140} rx={18} fill="#e8b48e" />
      <path d="M190 150 Q200 128 210 150" fill="none" stroke="#c98f6a" stroke-width={3} />
      <path d="M205 160 L190 180 L210 182 L196 206" fill="none" stroke={C.spark} stroke-width={4} stroke-linejoin="round">
        <animate attributeName="opacity" values="0;1;0;1;0;0" keyTimes="0;0.05;0.1;0.15;0.2;1" dur="2.2s" repeatCount="indefinite" />
      </path>
      <Tx x={200} y={345} s={16}>{t('feel')}</Tx>
      <Tx x={200} y={372} s={16} c={C.p}>{t('harm')}</Tx>
      <Tx x={200} y={415} s={19} c={C.green}>{t('touchMetal')}</Tx>
    </g>
  ),

  pump: (t) => {
    const loop = 'M90 120 L310 120 L310 330 L90 330 Z';
    return (
      <g>
        <path d={loop} fill="none" stroke="#c9884a" stroke-width={6} stroke-linejoin="round" />
        <rect x={60} y={180} width={60} height={90} rx={8} fill="#2d3142" stroke={C.ink} stroke-width={2} />
        <rect x={60} y={180} width={60} height={45} rx={8} fill={C.p} opacity={0.85} />
        <rect x={60} y={225} width={60} height={45} rx={8} fill={C.e} opacity={0.85} />
        <Tx x={90} y={210} s={20} c="#fff" w={800}>+</Tx>
        <Tx x={90} y={256} s={22} c="#fff" w={800}>−</Tx>
        <circle cx={310} cy={225} r={26} fill={C.spark} opacity={0.9}>
          <animate attributeName="opacity" values="0.7;1;0.7" dur="1s" repeatCount="indefinite" />
        </circle>
        <circle cx={310} cy={225} r={40} fill={C.spark} opacity={0.15} />
        {Array.from({ length: 10 }, (_, i) => (
          <circle key={i} r={7} fill={C.e}>
            {/* electrons leave the − terminal (bottom) and travel round to + */}
            <animateMotion {...({ path: "M90 270 L90 330 L310 330 L310 120 L90 120 L90 180" } as object)} dur="5s" begin={`${-i * 0.5}s`} repeatCount="indefinite" />
          </circle>
        ))}
        <Tx x={200} y={70} s={17}>{t('battery')}</Tx>
        <Tx x={355} y={190} s={14} c={C.spark}>{t('lamp')}</Tx>
        <Tx x={200} y={395} s={17} c={C.e}>{t('current')}</Tx>
      </g>
    );
  },
};

/** Shared scene: three electrons move from one material to the other, and the charge badges change. */
function Transfer({ t, fromFill, toFill, fromText, toText }: { t: (k: Key) => string; fromFill: string; toFill: string; fromText: string; toText: string }) {
  const dur = '5s';
  const rows = [150, 215, 280];
  return (
    <g>
      <rect x={20} y={110} width={160} height={220} rx={16} fill={fromFill} />
      <rect x={220} y={110} width={160} height={220} rx={16} fill={toFill} />
      {rows.map((y) => (
        <g key={y}>
          {/* each block: two + and − pairs per row */}
          <Q x={45} y={y} r={9} s="+" />
          <Q x={115} y={y} r={9} s="+" />
          <Q x={137} y={y} r={9} s="-" />
          <Q x={245} y={y} r={9} s="+" />
          <Q x={267} y={y} r={9} s="-" />
          <Q x={315} y={y} r={9} s="+" />
          <Q x={337} y={y} r={9} s="-" />
        </g>
      ))}
      {rows.map((y, k) => (
        <g key={`m${y}`}>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;224 24;224 24;0 0" keyTimes="0;0.15;0.45;0.92;1" dur={dur} begin={`${k * 0.15}s`} repeatCount="indefinite" />
          <Q x={67} y={y} r={9} s="-" />
        </g>
      ))}
      <Tx x={100} y={95} s={18}>{fromText}</Tx>
      <Tx x={300} y={95} s={18}>{toText}</Tx>
      {([
        [100, '+3', C.p],
        [300, '−3', C.e],
      ] as const).map(([x, b, cb]) => (
        <g key={x}>
          <g>
            <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.4;0.47;0.92;1" dur={dur} repeatCount="indefinite" />
            <Badge x={x} y={380} text="0" c={C.line} />
          </g>
          <g opacity={0}>
            <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.4;0.47;0.92;1" dur={dur} repeatCount="indefinite" />
            <Badge x={x} y={380} text={b} c={cb} />
          </g>
        </g>
      ))}
      <Tx x={200} y={445} s={15} c={C.soft}>{`${t('before')}: 0 + 0   →   ${t('after')}: (+3) + (−3)`}</Tx>
    </g>
  );
}

export const diagramNames = Object.keys(diagrams);

export default function Diagram({ name, lang, label }: { name: string; lang: Lang; label: string }) {
  const draw = diagrams[name];
  if (!draw) return null;
  return <Svg label={label}>{draw((k: Key) => T[k][lang], lang)}</Svg>;
}
