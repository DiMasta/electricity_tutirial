import { useEffect, useRef, useState } from 'preact/hooks';
import { Frame, tr, si, num } from './Frame';
import type { Lang } from '../../i18n/ui';

const T = {
  title: { en: 'A simple circuit', bg: 'Проста електрическа верига' },
  voltage: { en: 'Battery voltage', bg: 'Напрежение на батерията' },
  resistance: { en: 'Resistance', bg: 'Съпротивление' },
  current: { en: 'Current', bg: 'Ток' },
  power: { en: 'Heat in resistor', bg: 'Топлина в резистора' },
  electrons: { en: 'Show electrons', bg: 'Покажи електроните' },
  conventional: { en: 'Show conventional current', bg: 'Покажи условната посока' },
  switchOpen: { en: 'Switch is open: no closed loop, no current. Click the switch.', bg: 'Ключът е отворен: няма затворен кръг, няма ток. Щракни върху ключа.' },
  switchHint: { en: 'Click the switch', bg: 'Щракни ключа' },
  caption: {
    en: 'The dots move at a speed proportional to the current (hugely sped up: real electrons crawl). Notice that the current is the same everywhere in the loop: charges are not used up, only their energy is. Doubling the voltage doubles the current; doubling the resistance halves it.',
    bg: 'Точките се движат със скорост, пропорционална на тока (силно ускорено: истинските електрони пълзят). Забележи, че токът е еднакъв навсякъде в кръга: зарядите не се изразходват, изразходва се само тяхната енергия. Двойно по-голямо напрежение дава двойно по-голям ток; двойно по-голямо съпротивление го намалява наполовина.',
  },
};

// Loop geometry (clockwise starting at the battery's + terminal going up the left side).
const L = 80, R = 520, TOP = 60, BOT = 260;
const SEGS = [
  { x0: L, y0: 145, x1: L, y1: TOP },
  { x0: L, y0: TOP, x1: R, y1: TOP },
  { x0: R, y0: TOP, x1: R, y1: BOT },
  { x0: R, y0: BOT, x1: L, y1: BOT },
  { x0: L, y0: BOT, x1: L, y1: 175 },
];
const LENS = SEGS.map((s) => Math.hypot(s.x1 - s.x0, s.y1 - s.y0));
const TOTAL = LENS.reduce((a, b) => a + b, 0);

function pointAt(d: number): [number, number] {
  let s = ((d % TOTAL) + TOTAL) % TOTAL;
  for (let i = 0; i < SEGS.length; i++) {
    if (s <= LENS[i]) {
      const g = SEGS[i];
      const f = s / LENS[i];
      return [g.x0 + (g.x1 - g.x0) * f, g.y0 + (g.y1 - g.y0) * f];
    }
    s -= LENS[i];
  }
  return [SEGS[0].x0, SEGS[0].y0];
}

const N_DOTS = 26;
const R_MIN = 10;
const R_MAX = 1000;

