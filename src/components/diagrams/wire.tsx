// Diagrams for Module 3, the copper wire. Each gets l(english, bulgarian) and draws in a 400×460 box.
import type { ComponentChildren, JSX } from 'preact';
import { Arrow, Atom, Badge, Block, C, Lead, Q, Tx } from './parts';

type L = (en: string, bg: string) => string;

const K = {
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
function Along({ d, dur, at = 0, children }: { d: string; dur: number; at?: number; children: ComponentChildren }) {
  return (
    <g>
      <animateMotion {...({ path: d } as object)} dur={`${dur}s`} begin={`${(-at * dur).toFixed(2)}s`} repeatCount="indefinite" />
      {children}
    </g>
  );
}

/** A row of electrons flowing along a path. */
const Flow = ({ d, n, dur, r = 7 }: { d: string; n: number; dur: number; r?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <Along key={i} d={d} dur={dur} at={i / n}>
        <Q r={r} s="-" />
      </Along>
    ))}
  </g>
);

/** Goes from A to B once per cycle, then waits: `from` and `to` are the moments (0 to 1) it leaves and arrives. */
function Trip({ d, dur, from, to, children }: { d: string; dur: number; from: number; to: number; children: ComponentChildren }) {
  return (
    <g>
      <animateMotion {...({ path: d, keyPoints: '0;0;1;1', keyTimes: `0;${from};${to};1` } as object)} calcMode="linear" dur={`${dur}s`} repeatCount="indefinite" />
      {children}
    </g>
  );
}

/** Shows its children only between two moments (0 to 1) of a repeating cycle. */
function Show({ dur, from, to, children }: { dur: number; from: number; to: number; children: ComponentChildren }) {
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

const Wire = ({ d, w = 10, c = K.copper }: { d: string; w?: number; c?: string }) => (
  <path d={d} fill="none" stroke={c} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />
);

// ---------- Things ----------

const Ball = ({ x, y, r = 68 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#727b8f" />
    <circle cx={x} cy={y} r={r} fill="none" stroke="#a4adc0" stroke-width={2} />
    <ellipse cx={x - r * 0.32} cy={y - r * 0.42} rx={r * 0.26} ry={r * 0.15} fill="#dfe5f0" opacity={0.35} />
  </g>
);

/** n points spread evenly around a ball, just inside its edge. */
const around = (x: number, y: number, r: number, n: number, turn = 0): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + turn;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });

const Nail = ({ x, y, h = 110, w = 11 }: { x: number; y: number; h?: number; w?: number }) => (
  <g>
    <rect x={x - w} y={y} width={w * 2} height={6} rx={2} fill={K.zinc} />
    <path d={`M${x - w / 2} ${y + 6} h${w} v${h - 18} l${-w / 2} 12 l${-w / 2} -12 Z`} fill={K.zinc} />
  </g>
);

const Coin = ({ x, y, r = 26 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={K.copper} stroke={K.copperLight} stroke-width={3} />
    <circle cx={x} cy={y} r={r * 0.68} fill="none" stroke={K.copperLight} stroke-width={1.5} opacity={0.7} />
  </g>
);

/** A lemon battery centred on x, y: nail on the left (−), coin on the right (+). The metal goes in from the top. */
function Lemon({ x, y, s = 1, kind = 'lemon' }: { x: number; y: number; s?: number; kind?: 'lemon' | 'potato' }) {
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

const Lamp = ({ x, y, r = 24, children }: { x: number; y: number; r?: number; children?: ComponentChildren }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#2b2f3d" stroke={C.ink} stroke-width={2.5} />
    {children}
    <path d={`M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7} M${x + r * 0.7} ${y - r * 0.7} L${x - r * 0.7} ${y + r * 0.7}`} stroke={C.ink} stroke-width={2.5} />
  </g>
);

const Glow = ({ x, y, r, c = C.spark }: { x: number; y: number; r: number; c?: string }) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.8} fill={c} opacity={0.18} />
    <circle cx={x} cy={y} r={r} fill={c} />
  </g>
);

