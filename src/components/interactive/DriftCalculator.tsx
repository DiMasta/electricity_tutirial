import { useState } from 'preact/hooks';
import { Frame, tr, num } from './Frame';
import type { Lang } from '../../i18n/ui';

const E = 1.602e-19;
const MATERIALS = {
  copper: { n: 8.5e28, en: 'Copper', bg: 'Мед' },
  aluminium: { n: 18.1e28, en: 'Aluminium', bg: 'Алуминий' },
};

const T = {
  title: { en: 'How fast do electrons really move?', bg: 'Колко бързо всъщност се движат електроните?' },
  current: { en: 'Current', bg: 'Ток' },
  diameter: { en: 'Wire diameter', bg: 'Диаметър на проводника' },
  material: { en: 'Material', bg: 'Материал' },
  drift: { en: 'Drift speed', bg: 'Дрейфова скорост' },
  oneMeter: { en: 'Time for one electron to travel 1 m of wire', bg: 'Време, за което един електрон изминава 1 m проводник' },
  signal: { en: 'Time for the signal to travel 1 m', bg: 'Време, за което сигналът изминава 1 m' },
  speeds: { en: 'Speeds compared (logarithmic scale: each step is ×10)', bg: 'Сравнение на скоростите (логаритмична скала: всяко деление е ×10)' },
  sDrift: { en: 'Electron drift (your wire)', bg: 'Дрейф на електроните (твоят проводник)' },
  sSnail: { en: 'Garden snail', bg: 'Градински охлюв' },
  sWalk: { en: 'Walking person', bg: 'Човек, който ходи' },
  sRandom: { en: 'Random thermal motion of electrons', bg: 'Хаотично топлинно движение на електроните' },
  sSignal: { en: 'Electrical signal in a cable', bg: 'Електрически сигнал в кабел' },
  sec: { en: 's', bg: 's' },
  min: { en: 'min', bg: 'мин' },
  hours: { en: 'hours', bg: 'часа' },
  caption: {
    en: 'Drift speed v = I / (n · A · e): current divided by (free electrons per m³ × cross-section area × charge of one electron). The signal speed is roughly two-thirds the speed of light in a typical cable.',
    bg: 'Дрейфова скорост v = I / (n · A · e): токът, разделен на (свободни електрони в m³ × площ на сечението × заряд на един електрон). Скоростта на сигнала в типичен кабел е около две трети от скоростта на светлината.',
  },
};

const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
/** 2e8 -> "2.0 × 10⁸" */
function sci(lang: Lang, x: number) {
  const [m, e] = x.toExponential(1).split('e');
  return `${num(lang, m)} × 10${String(+e).split('').map((c) => SUP[c]).join('')}`;
}

const CURRENTS = [0.001, 0.01, 0.02, 0.1, 0.5, 1, 2, 5, 10, 16];

function fmtTime(s: number, lang: Lang, t: (k: keyof typeof T) => string) {
  if (s < 120) return `${num(lang, s.toPrecision(3))} ${t('sec')}`;
  if (s < 7200) return `${num(lang, (s / 60).toPrecision(3))} ${t('min')}`;
  return `${num(lang, (s / 3600).toPrecision(3))} ${t('hours')}`;
}

export default function DriftCalculator({ lang }: { lang: Lang }) {
  const t = tr(T, lang);
  const [ci, setCi] = useState(5); // index into CURRENTS: 1 A
  const [d, setD] = useState(1.0); // mm
  const [mat, setMat] = useState<keyof typeof MATERIALS>('copper');

  const I = CURRENTS[ci];
  const area = Math.PI * Math.pow((d / 1000) / 2, 2);
  const v = I / (MATERIALS[mat].n * area * E); // m/s
  const speeds: [string, number, string][] = [
    [t('sDrift'), v, 'var(--spark)'],
    [t('sSnail'), 0.001, 'var(--text-soft)'],
    [t('sWalk'), 1.4, 'var(--text-soft)'],
    [t('sRandom'), 1.57e6, 'var(--negative)'],
    [t('sSignal'), 2e8, 'var(--positive)'],
  ];
  const minLog = -7;
  const maxLog = 9;
  const pct = (x: number) => Math.max(1, ((Math.log10(x) - minLog) / (maxLog - minLog)) * 100);

  return (
    <Frame title={t('title')} caption={t('caption')}>
      <div class="controls" style={{ marginTop: 0 }}>
        <div class="control">
          <label>
            {t('current')} <output>{num(lang, String(I))} A</output>
          </label>
          <input type="range" min={0} max={CURRENTS.length - 1} step={1} value={ci} onInput={(e) => setCi(+(e.target as HTMLInputElement).value)} />
        </div>
        <div class="control">
          <label>
            {t('diameter')} <output>{num(lang, d.toFixed(1))} mm</output>
          </label>
          <input type="range" min={0.2} max={3} step={0.1} value={d} onInput={(e) => setD(+(e.target as HTMLInputElement).value)} />
        </div>
        <div class="control" style={{ minWidth: 0, flex: '0 0 auto' }}>
          <label>{t('material')}</label>
          <div class="seg">
            {(Object.keys(MATERIALS) as (keyof typeof MATERIALS)[]).map((m) => (
              <button key={m} class={mat === m ? 'on' : ''} onClick={() => setMat(m)}>
                {MATERIALS[m][lang]}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div class="readouts">
        <div class="readout">
          {t('drift')}: <b>{num(lang, (v * 1000).toPrecision(3))} mm/s</b>
        </div>
        <div class="readout">
          {t('oneMeter')}: <b>{fmtTime(1 / v, lang, t)}</b>
        </div>
        <div class="readout">
          {t('signal')}: <b>≈ 5 ns</b>
        </div>
      </div>
      <p style={{ fontSize: '0.88rem', fontWeight: 600, margin: '1.2em 0 0.4em' }}>{t('speeds')}</p>
      <div class="speed-bars">
        {speeds.map(([label, s, color]) => (
          <div class="speed-row" key={label}>
            <span class="speed-label">{label}</span>
            <div class="speed-track">
              <div class="speed-bar" style={{ width: `${pct(s)}%`, background: color }} />
            </div>
            <span class="speed-val">{s < 1 ? `${num(lang, (s * 1000).toPrecision(2))} mm/s` : s < 1000 ? `${num(lang, String(s))} m/s` : `${sci(lang, s)} m/s`}</span>
          </div>
        ))}
      </div>
      <style>{`
        .speed-bars { display: flex; flex-direction: column; gap: 0.4em; }
        .speed-row { display: grid; grid-template-columns: minmax(120px, 34%) 1fr 8.5em; gap: 0.6em; align-items: center; font-size: 0.84rem; }
        .speed-track { height: 14px; background: var(--bg-soft); border-radius: 7px; overflow: hidden; }
        .speed-bar { height: 100%; border-radius: 7px; transition: width 0.3s; }
        .speed-val { font-family: var(--mono); font-size: 0.8rem; text-align: right; }
      `}</style>
    </Frame>
  );
}
