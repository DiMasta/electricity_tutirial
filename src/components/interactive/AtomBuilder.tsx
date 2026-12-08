import { useState } from 'preact/hooks';
import { Frame, tr } from './Frame';
import type { Lang } from '../../i18n/ui';

const ELEMENTS: [string, string, string, number][] = [
  // symbol, English, Bulgarian, usual neutrons
  ['H', 'Hydrogen', 'Водород', 0],
  ['He', 'Helium', 'Хелий', 2],
  ['Li', 'Lithium', 'Литий', 4],
  ['Be', 'Beryllium', 'Берилий', 5],
  ['B', 'Boron', 'Бор', 6],
  ['C', 'Carbon', 'Въглерод', 6],
  ['N', 'Nitrogen', 'Азот', 7],
  ['O', 'Oxygen', 'Кислород', 8],
  ['F', 'Fluorine', 'Флуор', 10],
  ['Ne', 'Neon', 'Неон', 10],
  ['Na', 'Sodium', 'Натрий', 12],
  ['Mg', 'Magnesium', 'Магнезий', 12],
  ['Al', 'Aluminium', 'Алуминий', 14],
  ['Si', 'Silicon', 'Силиций', 14],
  ['P', 'Phosphorus', 'Фосфор', 16],
  ['S', 'Sulfur', 'Сяра', 16],
  ['Cl', 'Chlorine', 'Хлор', 18],
  ['Ar', 'Argon', 'Аргон', 22],
];

const T = {
  title: { en: 'Build an atom', bg: 'Построй атом' },
  protons: { en: 'Protons (+)', bg: 'Протони (+)' },
  neutrons: { en: 'Neutrons (0)', bg: 'Неутрони (0)' },
  electrons: { en: 'Electrons (−)', bg: 'Електрони (−)' },
  element: { en: 'Element', bg: 'Елемент' },
  charge: { en: 'Net charge', bg: 'Общ заряд' },
  neutral: { en: 'Neutral atom: charges cancel out', bg: 'Неутрален атом: зарядите се уравновесяват' },
  positive: { en: 'Positive ion: missing electrons', bg: 'Положителен йон: липсват електрони' },
  negative: { en: 'Negative ion: extra electrons', bg: 'Отрицателен йон: има излишни електрони' },
  shells: { en: 'Electrons per shell', bg: 'Електрони по слоеве' },
  outer: { en: 'Outer electrons', bg: 'Външни електрони' },
  rub: { en: 'Steal an electron', bg: 'Отнеми електрон' },
  give: { en: 'Give an electron', bg: 'Дай електрон' },
  reset: { en: 'Neutral', bg: 'Неутрален' },
  caption: {
    en: 'Not to scale! If the nucleus were the size of a marble, the electrons would be spread over a whole football stadium. The element is decided only by the number of protons; adding or removing electrons only changes the charge.',
    bg: 'Не е в мащаб! Ако ядрото беше голямо колкото топче, електроните щяха да са разпръснати из цял футболен стадион. Елементът се определя само от броя на протоните; добавянето или отнемането на електрони променя само заряда.',
  },
};

const SHELL_CAP = [2, 8, 8, 18];

function shells(n: number): number[] {
  const out: number[] = [];
  let left = n;
  for (const cap of SHELL_CAP) {
    if (left <= 0) break;
    out.push(Math.min(cap, left));
    left -= cap;
  }
  return out;
}

/** Pack nucleons in a small spiral. */
function nucleonPositions(count: number): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i < count; i++) {
    const r = 5.2 * Math.sqrt(i);
    const a = i * 2.39996; // golden angle
    pts.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  return pts;
}

