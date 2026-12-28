// Diagrams for Module 4, from power plant to plug. Each gets l(english, bulgarian) and draws in a 400×460 box.
// Direct current is drawn with Flow (electrons go round); alternating current with Sway (they rock on the spot).
import type { ComponentChildren, JSX } from 'preact';
import { Along, Arrow, BatteryBox, C, Cross, Flame, Flow, Glow, K, Lamp, Lead, Q, Show, Trip, Tx, Wire, type L } from './parts';

const P = { n: '#b48cf2', s: '#4fd0c0', wall: '#3a4054', iron: '#7d8494', water: '#3f8fe0', silicon: '#27406e' };
/** Easing that makes a back-and-forth animation move like a swing. */
const SWING = '0.36 0 0.64 1';

// ---------- Moving parts ----------

/** Rocks its children from side to side for ever. */
const Rock = ({ a, dur, dy = 0, children }: { a: number; dur: number; dy?: number; children: ComponentChildren }) => (
  <g>
    <animateTransform attributeName="transform" type="translate" values={`${-a} ${-dy};${a} ${dy};${-a} ${-dy}`} keyTimes="0;0.5;1" calcMode="spline" keySplines={`${SWING};${SWING}`} dur={`${dur}s`} repeatCount="indefinite" />
    {children}
  </g>
);

/** Electrons that rock along a path without getting anywhere: alternating current. `swing` is a share of the path. */
const Sway = ({ d, n, dur, r = 8, swing = 0.5 / n }: { d: string; n: number; dur: number; r?: number; swing?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const at = (i + 0.5) / n;
      const [a, b] = [Math.max(0, at - swing / 2).toFixed(4), Math.min(1, at + swing / 2).toFixed(4)];
      return (
        <g key={i}>
          <animateMotion {...({ path: d, keyPoints: `${a};${b};${a}`, keyTimes: '0;0.5;1', keySplines: `${SWING};${SWING}` } as object)} calcMode="spline" dur={`${dur}s`} repeatCount="indefinite" />
          <Q r={r} s="-" />
        </g>
      );
    })}
  </g>
);

const Spin = ({ x, y, dur, back = false, children }: { x: number; y: number; dur: number; back?: boolean; children: ComponentChildren }) => (
  <g transform={`translate(${x} ${y})`}>
    <g>
      <animateTransform attributeName="transform" type="rotate" from={back ? '360' : '0'} to={back ? '0' : '360'} dur={`${dur}s`} repeatCount="indefinite" />
      {children}
    </g>
  </g>
);

const Pulse = ({ x, y, r, c = C.spark, dur = 1.2, at = 0 }: { x: number; y: number; r: number; c?: string; dur?: number; at?: number }) => (
  <circle cx={x} cy={y} r={r} fill="none" stroke={c} stroke-width={3} opacity={0}>
    <animate attributeName="r" values={`${r};${r * 1.9}`} dur={`${dur}s`} begin={`${-at}s`} repeatCount="indefinite" />
    <animate attributeName="opacity" values="0.9;0" dur={`${dur}s`} begin={`${-at}s`} repeatCount="indefinite" />
  </circle>
);

const Heat = ({ x, y, c = C.spark, at = 0, s = 1 }: { x: number; y: number; c?: string; at?: number; s?: number }) => (
  <path d={`M${x} ${y} q${-7 * s} ${-9 * s} 0 ${-18 * s} q${7 * s} ${-9 * s} 0 ${-18 * s}`} fill="none" stroke={c} stroke-width={3.5} stroke-linecap="round">
    <animate attributeName="opacity" values="0;1;0" dur="1.4s" begin={`${-at}s`} repeatCount="indefinite" />
  </path>
);

// ---------- Things ----------

/** A bar magnet centred on 0, 0. */
const Magnet = ({ w = 90, h = 30 }: { w?: number; h?: number }) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w / 2} height={h} rx={4} fill={P.n} />
    <rect x={0} y={-h / 2} width={w / 2} height={h} rx={4} fill={P.s} />
    <Tx x={-w / 4} y={h * 0.2} s={h * 0.6} c="#14101f" w={800}>N</Tx>
    <Tx x={w / 4} y={h * 0.2} s={h * 0.6} c="#0c1f1d" w={800}>S</Tx>
  </g>
);

/** A turbine wheel centred on 0, 0. */
const Wheel = ({ r = 50, n = 8, c = '#a9b3c6' }: { r?: number; n?: number; c?: string }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <path key={i} d={`M-4 0 Q${-r * 0.32} ${-r * 0.6} ${-r * 0.08} ${-r} L${r * 0.2} ${-r * 0.92} Q${r * 0.02} ${-r * 0.5} 4 0 Z`} fill={c} stroke="#5b6478" stroke-width={1.5} transform={`rotate(${(i * 360) / n})`} />
    ))}
    <circle r={r * 0.2} fill="#5b6478" stroke={c} stroke-width={2} />
  </g>
);