const BatteryBox = ({ x, y, w = 96, h = 44 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect x={x - w / 2} y={y - h / 2} width={w / 2} height={h} fill={C.e} />
    <rect x={x} y={y - h / 2} width={w / 2} height={h} fill={C.p} />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill="none" stroke={C.ink} stroke-width={2} />
    <Tx x={x - w / 4} y={y + 8} s={24} c="#fff" w={800}>−</Tx>
    <Tx x={x + w / 4} y={y + 8} s={24} c="#fff" w={800}>+</Tx>
  </g>
);

const Cross = ({ x, y, r = 16 }: { x: number; y: number; r?: number }) => (
  <path d={`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`} stroke={C.p} stroke-width={7} stroke-linecap="round" />
);

// ---------- One diagram per card ----------

export const wireDiagrams: Record<string, (l: L) => JSX.Element> = {
  road: (l) => {
    const d = 'M28 330 C110 80 250 440 372 150';
    return (
      <g>
        <Wire d={d} w={24} />
        <path d={d} fill="none" stroke={K.coat} stroke-width={50} opacity={0.42} pathLength={100} stroke-dasharray="0 13 74 13" />
        <Flow d={d} n={9} dur={9} r={9} />
        <Lead x1={95} y1={385} x2={40} y2={318} />
        <Tx x={120} y={405} s={18} c={K.copperLight}>{l('copper', 'мед')}</Tx>
        <Lead x1={275} y1={380} x2={235} y2={296} />
        <Tx x={285} y={402} s={18} c={C.green}>{l('plastic coat', 'пластмасова обвивка')}</Tx>
        <Tx x={150} y={70} s={18} c={C.e}>{l('electrons on the move', 'електрони на път')}</Tx>
      </g>
    );
  },

  'copper-atom': (l) => (
    <g>
      <Atom cx={200} cy={232} p={29} n={35} shells={[2, 8, 18]} R={118} er={6} nr={4} speed={0.7} />
      <circle cx={200} cy={232} r={160} fill="none" stroke={C.spark} stroke-width={1.5} stroke-dasharray="5 7" opacity={0.7} />
      <Along d="M360 232 A160 160 0 1 1 40 232 A160 160 0 1 1 360 232" dur={9} at={0.18}>
        <circle r={19} fill={C.spark} opacity={0.35}>
          <animate attributeName="r" values="14;23;14" dur="1.4s" repeatCount="indefinite" />
        </circle>
        <Q r={12} s="-" />
      </Along>
      <Tx x={200} y={34} s={19} c={C.spark}>{l('1 loose electron', '1 свободен електрон')}</Tx>
      <Tx x={200} y={426} s={17} c={K.copperLight}>{l('copper: 2 + 8 + 18 + 1', 'мед: 2 + 8 + 18 + 1')}</Tx>
      <Tx x={200} y={449} s={14} c={C.soft}>{l('28 held tightly, 1 almost free', '28 държани здраво, 1 почти свободен')}</Tx>
    </g>
  ),

  sea: (l) => {
    const spots: [number, number][] = [];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) spots.push([62 + i * 69, 118 + j * 70]);
    // the lanes between the ions: electrons walk along them, turning at random-looking corners
    const X = [36, 96, 166, 234, 303, 364];
    const Y = [84, 153, 223, 293, 362];
    const walk = (n: number) => {
      const [c, r] = [n % 6, Math.floor(n / 6) % 5];
      const a = 1 + (n % 3);
      const b2 = 1 + ((n * 2) % 3);
      const at = (i: number, j: number) => `${X[(c + i) % 6]} ${Y[(r + j) % 5]}`;
      return `M${at(0, 0)} L${at(a, 0)} L${at(a, b2)} L${at(a + 2, b2)} L${at(a + 2, b2 + 1)} L${at(0, b2 + 1)} Z`;
    };
    return (
      <g>
        <rect x={22} y={70} width={356} height={306} rx={18} fill="#4a2f1f" stroke={K.copper} stroke-width={3} />
        {spots.map(([x, y]) => <g key={`${x}-${y}`} opacity={0.75}><Q x={x} y={y} r={15} s="+" /></g>)}
        {Array.from({ length: 20 }, (_, i) => (
          <Along key={i} d={walk((i * 7) % 30)} dur={9 + (i % 5)} at={(i * 0.37) % 1}>
            <Q r={9} s="-" />
          </Along>
        ))}
        <Tx x={200} y={48} s={18} c={K.copperLight}>{l('inside copper', 'вътре в медта')}</Tx>
        <Tx x={200} y={408} s={16} c={C.e}>{l('electrons roam everywhere', 'електроните бродят навсякъде')}</Tx>
        <Tx x={200} y={434} s={15} c={C.p}>{l('ions stay in place', 'йоните стоят на място')}</Tx>
      </g>
    );
  },

  'stuck-home': (l) => (
    <g>
      <rect x={22} y={70} width={356} height={306} rx={18} fill="#6b4312" stroke={C.amber} stroke-width={3} />
      {Array.from({ length: 12 }, (_, i) => {
        const x = 78 + (i % 4) * 81;
        const y = 125 + Math.floor(i / 4) * 98;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={29} fill="#00000030" stroke={C.amber} stroke-width={1.5} stroke-dasharray="3 5" />
            <Q x={x} y={y} r={13} s="+" />
            <Along d={`M${x + 29} ${y} A29 29 0 1 1 ${x - 29} ${y} A29 29 0 1 1 ${x + 29} ${y}`} dur={2.4 + (i % 3) * 0.4} at={(i * 0.29) % 1}>
              <Q r={8} s="-" />
            </Along>
          </g>
        );
      })}
      <Tx x={200} y={48} s={18} c={C.amber}>{l('inside amber', 'вътре в кехлибара')}</Tx>
      <Tx x={200} y={408} s={16} c={C.e}>{l('every electron stays home', 'всеки електрон си е у дома')}</Tx>
      <Tx x={200} y={434} s={15} c={C.soft}>{l('no road, no flow', 'няма път, няма поток')}</Tx>
    </g>
  ),

  conductors: (l) => {
    const list = (x: number, items: string[]) => items.map((t, i) => <Tx key={t} x={x} y={232 + i * 31} s={17}>{t}</Tx>);
    return (
      <g>
        <rect x={12} y={60} width={182} height={370} rx={16} fill={K.panel} />
        <rect x={206} y={60} width={182} height={370} rx={16} fill={K.panel} />
        <Tx x={103} y={44} s={20} w={800} c={C.green}>{l('conductors', 'проводници')}</Tx>
        <Tx x={297} y={44} s={20} w={800} c={C.amber}>{l('insulators', 'изолатори')}</Tx>
        <Wire d="M40 125 H166" w={34} />
        <Flow d="M34 125 H172" n={5} dur={2.5} r={9} />
        <rect x={262} y={92} width={92} height={66} rx={8} fill={C.amber} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <animateTransform attributeName="transform" type="translate" values="0 0;12 0;0 0" dur="1.1s" begin={`${-i * 0.12}s`} repeatCount="indefinite" />
            <Q x={236} y={103 + i * 22} r={9} s="-" />
          </g>
        ))}
        <Tx x={103} y={188} s={14} c={C.green}>{l('electrons get through', 'пропускат електроните')}</Tx>
        <Tx x={297} y={188} s={14} c={C.amber}>{l('electrons are blocked', 'спират електроните')}</Tx>
        {list(103, [l('silver', 'сребро'), l('copper', 'мед'), l('gold', 'злато'), l('iron', 'желязо'), l('salty water', 'солена вода'), l('your body', 'тялото ти')])}
        {list(297, [l('amber', 'кехлибар'), l('plastic', 'пластмаса'), l('rubber', 'гума'), l('glass', 'стъкло'), l('dry wood', 'сухо дърво'), l('dry air', 'сух въздух')])}
      </g>
    );
  },

  'gray-wire': (l) => {
    const scene = (y: number, silk: boolean) => {
      const c = silk ? C.silk : K.copper;
      return (
        <g>
          <rect x={40} y={y} width={330} height={9} rx={3} fill="#6b4a2e" />
          <rect x={18} y={y + 78} width={62} height={18} rx={9} fill={C.glass} />
          <path d={`M80 ${y + 87} H318`} stroke="#e9dfc8" stroke-width={5} />
          {[125, 200, 275].map((x) => <line key={x} x1={x} y1={y + 9} x2={x} y2={y + 85} stroke={c} stroke-width={3} />)}
          <circle cx={334} cy={y + 87} r={17} fill="#f4f0e6" />
          {[0, 1, 2, 3].map((i) => (
            <Along key={i} d={silk ? `M80 ${y + 87} H320` : `M80 ${y + 87} H125 V${y + 9}`} dur={silk ? 3 : 2} at={i / 4}>
              <circle r={6} fill={C.spark} />
            </Along>
          ))}
          {silk && (
            <circle cx={334} cy={y + 87} r={20} fill="none" stroke={C.spark} stroke-width={3}>
              <animate attributeName="r" values="18;34" dur="1.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0" dur="1.2s" repeatCount="indefinite" />
            </circle>
          )}
        </g>
      );
    };
    return (
      <g>
        <Tx x={200} y={48} s={18} c={C.silk}>{l('hung on silk', 'окачен на коприна')}</Tx>
        {scene(66, true)}
        <Tx x={200} y={204} s={15} c={C.green}>{l('electricity reaches the end', 'електричеството стига до края')}</Tx>
        <Tx x={200} y={268} s={18} c={K.copperLight}>{l('hung on metal wire', 'окачен на метална жица')}</Tx>
        {scene(286, false)}
        <Tx x={200} y={424} s={15} c={C.p}>{l('electricity escapes', 'електричеството изтича')}</Tx>
      </g>
    );
  },

  podium: (l) => {
    const step = (x: number, h: number, n: string, name: string, c: string, note?: string) => (
      <g>
        <rect x={x} y={390 - h} width={88} height={h} rx={8} fill={c} />
        <Tx x={x + 44} y={390 - h + 38} s={30} w={800} c="#1c1408">{n}</Tx>
        <Tx x={x + 44} y={390 - h - 14} s={16}>{name}</Tx>
        {note && <Tx x={x + 44} y={390 - h - 36} s={20}>{note}</Tx>}
      </g>
    );
    return (
      <g>
        <Tx x={200} y={48} s={18}>{l('the best conductors', 'най-добрите проводници')}</Tx>
        {step(14, 227, '1', l('silver', 'сребро'), '#cfd5df', '💰💰💰')}
        {step(110, 214, '2', l('copper', 'мед'), K.copper, '💰')}
        {step(206, 150, '3', l('gold', 'злато'), C.gold, '💰💰💰')}
        {step(302, 128, '4', l('aluminium', 'алуминий'), '#97a1b3', '💰')}
        <Tx x={250} y={180} s={20}>💰💰💰</Tx>
        <circle cx={154} cy={330} r={25} fill="none" stroke="#1c1408" stroke-width={3}>
          <animate attributeName="r" values="21;27;21" dur="1.6s" repeatCount="indefinite" />
        </circle>
        <Tx x={154} y={338} s={22} c="#1c1408" w={800}>✓</Tx>
        <Tx x={200} y={428} s={15} c={K.copperLight}>{l('copper: great and affordable', 'медта: отлична и достъпна')}</Tx>
      </g>
    );
  },

  coat: (l) => (
    <g>
      <circle cx={200} cy={220} r={140} fill={K.coat} />
      <circle cx={200} cy={220} r={86} fill={K.copper} />
      <circle cx={200} cy={220} r={86} fill="none" stroke={K.copperLight} stroke-width={3} />
      {Array.from({ length: 9 }, (_, i) => {
        // bounce between points on the inner edge, never into the coat
        const pts = Array.from({ length: 5 }, (_, k) => around(200, 220, 70, 23)[(i * 5 + k * (9 + (i % 3))) % 23]);
        return (
          <Along key={i} d={`M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L')} Z`} dur={6 + (i % 4)} at={(i * 0.31) % 1}>
            <Q r={10} s="-" />
          </Along>
        );
      })}
      <Lead x1={80} y1={395} x2={150} y2={265} />
      <Tx x={92} y={415} s={18} c={K.copperLight}>{l('copper', 'мед')}</Tx>
      <Lead x1={300} y1={395} x2={292} y2={300} />
      <Tx x={292} y={415} s={18} c={C.green}>{l('plastic', 'пластмаса')}</Tx>
      <Tx x={200} y={48} s={17}>{l('a wire, seen from its cut end', 'жица, гледана в разрез')}</Tx>
      <Tx x={200} y={446} s={14} c={C.soft}>{l('electrons bounce back from the coat', 'електроните не минават през обвивката')}</Tx>
    </g>
  ),

  'amber-wire': (l) => (
    <g>
      <Block x={15} y={185} w={140} h={150} fill={C.wool} cols={2} rows={3} missingE={4} />
      <Block x={245} y={185} w={140} h={150} fill={C.amber} cols={2} rows={3} />
      {[205, 255, 305].map((y) => <Q key={y} x={315} y={y + 2} r={8} s="-" />)}
      <Wire d="M100 185 C110 90 290 90 300 185" w={9} />
      <Trip d="M300 180 C290 90 110 90 100 180" dur={5} from={0.2} to={0.5}>
        <Q r={9} s="-" />
      </Trip>
      <Tx x={85} y={362} s={18}>{l('wool', 'вълна')}</Tx>
      <Tx x={315} y={362} s={18} c={C.amber}>{l('amber', 'кехлибар')}</Tx>
      <Tx x={200} y={72} s={17} c={K.copperLight}>{l('copper wire', 'медна жица')}</Tx>
      <Tx x={200} y={405} s={16} c={C.e}>{l('only one at the touching spot leaves', 'тръгва само този на мястото на допира')}</Tx>
      <Tx x={200} y={432} s={16} c={C.soft}>{l('the rest are stuck', 'останалите са заседнали')}</Tx>
    </g>
  ),

  'two-balls': (l) => (
    <g>
      <Ball x={103} y={220} r={82} />
      <Ball x={297} y={220} r={82} />
      {around(103, 220, 66, 8).map(([x, y], i) => (
        <g key={i}>
          <animateTransform attributeName="transform" type="translate" values={`${(103 - x) * 0.7} ${(220 - y) * 0.7};0 0;0 0`} keyTimes="0;0.35;1" calcMode="spline" keySplines="0.2 0.8 0.3 1;0 0 1 1" dur="4s" repeatCount="indefinite" />
          <Q x={x} y={y} r={11} s="-" />
        </g>
      ))}
      {around(297, 220, 66, 8).map(([x, y], i) => (
        <g key={i}>
          <animateTransform attributeName="transform" type="translate" values={`${(297 - x) * 0.7} ${(220 - y) * 0.7};0 0;0 0`} keyTimes="0;0.35;1" calcMode="spline" keySplines="0.2 0.8 0.3 1;0 0 1 1" dur="4s" repeatCount="indefinite" />
          <Q x={x} y={y} r={11} s="+" />
        </g>
      ))}
      <Tx x={103} y={340} s={17} c={C.e}>{l('extra electrons', 'излишни електрони')}</Tx>
      <Tx x={297} y={340} s={17} c={C.p}>{l('electrons missing', 'липсват електрони')}</Tx>
      <Tx x={200} y={90} s={18}>{l('two metal balls', 'две метални топки')}</Tx>
      <Tx x={200} y={400} s={15} c={C.soft}>{l('charge spreads over the whole surface', 'зарядът се разпръсква по цялата повърхност')}</Tx>
    </g>
  ),

  rush: (l) => {
    const from = around(92, 210, 54, 6, 0.5);
    const to = around(308, 210, 54, 6, 0.5);
    const dur = 5;
    return (
      <g>
        <Ball x={92} y={210} r={74} />
        <Ball x={308} y={210} r={74} />
        <Wire d="M160 210 H240" w={16} />
        {to.map(([x, y], i) => <Q key={i} x={x} y={y} r={11} s="+" />)}
        {from.map(([x, y], i) => {
          const [tx, ty] = to[(i * 5 + 3) % 6];
          const ex = tx + (308 - tx) * 0.42;
          const ey = ty + (210 - ty) * 0.42;
          return (
            <Trip key={i} d={`M${x} ${y} L160 210 L240 210 L${ex} ${ey}`} dur={dur} from={0.24 + i * 0.025} to={0.4 + i * 0.025}>
              <Q r={11} s="-" />
            </Trip>
          );
        })}
        <Show dur={dur} from={0} to={0.4}>
          <Badge x={92} y={325} text="−6" c={C.e} />
          <Badge x={308} y={325} text="+6" c={C.p} />
        </Show>
        <Show dur={dur} from={0.5} to={1}>
          <Badge x={92} y={325} text="0" c={C.line} />
          <Badge x={308} y={325} text="0" c={C.line} />
        </Show>
        <Tx x={200} y={90} s={18} c={K.copperLight}>{l('copper wire', 'медна жица')}</Tx>
        <Tx x={200} y={400} s={18} c={C.spark}>{l('whoosh! an electric current', 'фиу! електрически ток')}</Tx>
        <Tx x={200} y={428} s={15} c={C.soft}>{l('and it is over', 'и всичко приключва')}</Tx>
      </g>
    );
  },

  even: (l) => {
    const dur = 5;
    const level = (from: number, to: number) => (
      <>
        <animate attributeName="y" values={`${from};${from};${to};${to}`} keyTimes="0;0.15;0.6;1" dur={`${dur}s`} repeatCount="indefinite" />
        <animate attributeName="height" values={`${310 - from};${310 - from};${310 - to};${310 - to}`} keyTimes="0;0.15;0.6;1" dur={`${dur}s`} repeatCount="indefinite" />
      </>
    );
    return (
      <g>
        <rect x={40} y={130} width={110} height={180} fill={C.e} opacity={0.85}>{level(130, 195)}</rect>
        <rect x={250} y={260} width={110} height={50} fill={C.e} opacity={0.85}>{level(260, 195)}</rect>
        <rect x={150} y={284} width={100} height={26} fill={C.e} opacity={0.85} />
        <path d="M40 105 V310 H360 V105 M150 105 V284 H250 V105" fill="none" stroke={C.ink} stroke-width={4} stroke-linejoin="round" />
        <Show dur={dur} from={0.12} to={0.6}>
          <Arrow x1={168} y1={295} x2={234} y2={295} c="#fff" w={5} />
        </Show>
        <Show dur={dur} from={0} to={0.58}>
          <line x1={155} y1={130} x2={245} y2={130} stroke={C.spark} stroke-width={2} stroke-dasharray="5 5" />
          <line x1={155} y1={260} x2={245} y2={260} stroke={C.spark} stroke-width={2} stroke-dasharray="5 5" />
          <Arrow x1={200} y1={190} x2={200} y2={136} c={C.spark} />
          <Arrow x1={200} y1={200} x2={200} y2={254} c={C.spark} />
          <Tx x={200} y={362} s={19} c={C.spark}>{l('difference → push → flow', 'разлика → тласък → поток')}</Tx>
        </Show>
        <Show dur={dur} from={0.6} to={1}>
          <Tx x={200} y={362} s={19} c={C.soft}>{l('even → no push → no flow', 'изравнени → няма поток')}</Tx>
        </Show>
        <Tx x={200} y={72} s={18}>{l('electrons behave like water', 'електроните са като водата')}</Tx>
        <Tx x={200} y={412} s={17} c={C.e}>{l('electrical difference = voltage', 'електрическа разлика = напрежение')}</Tx>
      </g>
    );
  },

  'full-pipe': (l) => (
    <g>
      <rect x={-20} y={130} width={440} height={170} fill={K.copper} />
      <rect x={-20} y={130} width={440} height={12} fill={K.copperLight} opacity={0.6} />
      {Array.from({ length: 40 }, (_, i) => {
        const x = 24 + (i % 10) * 39 + (Math.floor(i / 10) % 2) * 16 - 8;
        const y = 160 + Math.floor(i / 10) * 37;
        const a = (i * 7) % 5;
        return (
          <g key={i}>
            <animateTransform attributeName="transform" type="translate" values={`0 0;${a - 2} ${2 - ((i * 3) % 5)};${2 - a} ${((i * 2) % 5) - 2};0 0`} dur={`${0.7 + (i % 5) * 0.13}s`} repeatCount="indefinite" />
            <Q x={x} y={y} r={11} s="-" />
          </g>
        );
      })}
      <Tx x={200} y={80} s={18}>{l('a wire connected to nothing', 'жица, която не е свързана с нищо')}</Tx>
      <Tx x={200} y={345} s={16} c={C.soft}>{l('free electrons in 10 cm of wire:', 'свободни електрони в 10 см жица:')}</Tx>
      <Tx x={200} y={378} s={17} c={C.e} w={800}>{l('2,800,000,000,000,000,000,000', '2 800 000 000 000 000 000 000')}</Tx>
      <Tx x={200} y={420} s={15} c={K.copperLight}>{l('already full, like a hose', 'вече пълна, като маркуч')}</Tx>
    </g>
  ),

  nudge: (l) => (
    <g>
      <rect x={62} y={180} width={276} height={56} rx={6} fill={K.copper} />
      <rect x={62} y={180} width={276} height={8} fill={K.copperLight} opacity={0.6} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;40 0;40 0" keyTimes="0;0.4;0.55;1" dur="2.2s" repeatCount="indefinite" />
        {Array.from({ length: 8 }, (_, i) => <Q key={i} x={40 + i * 40 - (i === 0 ? 4 : 0)} y={208} r={15} s="-" />)}
      </g>
      <Show dur={2.2} from={0.36} to={0.75}>
        <Arrow x1={36} y1={262} x2={92} y2={262} c={C.spark} w={5} />
        <Arrow x1={318} y1={262} x2={374} y2={262} c={C.spark} w={5} />
      </Show>
      <Tx x={70} y={150} s={17} c={C.spark}>{l('one in', 'един влиза')}</Tx>
      <Tx x={326} y={150} s={17} c={C.spark}>{l('one out', 'друг излиза')}</Tx>
      <Tx x={200} y={336} s={17}>{l('the push travels 20 cm', 'тласъкът изминава 20 см')}</Tx>
      <Tx x={200} y={362} s={17}>{l('in a billionth of a second', 'за една милиардна от секундата')}</Tx>
      <Tx x={200} y={402} s={15} c={C.soft}>{l('each electron moves only a little', 'всеки електрон се мести съвсем малко')}</Tx>
    </g>
  ),

  snail: (l) => (
    <g>
      <line x1={15} y1={200} x2={385} y2={200} stroke="#4c7a4f" stroke-width={5} stroke-linecap="round" />
      <g>
        <animateTransform attributeName="transform" type="translate" values="-20 0;290 0" dur="9s" repeatCount="indefinite" />
        <path d="M10 197 Q14 182 36 182 H84 Q92 182 94 164 Q104 156 110 166 Q114 190 98 197 Z" fill="#d9b98c" />
        <line x1={100} y1={162} x2={96} y2={142} stroke="#d9b98c" stroke-width={3} />
        <line x1={106} y1={162} x2={110} y2={142} stroke="#d9b98c" stroke-width={3} />
        <circle cx={96} cy={141} r={3.5} fill={C.ink} />
        <circle cx={110} cy={141} r={3.5} fill={C.ink} />
        <circle cx={54} cy={161} r={29} fill="#a8643c" />
        <path d="M54 161 m0 -4 a6 6 0 1 1 -7 8 a13 13 0 1 1 20 4 a20 20 0 1 1 6 -20" fill="none" stroke="#6d3d22" stroke-width={4} stroke-linecap="round" />
      </g>
      <rect x={15} y={276} width={370} height={70} rx={6} fill={K.copper} />
      {[[70, 0], [170, 0.3], [270, 0.6]].map(([x, at]) => (
        <Along key={x} d={`M${x} 310 l18 -22 l-26 14 l30 26 l-16 -34 l-20 30 l32 -8 l-22 -20 l14 36 Z`} dur={1.6} at={at}>
          <Q r={10} s="-" />
        </Along>
      ))}
      <Tx x={200} y={95} s={18} c={C.green}>{l('snail: 1 millimetre a second', 'охлюв: 1 милиметър в секунда')}</Tx>
      <Tx x={200} y={262} s={18} c={C.e}>{l('electron: 1.5 centimetres an hour', 'електрон: 1,5 сантиметра на час')}</Tx>
      <Tx x={200} y={384} s={15} c={C.soft}>{l('they zigzag wildly', 'мятат се диво')}</Tx>
      <Tx x={200} y={406} s={15} c={C.soft}>{l('but hardly get anywhere', 'но почти не напредват')}</Tx>
    </g>
  ),

  'keep-going': (l) => {
    const loop = 'M85 190 C85 80 315 80 315 190 C315 360 85 360 85 190 Z';
    return (
      <g>
        <Wire d={loop} w={14} />
        <Ball x={85} y={190} r={48} />
        <Ball x={315} y={190} r={48} />
        <Flow d={loop} n={14} dur={7} r={9} />
        <circle cx={200} cy={317} r={46} fill="#2d3142" stroke={C.spark} stroke-width={3} />
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0 200 317" to="360 200 317" dur="2.4s" repeatCount="indefinite" />
          {[0, 120, 240].map((a) => <path key={a} d="M200 317 q16 -10 10 -34 q-20 6 -10 34" fill={C.spark} transform={`rotate(${a} 200 317)`} />)}
        </g>
        <Badge x={85} y={190} text="−" c={C.e} />
        <Badge x={315} y={190} text="+" c={C.p} />
        <Tx x={200} y={70} s={17} c={K.copperLight}>{l('electrons flow through the wire', 'електроните текат по жицата')}</Tx>
        <Tx x={200} y={394} s={18} c={C.spark}>{l('a pump brings them back', 'помпа ги връща обратно')}</Tx>
        <Tx x={200} y={424} s={15} c={C.soft}>{l('what could it be?', 'какво може да е тя?')}</Tx>
      </g>
    );
  },

  lemon: (l) => {
    const wire = 'M152 152 V100 Q152 84 168 84 H232 Q248 84 248 100 V184';
    return (
      <g>
        <Wire d={wire} w={9} c={K.coat} />
        <Lemon x={200} y={285} s={1.5} />
        <Flow d={wire} n={7} dur={4} r={9} />
        <Badge x={92} y={190} text="−" c={C.e} />
        <Badge x={318} y={190} text="+" c={C.p} />
        <Tx x={200} y={58} s={18} c={C.e}>{l('electrons', 'електрони')}</Tx>
        <Tx x={92} y={405} s={16} c={K.zinc}>{l('zinc-coated nail', 'поцинкован пирон')}</Tx>
        <Tx x={308} y={405} s={16} c={K.copperLight}>{l('copper coin', 'медна монета')}</Tx>
        <Tx x={200} y={440} s={17} c={K.lemon}>{l('a lemon battery', 'батерия от лимон')}</Tx>
      </g>
    );
  },

  'zinc-gives': (l) => {
    const dur = 4;
    const out = 'M160 250 L150 165 V72 H400';
    return (
      <g>
        <rect x={0} y={180} width={400} height={230} fill={K.juice} />
        <line x1={0} y1={180} x2={400} y2={180} stroke={K.lemon} stroke-width={3} />
        <Wire d="M150 120 V72 H400" w={14} c={K.coat} />
        <path d="M100 120 H200 V360 L150 400 L100 360 Z" fill={K.steel} />
        <path d="M100 120 H200 V360 L150 400 L100 360 Z" fill="none" stroke={K.zinc} stroke-width={9} />
        {[205, 295, 340].map((y) => (
          <g key={y}>
            <circle cx={176} cy={y} r={17} fill="#dfe5f0" />
            <Tx x={176} y={y + 5} s={14} c="#1c2230" w={800}>Zn</Tx>
          </g>
        ))}
        <Trip d="M176 250 L320 270" dur={dur} from={0.15} to={0.65}>
          <circle r={18} fill="#dfe5f0" />
          <Tx x={0} y={5} s={14} c="#1c2230" w={800}>Zn</Tx>
          <Show dur={dur} from={0.2} to={1}>
            <circle cx={17} cy={-17} r={12} fill={C.p} />
            <Tx x={17} y={-12} s={13} c="#fff" w={800}>2+</Tx>
          </Show>
        </Trip>
        {[0, 0.08].map((o) => (
          <Trip key={o} d={out} dur={dur} from={0.2 + o} to={0.8 + o}>
            <Q r={10} s="-" />
          </Trip>
        ))}
        <Tx x={285} y={48} s={17} c={C.e}>{l('2 electrons leave', '2 електрона тръгват')}</Tx>
        <Tx x={52} y={150} s={17} c={K.zinc}>{l('nail', 'пирон')}</Tx>
        <Tx x={300} y={330} s={16}>{l('zinc ion', 'цинков йон')}</Tx>
        <Tx x={300} y={352} s={16}>{l('floats away', 'отплува')}</Tx>
        <Tx x={300} y={396} s={16} c={K.lemon}>{l('lemon juice', 'лимонов сок')}</Tx>
      </g>
    );
  },

  juice: (l) => {
    const wire = 'M70 150 V95 Q70 80 85 80 H315 Q330 80 330 95 V150';
    const H = ({ children }: { children?: ComponentChildren }) => (
      <g>
        <circle r={14} fill={C.p} />
        <Tx x={0} y={5} s={14} c="#fff" w={800}>H⁺</Tx>
        {children}
      </g>
    );
    return (
      <g>
        <rect x={30} y={175} width={340} height={200} rx={26} fill={K.juice} stroke={K.lemon} stroke-width={3} />
        <Wire d={wire} w={10} c={K.coat} />
        <rect x={56} y={145} width={28} height={200} rx={4} fill={K.zinc} />
        <rect x={316} y={145} width={28} height={200} rx={4} fill={K.copper} />
        <Flow d={wire} n={7} dur={4} r={9} />
        {[215, 262, 308].map((y, i) => (
          <Along key={y} d={`M112 ${y} H298`} dur={4} at={i * 0.33}><H /></Along>
        ))}
        {[215, 262, 308].map((y, i) => (
          <Along key={y} d={`M112 ${y} H298`} dur={4} at={i * 0.33 + 0.5}><H /></Along>
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <animateTransform attributeName="transform" type="translate" values={`${300 - i * 5} 330;${296 - i * 5} 185`} dur="2.4s" begin={`${-i * 0.8}s`} repeatCount="indefinite" />
            <circle r={7} fill="none" stroke="#fff" stroke-width={2} />
          </g>
        ))}
        <Tx x={200} y={55} s={17} c={C.e}>{l('outside: electrons', 'отвън: електрони')}</Tx>
        <Tx x={200} y={358} s={17} c={C.p}>{l('inside: ions', 'вътре: йони')}</Tx>
        <Tx x={70} y={402} s={15} c={K.zinc}>{l('zinc −', 'цинк −')}</Tx>
        <Tx x={330} y={402} s={15} c={K.copperLight}>{l('copper +', 'мед +')}</Tx>
        <Tx x={200} y={436} s={16} c={C.green}>{l('together they close the loop', 'заедно затварят кръга')}</Tx>
      </g>
    );
  },

  'zinc-fuel': (l) => {
    const dur = 7;
    const eat = (attr: string, a: number, b: number) => <animate attributeName={attr} values={`${a};${b};${b}`} keyTimes="0;0.85;1" dur={`${dur}s`} repeatCount="indefinite" />;
    return (
      <g>
        <rect x={0} y={170} width={400} height={215} fill={K.juice} />
        <line x1={0} y1={170} x2={400} y2={170} stroke={K.lemon} stroke-width={3} />
        <rect x={80} y={95} width={64} height={12} rx={3} fill={K.zinc} />
        <rect x={94} y={105} width={36} height={66} fill={K.zinc} />
        <rect x={94} y={170} width={36} height={180} fill={K.zinc}>{eat('x', 94, 108)}{eat('width', 36, 8)}</rect>
        {[[132, 200], [134, 240], [132, 280], [134, 320]].map(([x, y], i) => (
          <Along key={y} d={`M${x} ${y} L${x + 95} ${y - 12 + i * 8}`} dur={2.8} at={i * 0.27}>
            <circle r={8} fill="#dfe5f0" />
          </Along>
        ))}
        <Coin x={318} y={215} r={48} />
        <Tx x={318} y={300} s={16} c={K.copperLight}>{l('coin: unchanged', 'монета: същата')}</Tx>
        <Tx x={112} y={376} s={16} c="#fff">{l('nail: shrinking', 'пирон: изтънява')}</Tx>
        <Tx x={200} y={58} s={19} c={K.zinc}>{l('zinc is the fuel', 'цинкът е горивото')}</Tx>
        <Tx x={200} y={424} s={17} c={C.p}>{l('don’t eat this lemon!', 'не яж този лимон!')}</Tx>
      </g>
    );
  },

  potato: (l) => (
    <g>
      <Lemon x={105} y={190} s={0.95} />
      <Lemon x={295} y={190} s={0.95} kind="potato" />
      <Tx x={105} y={270} s={18} c={K.lemon}>{l('lemon', 'лимон')}</Tx>
      <Tx x={295} y={270} s={18} c={K.card}>{l('potato', 'картоф')}</Tx>
      <Tx x={200} y={62} s={18}>{l('same two metals, same push', 'същите метали, същият тласък')}</Tx>
      <rect x={40} y={305} width={320} height={110} rx={16} fill={K.panel} />
      <Tx x={62} y={340} s={16} a="start">{l('raw potato', 'суров картоф')}</Tx>
      <Q x={210} y={334} r={9} s="-" />
      <Tx x={62} y={388} s={16} a="start">{l('boiled', 'варен')} ♨</Tx>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} opacity={0}>
          <animate attributeName="opacity" values="0;0;1;1" keyTimes={`0;${(0.05 + i * 0.05).toFixed(2)};${(0.1 + i * 0.05).toFixed(2)};1`} dur="4s" repeatCount="indefinite" />
          <Q x={210 + (i % 5) * 26} y={371 + Math.floor(i / 5) * 24} r={9} s="-" />
        </g>
      ))}
      <Tx x={200} y={442} s={15} c={C.green}>{l('up to 10 times more power', 'до 10 пъти повече мощност')}</Tx>
    </g>
  ),

  'volta-again': (l) => {
    const layers = Array.from({ length: 9 }, (_, i) => [K.copper, K.card, K.zinc][i % 3]);
    const row = (y: number, c: string, t: string) => (
      <g>
        <rect x={118} y={y - 13} width={18} height={18} rx={4} fill={c} />
        <Tx x={146} y={y + 2} s={16} a="start">{t}</Tx>
      </g>
    );
    return (
      <g>
        {layers.map((c, i) => <rect key={i} x={42} y={110 + i * 21} width={100} height={19} rx={5} fill={c} />)}
        <rect x={34} y={300} width={116} height={12} rx={4} fill="#6b4a2e" />
        <Lemon x={290} y={250} s={1} />
        <Tx x={200} y={215} s={36} w={800} c={C.spark}>=</Tx>
        <Tx x={92} y={84} s={18}>{l('Volta, 1800', 'Волта, 1800 г.')}</Tx>
        <Tx x={290} y={84} s={18}>{l('you, today', 'ти, днес')}</Tx>
        {row(360, K.zinc, l('zinc', 'цинк'))}
        {row(390, K.card, l('something wet', 'нещо мокро'))}
        <path d="M136 377 v14 q0 4 -4 4 h-14 Z" fill={K.lemon} />
        {row(420, K.copper, l('copper', 'мед'))}
      </g>
    );
  },

  'one-lemon': (l) => (
    <g>
      <rect x={125} y={48} width={150} height={150} rx={16} fill="#c9a227" />
      <rect x={135} y={58} width={130} height={130} rx={10} fill="#23262f" />
      <rect x={147} y={70} width={106} height={48} rx={5} fill="#b9cfa8" />
      <Tx x={200} y={106} s={32} c="#1c2417" w={800}>{l('0.9 V', '0,9 V')}</Tx>
      <circle cx={200} cy={152} r={20} fill="#3a3f4d" />
      <line x1={200} y1={152} x2={210} y2={137} stroke={C.ink} stroke-width={4} stroke-linecap="round" />
      <path d="M150 186 C90 230 130 230 162 262" fill="none" stroke="#11131a" stroke-width={9} />
      <path d="M150 186 C90 230 130 230 162 262" fill="none" stroke="#565d70" stroke-width={5} />
      <path d="M250 186 C310 215 262 230 238 262" fill="none" stroke={C.p} stroke-width={5} />
      <Lemon x={200} y={330} s={1.1} />
      <Along d="M162 262 C130 230 90 230 150 186" dur={3.5}><Q r={8} s="-" /></Along>
      <Tx x={200} y={424} s={17} c={C.green}>{l('a good push', 'добър тласък')}</Tx>
      <Tx x={200} y={448} s={17} c={C.p}>{l('but only a trickle', 'но само струйка')}</Tx>
    </g>
  ),

  'lemon-row': (l) => {
    const xs = [56, 152, 248, 344];
    const up = 'M39 268 V150 H176 M224 150 H361 V290';
    return (
      <g>
        <Wire d={up} w={6} c={K.coat} />
        {xs.slice(0, 3).map((x, i) => (
          <Wire key={x} d={`M${x + 17} 290 C${x + 30} 230 ${xs[i + 1] - 34} 230 ${xs[i + 1] - 17} 268`} w={6} c={K.coat} />
        ))}
        {xs.map((x) => <Lemon key={x} x={x} y={318} s={0.52} />)}
        <circle cx={200} cy={112} r={62} fill={C.p} opacity={0.2}>
          <animate attributeName="opacity" values="0.12;0.3;0.12" dur="1.6s" repeatCount="indefinite" />
        </circle>
        <path d="M178 136 V108 A22 22 0 0 1 222 108 V136 Z" fill="#ff4b3e" />
        <rect x={173} y={134} width={54} height={8} rx={2} fill="#c92f25" />
        <path d="M188 142 V150 H176 M212 142 V150 H224" fill="none" stroke="#cfd5df" stroke-width={4} />
        <Flow d="M39 268 V150 H176" n={4} dur={3.4} r={7} />
        <Flow d="M224 150 H361 V290" n={4} dur={3.4} r={7} />
        {xs.slice(0, 3).map((x, i) => (
          <Flow key={x} d={`M${xs[i + 1] - 17} 268 C${xs[i + 1] - 34} 230 ${x + 30} 230 ${x + 17} 290`} n={1} dur={1.7} r={7} />
        ))}
        <Tx x={200} y={36} s={18} c={C.p}>{l('a red LED', 'червен светодиод')}</Tx>
        {xs.map((x) => <Tx key={x} x={x} y={376} s={16} c={K.lemon}>{l('0.9 V', '0,9 V')}</Tx>)}
        {[104, 200, 296].map((x) => <Tx key={x} x={x} y={376} s={18}>+</Tx>)}
        <Tx x={200} y={416} s={24} w={800}>{l('= 3.6 V', '= 3,6 V')}</Tx>
      </g>
    );
  },

  cut: (l) => {
    const dur = 6;
    const [cx, cy, r] = [200, 215, 118];
    return (
      <g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={K.copper} stroke-width={12} />
        <Show dur={dur} from={0.5} to={1}>
          <path d={`M${cx - 26} ${cy - r + 1} A${r} ${r} 0 0 1 ${cx + 26} ${cy - r + 1}`} fill="none" stroke="#171b29" stroke-width={20} />
        </Show>
        {/* equal spacing and a quarter turn make the loop seamless; it stands still while the wire is cut */}
        {Array.from({ length: 12 }, (_, i) => {
          const at = (k: number) => {
            const a = ((i * 30 + 15 + k * 90) * Math.PI) / 180;
            return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
          };
          return (
            <Trip key={i} d={`M${at(0)} A${r} ${r} 0 0 1 ${at(1)}`} dur={dur} from={0.001} to={0.5}>
              <Q r={9} s="-" />
            </Trip>
          );
        })}
        <BatteryBox x={cx} y={cy + r} />
        <Lamp x={cx + r} y={cy}>
          <Show dur={dur} from={0} to={0.52}><Glow x={cx + r} y={cy} r={24} /></Show>
        </Lamp>
        <Show dur={dur} from={0.5} to={1}>
          <Tx x={cx} y={cy - r - 14} s={32}>✂️</Tx>
          <Tx x={cx} y={412} s={18} c={C.p}>{l('cut: everything stops', 'прекъсната: всичко спира')}</Tx>
          <Tx x={cx} y={438} s={15} c={C.soft}>{l('open circuit', 'отворена верига')}</Tx>
        </Show>
        <Show dur={dur} from={0} to={0.5}>
          <Tx x={cx} y={412} s={18} c={C.green}>{l('joined: electrons flow', 'свързана: електроните текат')}</Tx>
          <Tx x={cx} y={438} s={15} c={C.soft}>{l('closed circuit', 'затворена верига')}</Tx>
        </Show>
      </g>
    );
  },

  short: (l) => {
    const d = 'M130 280 H80 Q60 280 60 260 V150 Q60 130 80 130 H320 Q340 130 340 150 V260 Q340 280 320 280 H270';
    return (
      <g>
        <path d={d} fill="none" stroke="#ff7a2e" stroke-width={34} opacity={0.25}>
          <animate attributeName="opacity" values="0.12;0.42;0.12" dur="0.9s" repeatCount="indefinite" />
        </path>
        <Wire d={d} w={14} c="#ff6a2b" />
        <Flow d={d} n={22} dur={2.2} r={8} />
        <BatteryBox x={200} y={280} w={140} h={62} />
        {[120, 200, 280].map((x, i) => (
          <path key={x} d={`M${x} 108 q-10 -12 0 -24 q10 -12 0 -24`} fill="none" stroke={C.spark} stroke-width={4} stroke-linecap="round">
            <animate attributeName="opacity" values="0;1;0" dur="1.3s" begin={`${-i * 0.4}s`} repeatCount="indefinite" />
          </path>
        ))}
        <Cross x={200} y={195} r={26} />
        <Tx x={200} y={360} s={20} c={C.p} w={800}>{l('short circuit', 'късо съединение')}</Tx>
        <Tx x={200} y={390} s={16}>{l('nothing slows the electrons down', 'нищо не бави електроните')}</Tx>
        <Tx x={200} y={416} s={16} c={C.spark}>{l('hot wire, hot battery, fire!', 'гореща жица, гореща батерия, пожар!')}</Tx>
      </g>
    );
  },

  jumper: (l) => {
    const X = (i: number) => 47 + i * 34;
    const arcs = [
      { d: `M${X(1)} 165 C${X(1)} 60 ${X(5)} 60 ${X(5)} 165`, c: '#e2453c' },
      { d: `M${X(3)} 299 C${X(3)} 215 ${X(9)} 225 ${X(9)} 299`, c: C.e },
      { d: `M${X(7)} 165 C${X(7) + 70} 185 ${X(7) - 60} 250 ${X(6)} 299`, c: K.coat },
    ];
    return (
      <g>
        <rect x={18} y={110} width={364} height={288} rx={12} fill="#ece8dc" />
        <rect x={18} y={244} width={364} height={16} fill="#cfc9b8" />
        {Array.from({ length: 10 }, (_, i) =>
          [0, 1].map((half) => <rect key={`${i}${half}`} x={X(i) - 9} y={half ? 266 : 124} width={18} height={114} rx={6} fill={K.copper} opacity={0.45} />),
        )}
        {Array.from({ length: 10 }, (_, i) =>
          Array.from({ length: 10 }, (_, j) => <rect key={`${i}-${j}`} x={X(i) - 5} y={(j < 5 ? 133 : 275) + (j % 5) * 22 - 5} width={10} height={10} rx={2} fill="#3a3a3a" />),
        )}
        {arcs.map((a) => (
          <g key={a.d}>
            <path d={a.d} fill="none" stroke={a.c} stroke-width={11} stroke-linecap="round" />
            {[0, 1, 2].map((i) => <Along key={i} d={a.d} dur={3} at={i / 3}><circle r={4.5} fill="#fff" /></Along>)}
          </g>
        ))}
        <Tx x={200} y={56} s={18}>{l('jumper wires on a breadboard', 'проводници на макетна платка')}</Tx>
        <Tx x={200} y={430} s={15} c={K.copperLight}>{l('hidden metal clips join 5 holes', 'скрити щипки свързват по 5 дупчици')}</Tx>
      </g>
    );
  },

  narrow: (l) => (
    <g>
      <rect x={-20} y={150} width={150} height={120} fill={K.copper} />
      <rect x={270} y={150} width={150} height={120} fill={K.copper} />
      <rect x={128} y={196} width={144} height={28} fill="#ff6a2b" />
      <rect x={118} y={182} width={164} height={56} rx={20} fill="#ff8a3c" opacity={0.3}>
        <animate attributeName="opacity" values="0.15;0.5;0.15" dur="1.2s" repeatCount="indefinite" />
      </rect>
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i}>
          <animateTransform attributeName="transform" type="translate" values={`0 0;${4 + (i % 3)} ${(i % 3) - 1};0 0`} dur={`${0.5 + (i % 4) * 0.1}s`} repeatCount="indefinite" />
          <Q x={14 + (i % 4) * 31} y={166 + Math.floor(i / 4) * 29} r={11} s="-" />
        </g>
      ))}
      <Flow d="M118 210 H420" n={5} dur={6} r={11} />
      {[160, 200, 240].map((x, i) => (
        <path key={x} d={`M${x} 172 q-7 -9 0 -18 q7 -9 0 -18`} fill="none" stroke={C.spark} stroke-width={3.5} stroke-linecap="round">
          <animate attributeName="opacity" values="0;1;0" dur="1.4s" begin={`${-i * 0.4}s`} repeatCount="indefinite" />
        </path>
      ))}
      <Tx x={200} y={84} s={18}>{l('a crowd at the narrow part', 'тълпа пред тясното')}</Tx>
      <Tx x={200} y={325} s={17} c={C.spark}>{l('bumping makes heat', 'блъскането създава топлина')}</Tx>
      <Tx x={200} y={385} s={44} w={800} c={C.ink}>?</Tx>
      <Tx x={200} y={425} s={16} c={C.soft}>{l('next: the resistor', 'следва: резисторът')}</Tx>
    </g>
  ),
};