export default function AtomBuilder({ lang }: { lang: Lang }) {
  const t = tr(T, lang);
  const [p, setP] = useState(6);
  const [n, setN] = useState(6);
  const [e, setE] = useState(6);

  const el = ELEMENTS[p - 1];
  const charge = p - e;
  const sh = shells(e);
  const nucleons = nucleonPositions(p + n);
  // Interleave protons and neutrons so the nucleus looks mixed.
  const kinds = nucleons.map((_, i) => {
    const ratio = p / (p + n);
    return Math.floor((i + 1) * ratio) > Math.floor(i * ratio) ? 'p' : 'n';
  });

  const counter = (label: string, value: number, set: (v: number) => void, min: number, max: number, color: string) => (
    <div class="atom-counter">
      <span style={{ color }}>{label}</span>
      <div>
        <button class="btn btn-small" onClick={() => set(Math.max(min, value - 1))} disabled={value <= min} aria-label={`${label} −`}>
          −
        </button>
        <b>{value}</b>
        <button class="btn btn-small" onClick={() => set(Math.min(max, value + 1))} disabled={value >= max} aria-label={`${label} +`}>
          +
        </button>
      </div>
    </div>
  );

  const size = 340;
  const c = size / 2;
  return (
    <Frame title={t('title')} caption={t('caption')}>
      <div class="atom-layout">
        <svg viewBox={`0 0 ${size} ${size}`} class="atom-svg" role="img" aria-label={`${el[lang === 'bg' ? 2 : 1]}, ${charge >= 0 ? '+' : ''}${charge}`}>
          {sh.map((count, si) => {
            const r = 62 + si * 36;
            return (
              <g key={si}>
                <circle cx={c} cy={c} r={r} fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4" />
                <g class="orbit" style={{ animationDuration: `${8 + si * 5}s`, transformOrigin: `${c}px ${c}px` }}>
                  {Array.from({ length: count }, (_, k) => {
                    const a = (k / count) * Math.PI * 2 + si * 0.4;
                    return (
                      <g key={k} transform={`translate(${c + r * Math.cos(a)} ${c + r * Math.sin(a)})`}>
                        <circle r="8" fill="var(--negative)" />
                        <text y="4" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">−</text>
                      </g>
                    );
                  })}
                </g>
              </g>
            );
          })}
          <g transform={`translate(${c} ${c})`}>
            {nucleons.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <circle r="6.5" fill={kinds[i] === 'p' ? 'var(--positive)' : '#9aa0aa'} stroke="rgba(0,0,0,0.25)" />
                {kinds[i] === 'p' && (
                  <text y="3.5" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">+</text>
                )}
              </g>
            ))}
          </g>
        </svg>

        <div class="atom-side">
          <div class="atom-element">
            <span class="sym">{el[0]}</span>
            <div>
              <b>{lang === 'bg' ? el[2] : el[1]}</b>
              <br />
              <small>
                Z = {p}, A = {p + n}
              </small>
            </div>
          </div>
          {counter(t('protons'), p, (v) => setP(v), 1, 18, 'var(--positive)')}
          {counter(t('neutrons'), n, setN, 0, 22, 'var(--text-soft)')}
          {counter(t('electrons'), e, setE, 0, 22, 'var(--negative)')}
          <div class="readouts">
            <div class="readout">
              {t('charge')}: <b>{charge > 0 ? `+${charge}` : charge}</b>
            </div>
            <div class="readout">
              {t('shells')}: <b>{sh.join(' · ') || '—'}</b>
            </div>
          </div>
          <p class={`atom-status ${charge === 0 ? 'neutral' : charge > 0 ? 'pos' : 'neg'}`}>
            {charge === 0 ? t('neutral') : charge > 0 ? t('positive') : t('negative')}
          </p>
          <div class="controls" style={{ marginTop: 0 }}>
            <button class="btn btn-small" onClick={() => setE(Math.max(0, e - 1))} disabled={e === 0}>
              {t('rub')}
            </button>
            <button class="btn btn-small" onClick={() => setE(Math.min(22, e + 1))}>
              {t('give')}
            </button>
            <button
              class="btn btn-small"
              onClick={() => {
                setE(p);
                setN(ELEMENTS[p - 1][3]);
              }}
            >
              {t('reset')}
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .atom-layout { display: flex; gap: 1.2em; flex-wrap: wrap; align-items: center; }
        .atom-svg { flex: 1 1 260px; max-width: 360px; }
        .atom-side { flex: 1 1 240px; display: flex; flex-direction: column; gap: 0.5em; }
        .orbit { animation: spin linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .orbit { animation: none; } }
        .atom-element { display: flex; gap: 0.8em; align-items: center; }
        .atom-element .sym { font-size: 2rem; font-weight: 800; width: 2.4em; height: 2.4em; display: grid; place-items: center; border: 2px solid var(--text); border-radius: 8px; }
        .atom-counter { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 0.92rem; }
        .atom-counter > div { display: flex; align-items: center; gap: 0.6em; }
        .atom-counter b { font-family: var(--mono); min-width: 1.6em; text-align: center; }
        .atom-status { margin: 0.2em 0; font-weight: 600; font-size: 0.92rem; }
        .atom-status.neutral { color: var(--ok); }
        .atom-status.pos { color: var(--positive); }
        .atom-status.neg { color: var(--negative); }
      `}</style>
    </Frame>
  );
}