const House = ({ x, y, s = 1, lit = true }: { x: number; y: number; s?: number; lit?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-46 0 V-50 L0 -88 L46 -50 V0 Z" fill="#55607a" stroke="#8792ad" stroke-width={3} stroke-linejoin="round" />
    <rect x={-28} y={-42} width={20} height={20} rx={2} fill={lit ? C.spark : '#242a39'} />
    <rect x={8} y={-42} width={20} height={42} rx={2} fill="#343c50" />
  </g>
);

const Pylon = ({ x, y, h = 120, c = '#8f98ab' }: { x: number; y: number; h?: number; c?: string }) => {
  const w = h * 0.2;
  return (
    <path d={`M${x - w} ${y} L${x} ${y - h} L${x + w} ${y} M${x - w * 0.66} ${y - h * 0.34} L${x + w * 0.66} ${y - h * 0.34} M${x - w * 1.5} ${y - h * 0.78} H${x + w * 1.5} M${x - w} ${y} L${x + w * 0.66} ${y - h * 0.34} M${x + w} ${y} L${x - w * 0.66} ${y - h * 0.34}`} fill="none" stroke={c} stroke-width={3} stroke-linejoin="round" />
  );
};

/** A power plant with a steaming cooling tower; the ground is at y. */
const Plant = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={-18} cy={-92} r={12} fill="#dfe5f0" opacity={0}>
        <animate attributeName="cy" values="-88;-140" dur="3s" begin={`${-i}s`} repeatCount="indefinite" />
        <animate attributeName="r" values="9;20" dur="3s" begin={`${-i}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0" dur="3s" begin={`${-i}s`} repeatCount="indefinite" />
      </circle>
    ))}
    <path d="M-50 0 Q-32 -48 -40 -88 H4 Q-4 -48 14 0 Z" fill="#8d97ab" />
    <rect x={10} y={-46} width={44} height={46} fill="#6a7489" />
    <rect x={18} y={-36} width={10} height={10} fill={C.spark} /><rect x={36} y={-36} width={10} height={10} fill={C.spark} />
  </g>
);

const KettleBody = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M40 -72 Q84 -72 76 -26 Q72 -8 46 -10" fill="none" stroke="#5b6478" stroke-width={12} />
    <path d="M-44 -62 L-72 -78 L-62 -54 L-48 -34 Z" fill="#a9b3c6" />
    <path d="M-40 -88 H40 L52 0 H-52 Z" fill="#a9b3c6" />
    <path d="M-34 -88 Q0 -108 34 -88 Z" fill="#8792ad" /><circle cx={0} cy={-104} r={6} fill="#5b6478" />
  </g>
);

const AA = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-5} y={-31} width={10} height={6} rx={2} fill="#cfd5df" />
    <rect x={-11} y={-26} width={22} height={52} rx={4} fill="#2c3346" stroke="#8792ad" stroke-width={2} />
    <rect x={-11} y={-26} width={22} height={18} rx={4} fill={K.copper} />
  </g>
);

const Led = ({ x, y, c = C.p }: { x: number; y: number; c?: string }) => (
  <path d={`M${x - 9} ${y + 10} V${y - 3} A9 9 0 0 1 ${x + 9} ${y - 3} V${y + 10} Z`} fill={c} />
);

// ---------- One diagram per card ----------

export const plugDiagrams: Record<string, (l: L) => JSX.Element> = {
  'switch-q': (l) => {
    const line = 'M118 222 Q170 262 200 224 Q240 262 306 236';
    return (
      <g>
        <rect x={0} y={312} width={400} height={8} fill="#4c7a4f" />
        <Plant x={70} y={312} />
        <Pylon x={200} y={312} h={112} />
        <House x={332} y={312} lit={false} />
        <Glow x={314} y={280} r={9} />
        <Wire d={line} w={3} c="#cfd5df" />
        <Along d={line} dur={2.6}>
          <path d="M-46 -6 H-18 M-52 2 H-20 M-44 10 H-18" stroke={C.e} stroke-width={3} stroke-linecap="round" opacity={0.7} />
          <Q r={13} s="-" />
        </Along>
        <Tx x={200} y={120} s={84} w={800} c={C.spark}>?</Tx>
        <Tx x={74} y={346} s={16}>{l('power plant', 'централа')}</Tx>
        <Tx x={332} y={346} s={16}>{l('your lamp', 'твоята лампа')}</Tx>
        <Tx x={200} y={398} s={18} c={C.e}>{l('at 1.5 centimetres an hour,', 'с 1,5 сантиметра на час')}</Tx>
        <Tx x={200} y={426} s={18} c={C.e}>{l('200 km take over 1,000 years', '200 км са над 1000 години път')}</Tx>
      </g>
    );
  },

  'bike-chain': (l) => {
    const chain = 'M112 274 L302 248 A36 36 0 0 0 302 176 L112 150 A62 62 0 0 0 112 274 Z';
    const gear = (r: number, n: number) => (
      <g>
        <circle r={r} fill="#454d61" stroke="#8792ad" stroke-width={3} />
        {Array.from({ length: n }, (_, i) => <line key={i} x1={0} y1={0} x2={0} y2={-r + 4} stroke="#8792ad" stroke-width={5} transform={`rotate(${(i * 360) / n})`} />)}
        <circle r={9} fill="#8792ad" />
      </g>
    );
    return (
      <g>
        <Spin x={112} y={212} dur={5.6} back>
          {gear(50, 5)}
          <path d="M0 0 V-84 M-18 -84 H18" stroke={C.gold} stroke-width={9} stroke-linecap="round" />
          <path d="M0 0 V84 M-18 84 H18" stroke={C.gold} stroke-width={9} stroke-linecap="round" />
        </Spin>
        <Spin x={302} y={212} dur={3.3} back>
          <circle r={76} fill="none" stroke="#5b6478" stroke-width={7} />
          {[0, 45, 90, 135].map((a) => <line key={a} x1={0} y1={-74} x2={0} y2={74} stroke="#5b6478" stroke-width={2} transform={`rotate(${a})`} />)}
          {gear(26, 4)}
        </Spin>
        <path d={chain} fill="none" stroke="#a9b3c6" stroke-width={4} />
        <Flow d={chain} n={24} dur={10} r={8} />
        <Tx x={200} y={56} s={18} c={C.e}>{l('chain links = electrons', 'брънките = електроните')}</Tx>
        <Tx x={104} y={334} s={17} c={C.gold}>{l('pedals', 'педали')}</Tx>
        <Tx x={104} y={357} s={15} c={C.soft}>{l('= battery', '= батерия')}</Tx>
        <Tx x={302} y={334} s={17} c="#cfd5df">{l('wheel', 'колело')}</Tx>
        <Tx x={302} y={357} s={15} c={C.soft}>{l('= lamp', '= лампа')}</Tx>
        <Arrow x1={120} y1={394} x2={284} y2={394} c={C.spark} w={6} />
        <Tx x={200} y={428} s={18} c={C.spark}>{l('energy goes this way', 'енергията върви натам')}</Tx>
      </g>
    );
  },

  'not-used-up': (l) => (
    <g>
      <Wire d="M-10 210 H410" w={16} />
      {Array.from({ length: 4 }, (_, i) => (
        <Along key={i} d="M-10 210 H168" dur={4} at={i / 4}>
          <circle r={19} fill={C.spark} opacity={0.5} />
          <Q r={11} s="-" />
        </Along>
      ))}
      {Array.from({ length: 4 }, (_, i) => <Along key={i} d="M232 210 H410" dur={4} at={i / 4}><Q r={11} s="-" /></Along>)}
      <Lamp x={200} y={210} r={42}><Glow x={200} y={210} r={42} /></Lamp>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        const at = (r: number) => `${(200 + r * Math.cos(a)).toFixed(1)} ${(210 + r * Math.sin(a)).toFixed(1)}`;
        return (
          <path key={i} d={`M${at(56)} L${at(84)}`} stroke={C.spark} stroke-width={6} stroke-linecap="round">
            <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" begin={`${-i * 0.15}s`} repeatCount="indefinite" />
          </path>
        );
      })}
      <Tx x={74} y={292} s={34} w={800} c={C.e}>10</Tx>
      <Tx x={74} y={318} s={17} c={C.e}>{l('go in', 'влизат')}</Tx>
      <Tx x={326} y={292} s={34} w={800} c={C.e}>10</Tx>
      <Tx x={326} y={318} s={17} c={C.e}>{l('come out', 'излизат')}</Tx>
      <Tx x={200} y={86} s={18} c={C.spark}>{l('only the energy stays', 'остава само енергията')}</Tx>
      <Tx x={200} y={390} s={17} c={C.soft}>{l('no electron is ever used up', 'никой електрон не се изразходва')}</Tx>
    </g>
  ),

  watts: (l) => {
    const row = (y: number, name: string, sum: string, watts: string, push: number, n: number, c: string) => (
      <g>
        <rect x={14} y={y} width={372} height={104} rx={14} fill={K.panel} />
        <Tx x={30} y={y + 28} s={17} a="start">{name}</Tx>
        <Tx x={370} y={y + 30} s={21} a="end" w={800} c={c}>{watts}</Tx>
        <Tx x={30} y={y + 50} s={14} a="start" c={C.soft}>{sum}</Tx>
        <rect x={30} y={y + 62} width={230} height={30} rx={15} fill={K.copper} />
        <Flow d={`M42 ${y + 77} H248`} n={n} dur={3} r={8} />
        <Arrow x1={278} y1={y + 77} x2={278 + push} y2={y + 77} c={C.spark} w={6} />
      </g>
    );
    return (
      <g>
        <Tx x={200} y={36} s={19} w={800}>{l('push × amount = power', 'тласък × количество = мощност')}</Tx>
        {row(56, l('phone charger', 'зарядно'), l('5 volts × 2 amps', '5 волта × 2 ампера'), l('10 watts', '10 вата'), 26, 5, C.green)}
        {row(172, l('LED lamp', 'LED лампа'), l('230 volts × 0.04 amps', '230 волта × 0,04 ампера'), l('9 watts', '9 вата'), 88, 2, C.spark)}
        {row(288, l('kettle', 'кана за вода'), l('230 volts × 9 amps', '230 волта × 9 ампера'), l('2,000 watts', '2000 вата'), 88, 12, C.p)}
        <Tx x={145} y={426} s={15} c={C.e}>{l('amount: amps', 'количество: ампери')}</Tx>
        <Tx x={318} y={426} s={15} c={C.spark}>{l('push: volts', 'тласък: волтове')}</Tx>
      </g>
    );
  },

  dc: (l) => {
    const d = 'M150 320 H86 Q70 320 70 304 V136 Q70 120 86 120 H314 Q330 120 330 136 V304 Q330 320 314 320 H250';
    return (
      <g>
        <Wire d={d} w={12} />
        <Lamp x={200} y={120} r={32}><Glow x={200} y={120} r={32} /></Lamp>
        <Flow d={d} n={14} dur={7} r={10} />
        <BatteryBox x={200} y={320} w={116} h={56} />
        <Arrow x1={110} y1={262} x2={110} y2={178} c={C.spark} w={5} />
        <Arrow x1={290} y1={178} x2={290} y2={262} c={C.spark} w={5} />
        <Tx x={200} y={214} s={18}>{l('always', 'винаги')}</Tx>
        <Tx x={200} y={238} s={18}>{l('the same way', 'в една посока')}</Tx>
        <Tx x={200} y={48} s={19} c={C.spark}>{l('direct current (DC)', 'постоянен ток (DC)')}</Tx>
        <Tx x={200} y={394} s={16} c={C.soft}>{l('from minus, through the lamp, to plus', 'от минуса през лампата до плюса')}</Tx>
      </g>
    );
  },

  flat: (l) => {
    const cell = (x: number, full: boolean) => (
      <g>
        <rect x={x - 22} y={98} width={44} height={14} rx={4} fill="#cfd5df" />
        <rect x={x - 66} y={110} width={132} height={228} rx={16} fill="#20263a" stroke="#8792ad" stroke-width={4} />
        <rect x={x - 56} y={full ? 128 : 318} width={112} height={full ? 200 : 10} rx={8} fill={C.green} opacity={0.5} />
        {Array.from({ length: 8 }, (_, i) => {
          const e = <Q x={x - 27 + (i % 2) * 54} y={156 + Math.floor(i / 2) * 46} r={12} s="-" />;
          return full ? <Rock key={i} a={0} dy={i % 2 ? 7 : -7} dur={0.7 + (i % 3) * 0.1}>{e}</Rock> : <g key={i} opacity={0.75}>{e}</g>;
        })}
        <Tx x={x} y={374} s={18} c={full ? C.green : C.p}>{full ? l('new', 'нова') : l('flat', 'изтощена')}</Tx>
      </g>
    );
    return (
      <g>
        <Tx x={200} y={42} s={18} c={C.e}>{l('the same number of electrons', 'еднакъв брой електрони')}</Tx>
        <Tx x={200} y={70} s={17} c={C.green}>{l('but the fuel is gone', 'но горивото го няма')}</Tx>
        {cell(108, true)}
        {cell(292, false)}
        <Tx x={200} y={424} s={16} c={C.soft}>{l('nothing is left to push them', 'няма какво да ги тласка')}</Tx>
      </g>
    );
  },

  recharge: (l) => {
    const row = (y: number, charge: boolean) => {
      const out = `M124 ${y + 82} V${y + 52} Q124 ${y + 40} 136 ${y + 40} H286 Q298 ${y + 40} 298 ${y + 52} V${y + 82}`;
      const home = `M298 ${y + 82} V${y + 52} Q298 ${y + 40} 286 ${y + 40} H136 Q124 ${y + 40} 124 ${y + 52} V${y + 82}`;
      return (
        <g>
          <Wire d={out} w={8} c={K.coat} />
          <Flow d={charge ? home : out} n={7} dur={charge ? 2.4 : 4} r={8} />
          <rect x={86} y={y + 76} width={76} height={64} rx={8} fill="#20263a" stroke="#8792ad" stroke-width={3} />
          <rect x={92} y={y + 82} width={64} height={52} rx={5} fill={C.green} opacity={0.55}>
            <animate attributeName="width" values={charge ? '8;64' : '64;8'} dur="5s" repeatCount="indefinite" />
          </rect>
          <Tx x={124} y={y + 115} s={22} w={800}>−</Tx>
          <rect x={258} y={y + 76} width={80} height={64} rx={8} fill={charge ? '#3b4257' : '#11131a'} stroke={charge ? C.spark : '#8792ad'} stroke-width={3} />
          <Tx x={298} y={y + 118} s={28}>{charge ? '🔌' : '📱'}</Tx>
          <Arrow x1={charge ? 250 : 170} y1={y + 16} x2={charge ? 170 : 250} y2={y + 16} c={C.spark} w={5} />
        </g>
      );
    };
    return (
      <g>
        <Tx x={200} y={30} s={18} c={C.p}>{l('using: the fuel runs down', 'ползваш: горивото намалява')}</Tx>
        {row(40, false)}
        <Tx x={200} y={236} s={18} c={C.green}>{l('charging: electrons pushed back', 'зареждаш: електроните се връщат')}</Tx>
        {row(248, true)}
        <Tx x={200} y={430} s={16} c={C.soft}>{l('and the fuel is made again', 'и горивото се възстановява')}</Tx>
      </g>
    );
  },

  'aa-mountain': (l) => (
    <g>
      <KettleBody x={92} y={196} s={0.95} />
      {[70, 94, 118].map((x, i) => <Heat key={x} x={x} y={90} at={i * 0.4} c="#dfe5f0" />)}
      <Tx x={184} y={160} s={34} w={800} c={C.spark}>=</Tx>
      {Array.from({ length: 30 }, (_, i) => <AA key={i} x={222 + (i % 6) * 29} y={62 + Math.floor(i / 6) * 40} s={0.6} />)}
      <Tx x={92} y={234} s={16}>{l('1 litre boiled', '1 литър вряла вода')}</Tx>
      <Tx x={294} y={276} s={16} c={K.copperLight}>{l('30 AA batteries', '30 батерии АА')}</Tx>
      <House x={92} y={400} s={0.95} />
      <Tx x={184} y={374} s={34} w={800} c={C.spark}>=</Tx>
      {Array.from({ length: 21 }, (_, i) => {
        const row = i < 6 ? 0 : i < 11 ? 1 : i < 15 ? 2 : i < 18 ? 3 : i < 20 ? 4 : 5;
        const col = i - [0, 6, 11, 15, 18, 20][row];
        return <AA key={i} x={224 + row * 14 + col * 28} y={390 - row * 16} s={0.42} />;
      })}
      <Tx x={92} y={430} s={16}>{l('a home, 1 day', 'един дом, 1 ден')}</Tx>
      <Tx x={294} y={430} s={16} c={K.copperLight}>{l('over 3,000!', 'над 3000!')}</Tx>
    </g>
  ),

  oersted: (l) => {
    const dur = 5;
    return (
      <g>
        <circle cx={200} cy={228} r={92} fill="#20263a" stroke={C.gold} stroke-width={6} />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={200} y1={146} x2={200} y2={156} stroke={C.soft} stroke-width={3} transform={`rotate(${i * 30} 200 228)`} />)}
        <g transform="translate(200 228)">
          <g>
            <animateTransform attributeName="transform" type="rotate" values="0;0;78;62;70;70;-10;4;0" keyTimes="0;0.4;0.46;0.51;0.56;0.9;0.95;0.98;1" dur={`${dur}s`} repeatCount="indefinite" />
            <path d="M0 -70 L13 0 H-13 Z" fill={P.n} /><path d="M0 70 L13 0 H-13 Z" fill={P.s} />
          </g>
        </g>
        <path d="M200 84 V372" stroke={K.copper} stroke-width={12} opacity={0.82} />
        <Show dur={dur} from={0.4} to={0.92}><Flow d="M200 372 V84" n={7} dur={1.8} r={9} /></Show>
        <circle cx={200} cy={228} r={7} fill={C.gold} />
        <Show dur={dur} from={0} to={0.4}><Tx x={200} y={56} s={20} c={C.soft}>{l('no current', 'няма ток')}</Tx></Show>
        <Show dur={dur} from={0.42} to={0.92}><Tx x={200} y={56} s={20} c={C.spark}>{l('current: the needle turns!', 'има ток: стрелката се върти!')}</Tx></Show>
        <Tx x={326} y={112} s={16} c={K.copperLight}>{l('copper wire', 'медна жица')}</Tx>
        <Lead x1={270} y1={108} x2={208} y2={108} />
        <Tx x={200} y={404} s={17}>{l('moving electrons', 'движещите се електрони')}</Tx>
        <Tx x={200} y={428} s={17}>{l('make a magnet', 'правят магнит')}</Tx>
      </g>
    );
  },

  faraday: (l) => {
    const dur = 4;
    const loop = 'M150 236 V316 Q150 332 166 332 H234 Q250 332 250 316 V236';
    return (
      <g>
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${140 + i * 20} 236 A13 52 0 0 1 ${140 + i * 20} 132`} fill="none" stroke="#9a5a2d" stroke-width={7} />)}
        <Rock a={62} dur={dur}><g transform="translate(174 184)"><Magnet w={124} h={42} /></g></Rock>
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${140 + i * 20} 132 A13 52 0 0 1 ${140 + i * 20} 236`} fill="none" stroke={K.copper} stroke-width={8} />)}
        <Wire d={loop} w={8} />
        <Sway d={loop} n={6} dur={dur} r={9} swing={0.14} />
        <circle cx={200} cy={346} r={36} fill="#e9edf5" stroke="#5b6478" stroke-width={5} />
        <g transform="translate(200 362)">
          <g>
            {/* the needle follows the magnet's speed: strongest halfway, zero at the turning points */}
            <animateTransform attributeName="transform" type="rotate" values="0;42;0;-42;0" keyTimes="0;0.25;0.5;0.75;1" calcMode="spline" keySplines={`${SWING};${SWING};${SWING};${SWING}`} dur={`${dur}s`} repeatCount="indefinite" />
            <line x1={0} y1={0} x2={0} y2={-38} stroke={C.p} stroke-width={4} stroke-linecap="round" />
          </g>
        </g>
        <Tx x={200} y={52} s={18}>{l('the magnet moves', 'магнитът се движи')}</Tx>
        <Tx x={200} y={80} s={18} c={C.e}>{l('and the electrons move', 'и електроните се движат')}</Tx>
        <Tx x={318} y={160} s={16} c={K.copperLight}>{l('coil', 'бобина')}</Tx>
        <Tx x={200} y={420} s={16} c={C.soft}>{l('if it stops, everything stops', 'спре ли той, спира всичко')}</Tx>
      </g>
    );
  },

  generator: (l) => {
    const dur = 3;
    const wire = 'M96 238 V330 Q96 346 112 346 H288 Q304 346 304 330 V238';
    const coil = (x: number) => (
      <g>
        <rect x={x - 24} y={118} width={48} height={120} rx={6} fill="#454d61" />
        {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={x - 29} x2={x + 29} y1={130 + i * 19} y2={136 + i * 19} stroke={K.copper} stroke-width={9} stroke-linecap="round" />)}
      </g>
    );
    return (
      <g>
        {coil(72)}{coil(328)}
        <Wire d="M96 122 Q200 54 304 122" w={6} />
        <Wire d={wire} w={8} />
        <circle cx={200} cy={178} r={72} fill="none" stroke={C.line} stroke-width={3} stroke-dasharray="6 8" />
        <Spin x={200} y={178} dur={dur}><Magnet w={130} h={42} /><circle r={7} fill="#20263a" /></Spin>
        <Lamp x={200} y={346} r={30}><g><Glow x={200} y={346} r={30} /><animate attributeName="opacity" values="0.35;1;0.35;1;0.35" dur={`${dur}s`} repeatCount="indefinite" /></g></Lamp>
        <Sway d={wire} n={8} dur={dur} r={9} swing={0.07} />
        <Tx x={200} y={50} s={18}>{l('a magnet that spins', 'магнит, който се върти')}</Tx>
        <Tx x={200} y={412} s={18} c={C.e}>{l('electrons pushed to and fro', 'тласка електроните насам-натам')}</Tx>
      </g>
    );
  },

  ac: (l) => {
    // the electrons' position and the dot on the scrolling curve are the same swing
    const dur = 3;
    const N = 24;
    const A = 44;
    const wave = Array.from({ length: 4 * N + 1 }, (_, i) => `${((i / N) * 130).toFixed(1)} ${(300 - A * Math.cos((i / N) * 2 * Math.PI)).toFixed(1)}`).join(' L');
    const vals = (f: (v: number) => string) => Array.from({ length: N + 1 }, (_, i) => f(Math.cos((i / N) * 2 * Math.PI))).join(';');
    return (
      <g>
        <rect x={-10} y={118} width={420} height={52} fill={K.copper} />
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i}>
            <animateTransform attributeName="transform" type="translate" values={vals((v) => `${(v * 20).toFixed(1)} 0`)} dur={`${dur}s`} repeatCount="indefinite" />
            <Q x={32 + i * 56} y={144} r={14} s="-" />
          </g>
        ))}
        <Tx x={200} y={52} s={19} c={C.spark}>{l('alternating current (AC)', 'променлив ток (AC)')}</Tx>
        <Tx x={200} y={92} s={16}>{l('forward and back, forward and back', 'напред-назад, напред-назад')}</Tx>
        <line x1={0} x2={400} y1={300} y2={300} stroke={C.line} stroke-width={3} />
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0;-130 0" dur={`${dur}s`} repeatCount="indefinite" />
          <path d={`M${wave}`} fill="none" stroke={C.e} stroke-width={5} />
        </g>
        <circle cx={130} cy={300 - A} r={10} fill={C.spark}><animate attributeName="cy" values={vals((v) => (300 - A * v).toFixed(1))} dur={`${dur}s`} repeatCount="indefinite" /></circle>
        <Tx x={200} y={232} s={15} c={C.soft}>{l('forward', 'напред')}</Tx>
        <Tx x={200} y={374} s={15} c={C.soft}>{l('back', 'назад')}</Tx>
        <Tx x={200} y={414} s={19} w={800}>{l('50 times a second', '50 пъти в секунда')}</Tx>
        <Tx x={200} y={440} s={14} c={C.soft}>{l('(shown very slowly here)', '(тук е показано много бавно)')}</Tx>
      </g>
    );
  },

  wiggle: (l) => (
    <g>
      <Tx x={200} y={44} s={18}>{l('one electron in the lamp’s wire', 'един електрон в жицата към лампата')}</Tx>
      <rect x={14} y={76} width={372} height={132} rx={14} fill="#4a2f1f" stroke={K.copper} stroke-width={3} />
      {[0, 1].map((j) => Array.from({ length: 12 }, (_, i) => <circle key={`${i}${j}`} cx={32 + i * 30.5} cy={100 + j * 84} r={11} fill={K.copper} />))}
      <Rock a={118} dur={2.6}><Q x={200} y={142} r={14} s="-" /></Rock>
      <Arrow x1={200} y1={232} x2={74} y2={232} c={C.e} /><Arrow x1={200} y1={232} x2={326} y2={232} c={C.e} />
      <Tx x={200} y={262} s={17} c={C.e}>{l('about 100 atoms', 'около 100 атома')}</Tx>
      <rect x={-10} y={300} width={420} height={62} fill="#7a5a3a" />
      {[312, 328, 346].map((y) => <line key={y} x1={-10} x2={410} y1={y} y2={y + 3} stroke="#94714c" stroke-width={3} />)}
      <circle cx={320} cy={331} r={2.5} fill={C.e} />
      <Pulse x={320} y={331} r={9} c={C.e} />
      <Tx x={130} y={338} s={18}>{l('a hair', 'косъм')}</Tx>
      <Tx x={200} y={396} s={16} c={C.soft}>{l('a hair is thousands of times wider', 'косъмът е хиляди пъти по-дебел')}</Tx>
      <Tx x={200} y={430} s={18} c={C.spark}>{l('but the push arrives at once', 'но тласъкът пристига веднага')}</Tx>
    </g>
  ),

  saw: (l) => {
    const teeth = Array.from({ length: 23 }, () => `l6 11 l6 -11`).join(' ');
    const person = (x: number, flip: number) => (
      <g transform={`translate(${x} 0) scale(${flip} 1)`}>
        <circle cx={0} cy={146} r={17} fill="#d9b98c" />
        <path d="M0 166 V232 M0 232 L-18 300 M0 232 L18 300" stroke={C.e} stroke-width={13} stroke-linecap="round" />
      </g>
    );
    return (
      <g>
        <rect x={0} y={306} width={400} height={8} fill="#4c7a4f" />
        {person(40, 1)}
        <path d="M156 306 L200 238 M244 306 L200 238 M150 306 L176 268 M250 306 L224 268" stroke="#7a5533" stroke-width={9} stroke-linecap="round" />
        <circle cx={200} cy={236} r={50} fill="#a4763f" stroke="#7a5533" stroke-width={7} />
        {[34, 20, 8].map((r) => <circle key={r} cx={200} cy={236} r={r} fill="none" stroke="#7a5533" stroke-width={2.5} />)}
        <rect x={197} y={184} width={6} height={26} fill="#171b29" />
        <Rock a={26} dur={1.6}>
          <path d={`M62 180 H338 V198 H338 L62 198 Z`} fill="#cfd5df" />
          <path d={`M62 197 ${teeth} Z`} fill="#cfd5df" />
          <path d="M62 160 V200 M338 160 V200" stroke="#7a5533" stroke-width={10} stroke-linecap="round" />
          <path d="M42 176 L62 172" stroke={C.e} stroke-width={11} stroke-linecap="round" />
        </Rock>
        {[0, 1, 2, 3].map((i) => <Along key={i} d={`M${192 + i * 6} 214 q${-24 + i * 16} 30 ${-34 + i * 22} 90`} dur={1.1} at={i * 0.27}><circle r={3.5} fill="#e8c9a4" /></Along>)}
        <Tx x={200} y={52} s={18}>{l('the saw goes nowhere', 'трионът не отива никъде')}</Tx>
        <Tx x={200} y={82} s={18} c={C.green}>{l('and still it cuts', 'а пак реже')}</Tx>
        <Arrow x1={80} y1={350} x2={320} y2={350} c={C.spark} w={6} />
        <Tx x={200} y={386} s={18} c={C.spark}>{l('energy goes one way', 'енергията върви в една посока')}</Tx>
        <Tx x={200} y={424} s={15} c={C.soft}>{l('from the arms to the wood', 'от ръцете към дървото')}</Tx>
      </g>
    );
  },

  turbine: (l) => (
    <g>
      <rect x={104} y={206} width={196} height={14} fill="#8792ad" />
      {[172, 212, 252].map((y, i) => [0, 0.5].map((o) => (
        <Along key={`${y}${o}`} d={`M-10 ${y} H56`} dur={1.2} at={i * 0.3 + o}><path d="M-14 0 H8 M0 -7 L9 0 L0 7" fill="none" stroke="#dfe5f0" stroke-width={4} stroke-linecap="round" /></Along>
      )))}
      <Spin x={112} y={213} dur={4}><Wheel r={70} n={10} /></Spin>
      <rect x={226} y={126} width={150} height={30} rx={6} fill="#454d61" /><rect x={226} y={270} width={150} height={30} rx={6} fill="#454d61" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => [122, 266].map((y) => <line key={`${i}${y}`} x1={238 + i * 20} x2={242 + i * 20} y1={y} y2={y + 38} stroke={K.copper} stroke-width={8} stroke-linecap="round" />))}
      <Spin x={301} y={213} dur={4}><Magnet w={96} h={38} /></Spin>
      <Tx x={112} y={326} s={17}>{l('turbine', 'турбина')}</Tx>
      <Tx x={301} y={334} s={17}>{l('magnet and coils', 'магнит и бобини')}</Tx>
      <Tx x={200} y={52} s={19} w={800}>{l('something pushes the blades', 'нещо бута лопатките')}</Tx>
      <Tx x={200} y={82} s={17} c={C.soft}>{l('steam, water, wind or hot gas', 'пара, вода, вятър или горещ газ')}</Tx>
      <g class="note"><Arrow x1={118} y1={364} x2={282} y2={364} c={C.spark} w={5} /></g>
      <Tx x={200} y={404} s={18} c={C.spark}>{l('the wheel turns the magnet', 'колелото върти магнита')}</Tx>
    </g>
  ),

  steam: (l) => (
    <g>
      <path d="M36 176 H176 V288 Q176 304 160 304 H52 Q36 304 36 288 Z" fill="#454d61" stroke="#8792ad" stroke-width={4} />
      <rect x={44} y={214} width={124} height={82} rx={8} fill={P.water} />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={62 + i * 22} cy={280} r={6} fill="#ffffff66" stroke="#fff" stroke-width={1.5}>
          <animate attributeName="cy" values="288;220" dur={`${1 + (i % 3) * 0.2}s`} begin={`${-i * 0.27}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <path d="M106 178 V126 Q106 110 122 110 H246 Q262 110 262 126 V150" fill="none" stroke="#454d61" stroke-width={30} />
      <path d="M106 178 V126 Q106 110 122 110 H246 Q262 110 262 126 V150" fill="none" stroke="#20263a" stroke-width={20} />
      {Array.from({ length: 9 }, (_, i) => <Along key={i} d="M106 200 V126 Q106 110 122 110 H246 Q262 110 262 126 V176" dur={1.6} at={i / 9}><circle r={7} fill="#dfe5f0" opacity={0.85} /></Along>)}
      {[70, 106, 142].map((x, i) => <Flame key={x} x={x} y={360} s={0.8} at={i * 0.25} />)}
      <Spin x={286} y={222} dur={2.4}><Wheel r={56} /></Spin>
      <rect x={336} y={216} width={14} height={12} fill="#8792ad" />
      <rect x={348} y={184} width={42} height={76} rx={6} fill={K.copper} />
      <Tx x={369} y={229} s={20} w={800} c="#1c1408">≈</Tx>
      <Tx x={200} y={48} s={18}>{l('heat → steam → spin', 'топлина → пара → въртене')}</Tx>
      <Tx x={184} y={92} s={16} c="#dfe5f0">{l('steam', 'пара')}</Tx>
      <Tx x={106} y={388} s={16} c={C.spark}>{l('coal, gas, uranium', 'въглища, газ, уран')}</Tx>
      <Tx x={286} y={306} s={16}>{l('turbine', 'турбина')}</Tx>
      <Tx x={200} y={430} s={17} c={C.green}>{l('Kozloduy: 40% of Bulgaria’s power', '„Козлодуй“: 40% от тока на България')}</Tx>
    </g>
  ),

  hydro: (l) => (
    <g>
      <path d="M0 130 H152 V330 H0 Z" fill={P.water} />
      <path d="M0 130 q19 -9 38 0 t38 0 t38 0 t38 0" fill="none" stroke="#9fd0ff" stroke-width={4} />
      <path d="M150 104 H178 L236 330 H150 Z" fill="#8d97ab" />
      <path d="M0 330 H400 V372 H0 Z" fill="#5d4a35" />
      <path d="M236 316 H400 V338 H236 Z" fill={P.water} />
      <path d="M146 192 L262 286" stroke="#20263a" stroke-width={26} /><path d="M146 192 L262 286" stroke={P.water} stroke-width={16} />
      {Array.from({ length: 6 }, (_, i) => <Along key={i} d="M130 180 L262 286 Q300 316 400 326" dur={2.2} at={i / 6}><circle r={6} fill="#dff0ff" /></Along>)}
      <Spin x={286} y={264} dur={2.2}><Wheel r={44} /></Spin>
      <path d="M286 220 V176" stroke="#8792ad" stroke-width={10} />
      <rect x={252} y={128} width={68} height={50} rx={8} fill={K.copper} />
      <Tx x={286} y={162} s={26} w={800} c="#1c1408">≈</Tx>
      <Arrow x1={74} y1={160} x2={74} y2={300} c="#fff" w={5} />
      <Tx x={200} y={48} s={18}>{l('falling water spins the wheel', 'падащата вода върти колелото')}</Tx>
      <Tx x={76} y={100} s={16} c="#9fd0ff">{l('reservoir', 'язовир')}</Tx>
      <Tx x={330} y={112} s={16} c={K.copperLight}>{l('generator', 'генератор')}</Tx>
      <Tx x={200} y={412} s={17} c={C.green}>{l('Gabrovo, 1906', 'Габрово, 1906 г.')}</Tx>
      <Tx x={200} y={438} s={15} c={C.soft}>{l('one of Bulgaria’s first', 'една от първите в България')}</Tx>
    </g>
  ),

  solar: (l) => (
    <g>
      <circle cx={56} cy={92} r={32} fill={C.spark} /><Pulse x={56} y={92} r={33} dur={2} />
      <rect x={60} y={230} width={280} height={30} rx={4} fill="#3f66b0" />
      <rect x={60} y={260} width={280} height={52} rx={4} fill={P.silicon} />
      {Array.from({ length: 7 }, (_, i) => <line key={i} x1={80 + i * 40} x2={80 + i * 40} y1={230} y2={260} stroke="#9db7e8" stroke-width={2} />)}
      {[130, 210, 290].map((x, i) => (
        <g key={x}>
          <Trip d={`M${x - 70} 118 L${x} 284`} dur={3} from={0.05 + i * 0.1} to={0.3 + i * 0.1}>
            <Show dur={3} from={0.02 + i * 0.1} to={0.32 + i * 0.1}><circle r={8} fill={C.spark} /></Show>
          </Trip>
          <Trip d={`M${x} 286 L${x} 244`} dur={3} from={0.32 + i * 0.1} to={0.5 + i * 0.1}><Q r={11} s="-" /></Trip>
        </g>
      ))}
      <Wire d="M340 245 H366 Q376 245 376 256 V356 Q376 370 362 370 H38 Q24 370 24 356 V300 Q24 290 34 290 H60" w={8} c={K.coat} />
      <Flow d="M340 245 H366 Q376 245 376 256 V356 Q376 370 362 370 H38 Q24 370 24 356 V300 Q24 290 34 290 H60" n={11} dur={6} r={8} />
      <Lamp x={200} y={370} r={24}><Glow x={200} y={370} r={24} /></Lamp>
      <Tx x={258} y={64} s={18}>{l('light knocks electrons loose', 'светлината избива електрони')}</Tx>
      <Tx x={258} y={92} s={16} c={C.soft}>{l('nothing spins', 'нищо не се върти')}</Tx>
      <Tx x={200} y={304} s={15} c="#9db7e8">{l('silicon panel', 'силициев панел')}</Tx>
      <Tx x={200} y={436} s={17} c={C.green}>{l('always one way: direct current', 'в една посока: постоянен ток')}</Tx>
    </g>
  ),

  'right-now': (l) => (
    <g>
      <rect x={112} y={64} width={176} height={62} rx={12} fill="#10151f" stroke="#5b6478" stroke-width={4} />
      <Tx x={200} y={106} s={32} w={800} c={C.green}>{l('50.0 Hz', '50,0 Hz')}</Tx>
      <path d="M200 176 L236 340 H164 Z" fill="#5b6478" />
      <g transform="translate(200 182)">
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-4;4;-2;3;-4" dur="6s" calcMode="spline" keyTimes="0;0.3;0.5;0.8;1" keySplines={`${SWING};${SWING};${SWING};${SWING}`} repeatCount="indefinite" />
          <rect x={-140} y={-6} width={280} height={12} rx={6} fill="#a9b3c6" />
          {[-130, 130].map((x) => (
            <g key={x}>
              <path d={`M${x} 0 L${x - 44} 106 M${x} 0 L${x + 44} 106`} stroke="#8792ad" stroke-width={2.5} />
              <path d={`M${x - 52} 106 H${x + 52} Q${x} 142 ${x - 52} 106 Z`} fill="#8792ad" />
            </g>
          ))}
          <g transform="translate(-130 104) scale(0.62)"><Plant x={0} y={0} /></g>
          <House x={130} y={104} s={0.72} />
        </g>
      </g>
      <circle cx={200} cy={182} r={11} fill="#dfe5f0" />
      <Tx x={74} y={362} s={18} c={C.spark}>{l('made', 'произведено')}</Tx>
      <Tx x={326} y={362} s={18} c={C.spark}>{l('used', 'използвано')}</Tx>
      <Tx x={200} y={40} s={18}>{l('in balance every second', 'в равновесие всяка секунда')}</Tx>
      <Tx x={200} y={412} s={16} c={C.soft}>{l('too little made: the rhythm slows', 'произведе ли се малко, ритъмът пада')}</Tx>
    </g>
  ),

  'wire-loss': (l) => {
    const row = (y: number, n: number, heat: number, c: string, a: string, b: string) => (
      <g>
        <rect x={20} y={y} width={360} height={30} rx={15} fill={c} />
        <Flow d={`M34 ${y + 15} H366`} n={n} dur={5} r={9} />
        {Array.from({ length: heat }, (_, i) => <Heat key={i} x={200 + (i - (heat - 1) / 2) * 42} y={y - 10} at={(i * 0.37) % 1.4} />)}
        <Tx x={24} y={y + 60} s={16} a="start" c={C.e}>{a}</Tx>
        <Tx x={376} y={y + 60} s={16} a="end" c={C.spark}>{b}</Tx>
      </g>
    );
    return (
      <g>
        <Tx x={200} y={46} s={18}>{l('bumping electrons heat the wire', 'електроните топлят жицата')}</Tx>
        {row(134, 4, 2, K.copper, l('some current', 'малко ток'), l('some heat', 'малко топлина'))}
        {row(284, 8, 8, '#ff6a2b', l('2 times the current', '2 пъти повече ток'), l('4 times the heat', '4 пъти повече топлина'))}
        <Tx x={200} y={404} s={18} c={C.p}>{l('heat that never reaches you', 'топлина, която не стига до теб')}</Tx>
      </g>
    );
  },

  'high-volt': (l) => {
    const road = (y: number, high: boolean) => (
      <g>
        <rect x={14} y={y} width={372} height={164} rx={14} fill={K.panel} />
        <Tx x={30} y={y + 28} s={17} a="start" c={C.spark}>{high ? l('strong push', 'силен тласък') : l('weak push', 'слаб тласък')}</Tx>
        <Tx x={370} y={y + 28} s={17} a="end" c={C.e}>{high ? l('little current', 'малко ток') : l('much current', 'много ток')}</Tx>
        <Arrow x1={36} y1={y + 52} x2={high ? 340 : 72} y2={y + 52} c={C.spark} w={high ? 10 : 5} />
        <rect x={30} y={y + 92} width={340} height={26} rx={13} fill={high ? K.copper : '#ff6a2b'} />
        <Flow d={`M42 ${y + 105} H358`} n={high ? 2 : 17} dur={6} r={8} />
        {!high && [120, 170, 220, 270, 320].map((x, i) => <Heat key={x} x={x} y={y + 88} at={i * 0.3} s={0.8} />)}
        <Tx x={200} y={y + 146} s={17} c={high ? C.green : C.p}>{high ? l('lost: 100 times less', 'загуба: 100 пъти по-малко') : l('lost: a lot of heat', 'загуба: много топлина')}</Tx>
      </g>
    );
    return (
      <g>
        <Tx x={200} y={36} s={18}>{l('the same power, two ways', 'същата мощност по два начина')}</Tx>
        {road(54, false)}
        {road(232, true)}
        <Tx x={200} y={432} s={18} w={800} c={C.spark}>{l('up to 400,000 volts', 'до 400 000 волта')}</Tx>
      </g>
    );
  },

  transformer: (l) => {
    const dur = 2.4;
    const coil = (x: number, n: number, step: number) => Array.from({ length: n }, (_, i) => {
      const y = 212 - ((n - 1) * step) / 2 + i * step;
      return <path key={i} d={`M${x - 34} ${y + 3} Q${x} ${y + 10} ${x + 34} ${y - 3}`} fill="none" stroke={K.copper} stroke-width={step * 0.62} stroke-linecap="round" />;
    });
    return (
      <g>
        <path d="M86 112 H314 V312 H86 Z M134 160 V264 H266 V160 Z" fill="#5b6478" fill-rule="evenodd" />
        <g>
          <animate attributeName="opacity" values="1;0.15;1;0.15;1" dur={`${dur}s`} repeatCount="indefinite" />
          <path d="M110 136 H290 V288 H110 Z" fill="none" stroke={P.n} stroke-width={8} stroke-dasharray="20 14" />
        </g>
        {coil(110, 4, 22)}
        {coil(290, 10, 9.4)}
        <Wire d="M-10 178 H70" w={7} /><Wire d="M-10 246 H70" w={7} />
        <Wire d="M330 168 H410" w={7} /><Wire d="M330 256 H410" w={7} />
        {['M0 178 H70', 'M0 246 H70', 'M330 168 H400', 'M330 256 H400'].map((d) => <Sway key={d} d={d} n={2} dur={dur} r={8} swing={0.24} />)}
        <Tx x={92} y={352} s={17} c={C.spark}>{l('weak push', 'слаб тласък')}</Tx>
        <Tx x={92} y={376} s={14} c={C.soft}>{l('few turns', 'малко навивки')}</Tx>
        <Tx x={308} y={352} s={17} c={C.spark}>{l('strong push', 'силен тласък')}</Tx>
        <Tx x={308} y={376} s={14} c={C.soft}>{l('many turns', 'много навивки')}</Tx>
        <Tx x={200} y={52} s={18}>{l('the coils never touch', 'бобините не се допират')}</Tx>
        <Tx x={200} y={82} s={16} c={P.n}>{l('only magnetism joins them', 'свързва ги само магнетизъм')}</Tx>
        <Tx x={200} y={426} s={17} c={C.e}>{l('no electron gets across', 'нито един електрон не минава')}</Tx>
      </g>
    );
  },

  'currents-war': (l) => (
    <g>
      <rect x={14} y={62} width={372} height={156} rx={14} fill={K.panel} />
      <rect x={14} y={234} width={372} height={156} rx={14} fill={K.panel} />
      <Tx x={30} y={90} s={18} a="start" c={K.copperLight}>{l('Edison: direct', 'Едисон: постоянен')}</Tx>
      <Wire d="M50 158 H232" w={5} /><Flow d="M50 158 H232" n={5} dur={3} r={6} />
      <Plant x={50} y={182} s={0.55} />
      {[128, 180, 232].map((x, i) => <g key={x} opacity={1 - i * 0.3}><House x={x} y={182} s={0.4} lit={i < 2} /></g>)}
      <House x={346} y={182} s={0.4} lit={false} />
      <Cross x={290} y={160} r={12} />
      <Tx x={200} y={208} s={15} c={C.p}>{l('only a small part of the city', 'само малка част от града')}</Tx>
      <Tx x={30} y={262} s={18} a="start" c={C.green}>{l('Westinghouse and Tesla: alternating', 'Уестингхаус и Тесла: променлив')}</Tx>
      <path d="M22 290 h26 v64 h-26 Z" fill="#6d5a45" />
      {[0, 1, 2, 3].map((i) => <Along key={i} d={`M${54 + i * 4} 292 Q${64 + i * 4} 300 ${62 + i * 4} 352`} dur={0.9} at={i / 4}><circle r={4.5} fill="#9fd0ff" /></Along>)}
      <Pylon x={140} y={354} h={64} /><Pylon x={238} y={354} h={64} />
      <Wire d="M84 312 Q112 322 140 304 Q190 328 238 304 Q280 324 312 318" w={3} c="#cfd5df" />
      <Sway d="M84 312 Q112 322 140 304 Q190 328 238 304 Q280 324 312 318" n={6} dur={1.8} r={6} />
      <House x={318} y={354} s={0.42} /><House x={356} y={354} s={0.42} />
      <Tx x={200} y={380} s={15} c={C.green}>{l('Niagara Falls to Buffalo: 40 km', 'от Ниагара до Бъфало: 40 км')}</Tx>
      <Tx x={200} y={40} s={18}>{l('the war of the currents', 'войната на токовете')}</Tx>
      <Tx x={200} y={426} s={17} c={C.spark}>{l('transformers won it', 'спечелиха я трансформаторите')}</Tx>
    </g>
  ),

  'grid-map': (l) => {
    // a sketch, not a map: roughly where the countries lie
    const N: [number, number, string][] = [
      [40, 292, l('Portugal', 'Португалия')], [104, 282, ''], [142, 212, l('France', 'Франция')], [206, 142, l('Germany', 'Германия')], [196, 262, l('Italy', 'Италия')],
      [276, 148, l('Poland', 'Полша')], [250, 214, ''], [302, 236, l('Bulgaria', 'България')], [286, 306, l('Greece', 'Гърция')], [360, 300, l('Turkey', 'Турция')], [330, 184, ''],
    ];
    const E = [[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [3, 6], [4, 6], [5, 6], [5, 10], [6, 7], [10, 7], [7, 8], [7, 9], [8, 9]];
    return (
      <g>
        {E.map(([a, b]) => (
          <g key={`${a}-${b}`}>
            <line x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke={C.line} stroke-width={6} />
            <line x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke={C.spark} stroke-width={3}>
              <animate attributeName="opacity" values="0.15;1;0.15" dur="1.4s" repeatCount="indefinite" />
            </line>
          </g>
        ))}
        {N.map(([x, y, name], i) => (
          <g key={i}>
            <Pulse x={x} y={y} r={13} dur={1.4} c={i === 7 ? C.green : C.spark} />
            <circle cx={x} cy={y} r={13} fill={i === 7 ? C.green : '#a9b3c6'} />
            <Spin x={x} y={y} dur={1.4}><path d="M0 -9 V9" stroke="#1c2230" stroke-width={5} stroke-linecap="round" /></Spin>
            {name && <Tx x={i === 7 ? x + 52 : i === 2 ? x - 34 : x} y={i === 7 ? y + 5 : y + (i === 3 || i === 5 ? -24 : i === 2 ? -20 : 34)} s={14} c={i === 7 ? C.green : C.ink}>{name}</Tx>}
          </g>
        ))}
        <Tx x={200} y={50} s={19} w={800}>{l('one grid, one rhythm', 'една мрежа, един ритъм')}</Tx>
        <Tx x={200} y={80} s={16} c={C.soft}>{l('all generators turn in step', 'всички генератори се въртят в такт')}</Tx>
        <Tx x={200} y={390} s={18} c={C.spark}>{l('over 400 million customers', 'над 400 милиона клиенти')}</Tx>
        <Tx x={200} y={420} s={14} c={C.soft}>{l('(a sketch with a few of the countries)', '(скица с някои от страните)')}</Tx>
      </g>
    );
  },

  'step-down': (l) => {
    const steps: [number, number, string, string][] = [
      [40, 172, l('400,000 V', '400 000 V'), l('long lines', 'далечен път')],
      [140, 246, l('110,000 V', '110 000 V'), l('to the city', 'към града')],
      [230, 320, l('20,000 V', '20 000 V'), l('to your area', 'към квартала')],
      [344, 394, l('230 V', '230 V'), l('your home', 'твоят дом')],
    ];
    return (
      <g>
        <path d="M0 146 H98 V220 H194 V294 H288 V368 H400 V460 H0 Z" fill="#20263a" />
        <path d="M0 146 H98 V220 H194 V294 H288 V368 H400" fill="none" stroke="#5b6478" stroke-width={4} />
        <Pylon x={48} y={144} h={78} /><Pylon x={146} y={218} h={62} />
        <path d="M242 292 V238 M226 246 H258" stroke="#7a5533" stroke-width={7} stroke-linecap="round" />
        <House x={344} y={366} s={0.72} />
        {steps.map(([x, y, v, t]) => (
          <g key={v}>
            <Tx x={x} y={y} s={14} w={800} c={C.spark}>{v}</Tx>
            <Tx x={x} y={y + 18} s={12} c={C.soft}>{t}</Tx>
          </g>
        ))}
        {[[98, 146], [194, 220], [288, 294]].map(([x, y], i) => (
          <g key={x}>
            <circle cx={x} cy={y + 37} r={13} fill="#20263a" stroke={K.copper} stroke-width={5} /><circle cx={x} cy={y + 21} r={13} fill="none" stroke={K.copper} stroke-width={5} />
            <path d={`M${x + 20} ${y + 14} q10 14 0 28`} fill="none" stroke={K.copperLight} stroke-width={3} stroke-linecap="round"><animate attributeName="opacity" values="0;1;0" dur="0.9s" begin={`${-i * 0.3}s`} repeatCount="indefinite" /></path>
          </g>
        ))}
        <Tx x={256} y={52} s={18}>{l('each step is a transformer', 'всяка стъпка е трансформатор')}</Tx>
        <Tx x={150} y={440} s={15} c={C.e}>{l('your electrons live on the last step', 'твоите електрони са на последната')}</Tx>
      </g>
    );
  },

  breaker: (l) => {
    const dur = 7;
    return (
      <g>
        <Wire d="M-10 220 H132" w={18} /><Wire d="M268 220 H410" w={18} />
        <rect x={122} y={110} width={156} height={220} rx={14} fill="#dfe5f0" />
        <rect x={146} y={134} width={108} height={24} rx={5} fill="#a9b3c6" />
        <Tx x={200} y={152} s={16} c="#1c2230" w={800}>16 A</Tx>
        <Show dur={dur} from={0} to={0.36}><Flow d="M-10 220 H410" n={5} dur={3} r={10} /></Show>
        <Show dur={dur} from={0.36} to={0.62}>
          <path d="M-10 220 H410" stroke="#ff6a2b" stroke-width={18} />
          <Flow d="M-10 220 H410" n={19} dur={1.8} r={10} />
          {[40, 80, 320, 360].map((x, i) => <Heat key={x} x={x} y={200} at={i * 0.3} />)}
        </Show>
        <rect x={164} y={178} width={72} height={104} rx={8} fill="#454d61" />
        <Show dur={dur} from={0} to={0.62}><rect x={172} y={184} width={56} height={44} rx={6} fill={C.green} /><Tx x={200} y={213} s={18} c="#0f2416" w={800}>{l('ON', 'ВКЛ')}</Tx></Show>
        <Show dur={dur} from={0.62} to={1}><rect x={172} y={232} width={56} height={44} rx={6} fill={C.p} /><Tx x={200} y={261} s={17} c="#fff" w={800}>{l('OFF', 'ИЗКЛ')}</Tx></Show>
        <Show dur={dur} from={0} to={0.36}><Tx x={200} y={378} s={19} c={C.green}>{l('normal current', 'нормален ток')}</Tx></Show>
        <Show dur={dur} from={0.36} to={0.62}><Tx x={200} y={378} s={19} c={C.spark}>{l('too much current!', 'твърде много ток!')}</Tx></Show>
        <Show dur={dur} from={0.62} to={1}><Tx x={200} y={378} s={19} c={C.p}>{l('click! the circuit is cut', 'щрак! веригата е прекъсната')}</Tx></Show>
        <Tx x={200} y={62} s={18}>{l('the guard in your fuse box', 'пазачът в електрическото табло')}</Tx>
      </g>
    );
  },

  socket: (l) => (
    <g>
      <rect x={92} y={96} width={216} height={216} rx={26} fill="#e9edf5" />
      <circle cx={200} cy={204} r={82} fill="#c3cad8" /><circle cx={200} cy={204} r={74} fill="#dfe5f0" />
      <rect x={188} y={122} width={24} height={20} rx={3} fill={C.gold} /><rect x={188} y={266} width={24} height={20} rx={3} fill={C.gold} />
      <circle cx={164} cy={204} r={13} fill="#1c2230" /><circle cx={236} cy={204} r={13} fill="#1c2230" />
      <Wire d="M-10 204 H140" w={9} c="#8a5a3a" /><Wire d="M260 204 H410" w={9} c={P.water} />
      <Sway d="M0 204 H136" n={4} dur={1.6} r={9} />
      <Pulse x={164} y={204} r={15} c={C.p} />
      <Tx x={52} y={166} s={17} c={C.p}>{l('live', 'фаза')}</Tx>
      <Tx x={348} y={166} s={17} c="#7fb4ee">{l('neutral', 'нула')}</Tx>
      <Tx x={200} y={74} s={17} c={C.gold}>{l('metal clips: earth', 'щипки: заземяване')}</Tx>
      <Lead x1={200} y1={82} x2={200} y2={128} />
      <Tx x={44} y={236} s={12} c={C.soft}>{l('push and pull', 'бута и дърпа')}</Tx>
      <Tx x={356} y={236} s={12} c={C.soft}>{l('way back', 'път обратно')}</Tx>
      <Tx x={200} y={356} s={18} c={C.p} w={800}>{l('⚠ 230 volts can kill', '⚠ 230 волта могат да убият')}</Tx>
      <Tx x={200} y={386} s={16}>{l('only a plug goes in here', 'тук влиза само щепсел')}</Tx>
      <Tx x={200} y={424} s={15} c={C.soft}>{l('an open loop, waiting', 'отворен кръг, който чака')}</Tx>
    </g>
  ),

  kettle: (l) => {
    const coil = 'M96 330 H128 Q138 330 138 318 V306 Q138 294 150 294 Q162 294 162 306 V318 Q162 330 174 330 Q186 330 186 318 V306 Q186 294 198 294 Q210 294 210 306 V318 Q210 330 222 330 Q234 330 234 318 V306 Q234 294 246 294 Q258 294 258 306 V318 Q258 330 268 330 H304';
    return (
      <g>
        <path d="M274 150 Q356 150 344 236 Q338 276 292 272" fill="none" stroke="#5b6478" stroke-width={20} />
        <path d="M110 164 L64 138 L78 180 L106 212 Z" fill="#a9b3c6" />
        <path d="M118 122 H282 L306 352 H94 Z" fill="#20263a" stroke="#a9b3c6" stroke-width={7} stroke-linejoin="round" />
        <path d="M112 196 H288 L302 346 H98 Z" fill={P.water} opacity={0.75} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <circle key={i} cx={130 + i * 24} cy={280} r={6} fill="#ffffff55" stroke="#fff" stroke-width={2}>
            <animate attributeName="cy" values="284;202" dur={`${1.1 + (i % 3) * 0.25}s`} begin={`${-i * 0.31}s`} repeatCount="indefinite" />
          </circle>
        ))}
        <path d={coil} fill="none" stroke="#ff7a2e" stroke-width={22} opacity={0.35}><animate attributeName="opacity" values="0.2;0.55;0.2" dur="1.4s" repeatCount="indefinite" /></path>
        <Wire d={coil} w={11} c="#ff6a2b" />
        <Sway d={coil} n={13} dur={1.2} r={7} />
        {[66, 84].map((x, i) => <Heat key={x} x={x} y={126} at={i * 0.5} c="#dfe5f0" />)}
        <Tx x={200} y={48} s={18}>{l('rocking electrons bump into atoms', 'електроните се блъскат в атомите')}</Tx>
        <Tx x={200} y={78} s={17} c={C.spark}>{l('bumping = heat', 'блъскане = топлина')}</Tx>
        <Tx x={200} y={398} s={17} c="#ff9a5c">{l('hot metal inside the kettle', 'горещият метал в каната')}</Tx>
      </g>
    );
  },

  'led-lamp': (l) => {
    const dur = 2.4;
    return (
      <g>
        <rect x={30} y={120} width={184} height={16} rx={4} fill="#8792ad" />
        <rect x={150} y={290} width={184} height={16} rx={4} fill="#8792ad" />
        {[0, 1, 2].map((i) => {
          const o = i * 0.8;
          const x = 176 - i * 8;
          return (
            <g key={i}>
              <g>
                <animateMotion {...({ path: `M44 107 L${x} 107 L${x + 6} 277 L320 277`, keyPoints: '0;0.33;0.72;1', keyTimes: '0;0.45;0.62;1' } as object)} calcMode="linear" dur={`${dur}s`} begin={`${-o}s`} repeatCount="indefinite" />
                <Q r={12} s="-" />
              </g>
              <g opacity={0}>
                <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.56;0.58;0.85;0.95;1" dur={`${dur}s`} begin={`${-o}s`} repeatCount="indefinite" />
                <g>
                  <animateTransform attributeName="transform" type="translate" values="0 0;0 0;130 -34" keyTimes="0;0.56;1" dur={`${dur}s`} begin={`${-o}s`} repeatCount="indefinite" />
                  <path d="M206 214 q8 -14 16 0 t16 0 t16 0" fill="none" stroke={C.spark} stroke-width={5} stroke-linecap="round" />
                </g>
              </g>
            </g>
          );
        })}
        <Arrow x1={122} y1={146} x2={122} y2={284} c={C.soft} />
        <Tx x={66} y={220} s={16} c={C.soft}>{l('a step', 'стъпало')}</Tx>
        <Tx x={318} y={136} s={19} c={C.spark}>{l('light!', 'светлина!')}</Tx>
        <Tx x={200} y={48} s={18}>{l('inside an LED', 'вътре в светодиода')}</Tx>
        <Tx x={200} y={78} s={16} c={C.e}>{l('the electron falls down', 'електронът пада')}</Tx>
        <Led x={110} y={372} c={C.spark} /><Led x={200} y={372} c={C.p} /><Led x={290} y={372} c={C.e} />
        <Tx x={200} y={346} s={15} c={C.soft}>{l('the size of the step sets the colour', 'височината на стъпалото дава цвета')}</Tx>
        <Tx x={200} y={424} s={17} c={C.green}>{l('9 watts shine like an old 60', '9 вата светят като стари 60')}</Tx>
      </g>
    );
  },

  motor: (l) => {
    const wire = 'M74 330 V226 Q74 210 90 210 H134';
    return (
      <g>
        <circle cx={200} cy={200} r={92} fill="#20263a" stroke="#8792ad" stroke-width={6} />
        {[0, 90, 180, 270].map((a, i) => (
          <g key={a} transform={`rotate(${a} 200 200)`}>
            <rect x={178} y={112} width={44} height={26} rx={4} fill="#5b6478" />
            {[0, 1, 2].map((k) => <line key={k} x1={184 + k * 16} x2={184 + k * 16} y1={109} y2={141} stroke={K.copper} stroke-width={9} stroke-linecap="round" />)}
            <rect x={174} y={106} width={52} height={38} rx={8} fill="none" stroke={C.spark} stroke-width={4}>
              <animate attributeName="opacity" values="1;0.1;0.1;0.1;1" dur="3s" begin={`${-3 + i * 0.75}s`} repeatCount="indefinite" />
            </rect>
          </g>
        ))}
        <Spin x={200} y={200} dur={3}><Magnet w={100} h={34} /><circle r={7} fill="#20263a" /></Spin>
        <Wire d={wire} w={9} c={K.coat} />
        <Sway d={wire} n={5} dur={1.5} r={8} />
        <rect x={292} y={193} width={34} height={14} fill="#8792ad" />
        <Spin x={344} y={200} dur={3}><Wheel r={48} n={4} c="#7fb4ee" /></Spin>
        <Tx x={200} y={48} s={18}>{l('coils become magnets in turn', 'бобините стават магнити поред')}</Tx>
        <Tx x={200} y={78} s={16} c={C.soft}>{l('and pull the middle one round', 'и въртят този в средата')}</Tx>
        <Tx x={74} y={356} s={15} c={C.e}>{l('current in', 'влиза ток')}</Tx>
        <Tx x={330} y={280} s={15} c="#7fb4ee">{l('a fan', 'вентилатор')}</Tx>
        <Tx x={200} y={398} s={16} c={K.copperLight}>{l('generator: spinning → current', 'генератор: въртене → ток')}</Tx>
        <Tx x={200} y={426} s={16} c={C.green}>{l('motor: current → spinning', 'мотор: ток → въртене')}</Tx>
      </g>
    );
  },

  adapter: (l) => (
    <g>
      <Wire d="M-10 170 H112" w={12} /><Wire d="M288 170 H410" w={8} c={K.coat} />
      <Sway d="M0 170 H108" n={4} dur={0.9} r={10} swing={0.2} />
      <Flow d="M284 170 H400" n={4} dur={3} r={9} />
      <rect x={106} y={106} width={188} height={128} rx={18} fill="#dfe5f0" />
      <circle cx={146} cy={164} r={15} fill="none" stroke={K.copper} stroke-width={6} /><circle cx={146} cy={184} r={15} fill="none" stroke={K.copper} stroke-width={6} />
      <path d="M186 154 V194 L216 174 Z" fill="#1c2230" /><rect x={215} y={152} width={6} height={44} fill="#1c2230" />
      <rect x={246} y={150} width={7} height={48} fill={P.water} /><rect x={262} y={150} width={7} height={48} fill={P.water} />
      <Lead x1={104} y1={294} x2={146} y2={204} /><Lead x1={204} y1={320} x2={204} y2={200} /><Lead x1={300} y1={294} x2={259} y2={202} />
      <Tx x={90} y={314} s={15} c={K.copperLight}>{l('transformer', 'трансформатор')}</Tx>
      <Tx x={204} y={342} s={15}>{l('diode: one-way gate', 'диод: еднопосочна врата')}</Tx>
      <Tx x={318} y={314} s={15} c="#7fb4ee">{l('capacitor', 'кондензатор')}</Tx>
      <Tx x={52} y={128} s={17} c={C.p} w={800}>230 V</Tx><Tx x={350} y={128} s={17} c={C.green} w={800}>5 V</Tx>
      <Tx x={48} y={214} s={13} c={C.soft}>{l('to and fro', 'напред-назад')}</Tx><Tx x={348} y={214} s={14} c={C.soft}>{l('one way', 'в една посока')}</Tx>
      <Tx x={200} y={60} s={18}>{l('inside your charger', 'вътре в зарядното')}</Tx>
      <Tx x={200} y={402} s={17} c={C.green}>{l('calm, steady, like a battery', 'спокойно и равно, като батерия')}</Tx>
    </g>
  ),

  'pc-5v': (l) => {
    // eight LEDs count up in binary, as on the Ben Eater computer
    const chip = (x: number, y: number, w = 70) => (
      <g key={`${x}${y}`}>
        {Array.from({ length: Math.floor(w / 13) }, (_, i) => <rect key={i} x={x + 6 + i * 13} y={y - 5} width={5} height={46} fill="#9aa2b1" />)}
        <rect x={x} y={y} width={w} height={36} rx={3} fill="#1a1d26" /><circle cx={x + 7} cy={y + 18} r={4} fill="#454d61" />
      </g>
    );
    return (
      <g>
        <rect x={14} y={106} width={372} height={268} rx={12} fill="#ece8dc" />
        <line x1={28} x2={372} y1={126} y2={126} stroke={C.p} stroke-width={4} /><line x1={28} x2={372} y1={354} y2={354} stroke="#2456a8" stroke-width={4} />
        <Flow d="M28 354 H300" n={7} dur={6} r={7} />
        <Flow d="M336 126 H28" n={8} dur={6} r={7} />
        {[81, 181, 281].map((x) => <g key={x}><Wire d={`M${x} 354 V286`} w={5} c="#2456a8" /><Flow d={`M${x} 354 V286`} n={2} dur={2.4} r={7} /></g>)}
        {Array.from({ length: 22 }, (_, i) => [214, 326].map((y) => <rect key={`${i}${y}`} x={34 + i * 15} y={y} width={6} height={6} fill="#8b8778" />))}
        {Array.from({ length: 8 }, (_, i) => {
          const period = 2 ** (i + 1) * 0.35;
          const x = 336 - i * 36;
          return (
            <g key={i}>
              <Wire d={`M${x} 244 V126`} w={4} c="#c9a227" />
              <Led x={x} y={176} c="#7a2a24" />
              <g><animate attributeName="opacity" values="0;1" calcMode="discrete" dur={`${period}s`} begin={`${-0.35 * 45}s`} repeatCount="indefinite" /><circle cx={x} cy={178} r={17} fill={C.p} opacity={0.3} /><Led x={x} y={176} c="#ff3b2e" /><Flow d={`M${x} 244 V126`} n={2} dur={2.2} r={6} /></g>
            </g>
          );
        })}
        {chip(46, 244)}{chip(146, 244)}{chip(246, 244, 104)}
        <Tx x={34} y={92} s={16} c={C.p} a="start">+ 5 V</Tx>
        <Tx x={34} y={400} s={16} c="#7fb4ee" a="start">{l('ground (−)', 'маса (−)')}</Tx>
        <Tx x={200} y={48} s={18}>{l('your 8-bit computer', 'твоят 8-битов компютър')}</Tx>
        <Tx x={200} y={436} s={17} c={C.e}>{l('every light is moving electrons', 'всяка светлинка е движещи се електрони')}</Tx>
      </g>
    );
  },

  'whole-way': (l) => {
    const line = 'M92 118 H308 Q336 118 336 146 V204 Q336 232 308 232 H92 Q64 232 64 260 V318 Q64 346 92 346 H308';
    const stop = (x: number, y: number, name: string, inside: ComponentChildren, below = 58) => (
      <g>
        <circle cx={x} cy={y} r={38} fill="#20263a" stroke="#5b6478" stroke-width={4} />
        {inside}
        <Tx x={x} y={y + below} s={14}>{name}</Tx>
      </g>
    );
    return (
      <g>
        <Wire d={line} w={9} />
        <Sway d={line} n={22} dur={1.4} r={7} />
        {[0, 0.5].map((at) => <Along key={at} d={line} dur={3.2} at={at}><circle r={17} fill={C.spark} opacity={0.55} /><circle r={8} fill="#fff6cc" /></Along>)}
        {stop(74, 118, l('water', 'вода'), <path d="M74 92 Q94 118 88 130 A15 15 0 0 1 60 130 Q54 118 74 92 Z" fill={P.water} />, -46)}
        {stop(200, 118, l('spinning magnet', 'въртящ се магнит'), <Spin x={200} y={118} dur={1.4}><Magnet w={56} h={20} /></Spin>)}
        {stop(326, 118, l('up to 400,000 V', 'до 400 000 V'), <Pylon x={326} y={146} h={54} />, -46)}
        {stop(326, 232, l('long road', 'дългият път'), <path d="M302 240 Q314 220 326 234 T350 226" fill="none" stroke="#cfd5df" stroke-width={4} />)}
        {stop(200, 232, l('down to 230 V', 'до 230 V'), <g><circle cx={190} cy={232} r={14} fill="none" stroke={K.copper} stroke-width={5} /><circle cx={210} cy={232} r={14} fill="none" stroke={K.copper} stroke-width={5} /></g>)}
        {stop(74, 232, l('home', 'у дома'), <House x={74} y={256} s={0.5} />, -46)}
        {stop(74, 346, l('charger: 5 V', 'зарядно: 5 V'), <Tx x={74} y={356} s={28}>🔌</Tx>)}
        {stop(326, 346, l('your LED', 'твоят светодиод'), <g><circle cx={326} cy={346} r={26} fill={C.p} opacity={0.35}><animate attributeName="r" values="20;32;20" dur="1.6s" repeatCount="indefinite" /></circle><g transform="translate(326 346) scale(1.7)"><Led x={0} y={-2} c="#ff4b3e" /></g></g>)}
        <Tx x={200} y={38} s={18} c={C.spark}>{l('energy travels', 'енергията пътува')}</Tx>
        <Tx x={200} y={438} s={18} c={C.e}>{l('electrons stay home', 'електроните си стоят у дома')}</Tx>
      </g>
    );
  },
};