export default function OhmCircuit({ lang }: { lang: Lang }) {
  const t = tr(T, lang);
  const [v, setV] = useState(6);
  const [rPos, setRPos] = useState(0.5); // log slider 0..1
  const [closed, setClosed] = useState(true);
  const [showElectrons, setShowElectrons] = useState(true);
  const dots = useRef<(SVGGElement | null)[]>([]);
  const r = Math.round(R_MIN * Math.pow(R_MAX / R_MIN, rPos));
  const i = closed ? v / r : 0;
  const p = v * i;
  const live = useRef({ i, showElectrons });
  live.current = { i, showElectrons };

  useEffect(() => {
    let offset = 0;
    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const speed = Math.min(700, live.current.i * 600); // px/s
      // Electrons go the opposite way to conventional current.
      offset += (live.current.showElectrons ? -1 : 1) * speed * dt;
      dots.current.forEach((el, k) => {
        if (!el) return;
        const [x, y] = pointAt(offset + (k * TOTAL) / N_DOTS);
        el.setAttribute('transform', `translate(${x} ${y})`);
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Resistor glow: from dark to orange-red with power.
  const glow = Math.min(1, p / 4);
  const resistorColor = `rgb(${Math.round(120 + 135 * glow)}, ${Math.round(120 - 40 * glow)}, ${Math.round(120 - 100 * glow)})`;
  const zig = Array.from({ length: 9 }, (_, k) => `${240 + k * 15},${TOP + (k === 0 || k === 8 ? 0 : k % 2 ? -14 : 14)}`).join(' ');

  return (
    <Frame title={t('title')} caption={t('caption')}>
      <svg viewBox="0 0 600 320" role="img" aria-label={`${v} V, ${r} Ω, ${si(i)}A`} style={{ display: 'block', margin: '0 auto', maxWidth: '620px' }}>
        {/* wires */}
        <path
          d={`M${L} 145 V${TOP} H240 M360 ${TOP} H${R} V120 M${R} 200 V${BOT} H${L} V175`}
          fill="none"
          stroke="var(--text)"
          stroke-width="4"
          stroke-linecap="round"
        />
        {/* resistor */}
        {glow > 0.05 && <polyline points={zig} fill="none" stroke="#ff8a00" stroke-width="14" opacity={glow * 0.35} stroke-linejoin="round" />}
        <polyline points={zig} fill="none" stroke={resistorColor} stroke-width="5" stroke-linejoin="round" />
        <text x="300" y={TOP - 26} text-anchor="middle" font-size="16" fill="var(--text)" font-weight="700">
          R = {si(r)}Ω
        </text>
        {/* battery */}
        <line x1={L - 26} y1="145" x2={L + 26} y2="145" stroke="var(--positive)" stroke-width="5" />
        <line x1={L - 14} y1="175" x2={L + 14} y2="175" stroke="var(--negative)" stroke-width="9" />
        <text x={L - 44} y="150" font-size="22" font-weight="800" fill="var(--positive)">+</text>
        <text x={L - 44} y="184" font-size="22" font-weight="800" fill="var(--negative)">−</text>
        <text x={L + 34} y="166" font-size="16" fill="var(--text)" font-weight="700">
          {num(lang, String(v))} V
        </text>
        {/* switch */}
        <g style={{ cursor: 'pointer' }} onClick={() => setClosed(!closed)} role="button" aria-pressed={closed} aria-label="switch">
          <rect x={R - 40} y="110" width="80" height="100" fill="transparent" />
          <circle cx={R} cy="120" r="5" fill="var(--text)" />
          <circle cx={R} cy="200" r="5" fill="var(--text)" />
          <line x1={R} y1="200" x2={closed ? R : R + 42} y2={closed ? 120 : 132} stroke="var(--text)" stroke-width="4" stroke-linecap="round" style={{ transition: 'all 0.2s' }} />
          {!closed && (
            <text x={R + 18} y="230" font-size="12" fill="var(--accent)">
              {t('switchHint')}
            </text>
          )}
        </g>
        {/* current arrow label */}
        <text x="300" y={BOT + 34} text-anchor="middle" font-size="16" fill="var(--text)" font-weight="700">
          I = {num(lang, si(i))}A
        </text>
        {/* moving charges */}
        {Array.from({ length: N_DOTS }, (_, k) => (
          <g key={k} ref={(el) => { dots.current[k] = el; }}>
            {showElectrons ? (
              <>
                <circle r="7" fill="var(--negative)" />
                <text y="4" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">−</text>
              </>
            ) : (
              <>
                <circle r="7" fill="#f2a900" />
                <text y="4" text-anchor="middle" font-size="12" font-weight="800" fill="#1d2230">+</text>
              </>
            )}
          </g>
        ))}
      </svg>
      {!closed && <p class="notice" style={{ margin: '0.5em 0' }}>{t('switchOpen')}</p>}
      <div class="controls">
        <div class="control">
          <label>
            {t('voltage')} <output>{num(lang, String(v))} V</output>
          </label>
          <input type="range" min={0} max={12} step={0.5} value={v} onInput={(e) => setV(+(e.target as HTMLInputElement).value)} />
        </div>
        <div class="control">
          <label>
            {t('resistance')} <output>{si(r)}Ω</output>
          </label>
          <input type="range" min={0} max={1} step={0.01} value={rPos} onInput={(e) => setRPos(+(e.target as HTMLInputElement).value)} />
        </div>
      </div>
      <div class="controls">
        <div class="seg" role="group">
          <button class={showElectrons ? 'on' : ''} onClick={() => setShowElectrons(true)}>
            {t('electrons')}
          </button>
          <button class={!showElectrons ? 'on' : ''} onClick={() => setShowElectrons(false)}>
            {t('conventional')}
          </button>
        </div>
      </div>
      <div class="readouts">
        <div class="readout">
          I = V / R = {num(lang, String(v))} V / {si(r)}Ω = <b>{num(lang, si(i))}A</b>
        </div>
        <div class="readout">
          {t('power')}: P = V × I = <b>{num(lang, si(p))}W</b>
        </div>
      </div>
    </Frame>
  );
}
