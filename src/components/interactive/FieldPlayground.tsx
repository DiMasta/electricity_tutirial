import { useEffect, useRef, useState } from 'preact/hooks';
import { Frame, tr } from './Frame';
import type { Lang } from '../../i18n/ui';

interface Charge {
  x: number; // 0..1 of width
  y: number; // 0..1 of height
  q: number; // +1 / -1 (or ±2)
}

const T = {
  title: { en: 'Electric field playground', bg: 'Площадка за електрично поле' },
  addPos: { en: '+ Add positive', bg: '+ Добави положителен' },
  addNeg: { en: '− Add negative', bg: '− Добави отрицателен' },
  clear: { en: 'Clear', bg: 'Изчисти' },
  lines: { en: 'Field lines', bg: 'Силови линии' },
  arrows: { en: 'Arrows', bg: 'Стрелки' },
  probe: { en: 'Test charge', bg: 'Пробен заряд' },
  presets: { en: 'Presets', bg: 'Готови примери' },
  dipole: { en: 'Opposites', bg: 'Противоположни' },
  same: { en: 'Two alike', bg: 'Два еднакви' },
  plates: { en: 'Two plates', bg: 'Две плочи' },
  force: { en: 'Force on test charge', bg: 'Сила върху пробния заряд' },
  caption: {
    en: 'Drag the charges and the small yellow test charge (a tiny positive charge). Lines point the way a positive charge would be pushed: away from + and towards −. Where lines crowd together, the field is strong. Double-click a charge to remove it.',
    bg: 'Влачи зарядите и малкия жълт пробен заряд (мъничък положителен заряд). Линиите сочат накъдето би бил избутан положителен заряд: от + към −. Там, където линиите са нагъсто, полето е силно. Щракни два пъти върху заряд, за да го премахнеш.',
  },
};

const PRESETS: Record<string, Charge[]> = {
  dipole: [
    { x: 0.35, y: 0.5, q: 1 },
    { x: 0.65, y: 0.5, q: -1 },
  ],
  same: [
    { x: 0.35, y: 0.5, q: 1 },
    { x: 0.65, y: 0.5, q: 1 },
  ],
  plates: [
    ...Array.from({ length: 7 }, (_, i) => ({ x: 0.3, y: 0.2 + i * 0.1, q: 1 })),
    ...Array.from({ length: 7 }, (_, i) => ({ x: 0.7, y: 0.2 + i * 0.1, q: -1 })),
  ],
};

export default function FieldPlayground({ lang }: { lang: Lang }) {
  const t = tr(T, lang);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [charges, setCharges] = useState<Charge[]>(PRESETS.dipole);
  const [probe, setProbe] = useState({ x: 0.5, y: 0.25 });
  const [mode, setMode] = useState<'lines' | 'arrows'>('lines');
  const [width, setWidth] = useState(640);
  const drag = useRef<{ kind: 'charge' | 'probe'; index: number } | null>(null);
  const height = Math.round(Math.min(440, Math.max(300, width * 0.6)));

  useEffect(() => {
    const ro = new ResizeObserver(() => setWidth(wrapRef.current!.clientWidth));
    ro.observe(wrapRef.current!);
    return () => ro.disconnect();
  }, []);

  // Field at pixel (px, py) from all charges; k chosen for nice visuals.
  function field(px: number, py: number) {
    let ex = 0;
    let ey = 0;
    for (const c of charges) {
      const dx = px - c.x * width;
      const dy = py - c.y * height;
      const r2 = dx * dx + dy * dy + 30;
      const r = Math.sqrt(r2);
      const s = (c.q * 4000) / (r2 * r);
      ex += s * dx;
      ey += s * dy;
    }
    return [ex, ey];
  }

  useEffect(() => {
    const cv = canvasRef.current!;
    const dpr = window.devicePixelRatio || 1;
    cv.width = width * dpr;
    cv.height = height * dpr;
    const ctx = cv.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const css = getComputedStyle(cv);
    const lineColor = css.getPropertyValue('--text-soft').trim() || '#666';
    const pos = css.getPropertyValue('--positive').trim() || '#d6453d';
    const neg = css.getPropertyValue('--negative').trim() || '#2f62e9';
    ctx.clearRect(0, 0, width, height);

    if (mode === 'arrows') {
      const step = 32;
      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          const [ex, ey] = field(x, y);
          const mag = Math.hypot(ex, ey);
          if (mag < 1e-6) continue;
          const len = Math.min(13, 4 + Math.log10(1 + mag * 200) * 5);
          const ux = ex / mag;
          const uy = ey / mag;
          const alpha = Math.min(1, 0.25 + Math.log10(1 + mag * 400) * 0.35);
          ctx.strokeStyle = lineColor;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x - ux * len, y - uy * len);
          ctx.lineTo(x + ux * len, y + uy * len);
          ctx.lineTo(x + ux * len - (ux * 5 - uy * 3.5), y + uy * len - (uy * 5 + ux * 3.5));
          ctx.moveTo(x + ux * len, y + uy * len);
          ctx.lineTo(x + ux * len - (ux * 5 + uy * 3.5), y + uy * len - (uy * 5 - ux * 3.5));
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    } else {
      // Trace field lines from positive charges (or backwards from negatives if there are none).
      const hasPos = charges.some((c) => c.q > 0);
      const sources = charges.filter((c) => (hasPos ? c.q > 0 : c.q < 0));
      const dir = hasPos ? 1 : -1;
      const perCharge = charges.length > 6 ? 6 : 14;
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = 0.85;
      for (const s of sources) {
        const n = perCharge * Math.abs(s.q);
        for (let k = 0; k < n; k++) {
          const a = (k / n) * Math.PI * 2;
          let x = s.x * width + Math.cos(a) * 14;
          let y = s.y * height + Math.sin(a) * 14;
          ctx.beginPath();
          ctx.moveTo(x, y);
          let arrowDrawn = false;
          for (let i = 0; i < 900; i++) {
            const [ex, ey] = field(x, y);
            const m = Math.hypot(ex, ey);
            if (m < 1e-9) break;
            x += (dir * ex * 3) / m;
            y += (dir * ey * 3) / m;
            ctx.lineTo(x, y);
            if (x < -20 || y < -20 || x > width + 20 || y > height + 20) break;
            if (charges.some((c) => c.q * dir < 0 && Math.hypot(x - c.x * width, y - c.y * height) < 10)) break;
            if (!arrowDrawn && i === 30) {
              arrowDrawn = true;
              const ux = (dir * ex) / m;
              const uy = (dir * ey) / m;
              ctx.moveTo(x - ux * 6 + uy * 4, y - uy * 6 - ux * 4);
              ctx.lineTo(x, y);
              ctx.lineTo(x - ux * 6 - uy * 4, y - uy * 6 + ux * 4);
              ctx.moveTo(x, y);
            }
          }
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }

    // Charges
    for (const c of charges) {
      const x = c.x * width;
      const y = c.y * height;
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 2);
      ctx.fillStyle = c.q > 0 ? pos : neg;
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 20px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.q > 0 ? '+' : '−', x, y + 1);
    }

    // Probe and its force arrow
    const px = probe.x * width;
    const py = probe.y * height;
    const [fx, fy] = field(px, py);
    const fm = Math.hypot(fx, fy);
    if (fm > 1e-9) {
      const len = Math.min(90, 12 + Math.log10(1 + fm * 300) * 30);
      const ux = fx / fm;
      const uy = fy / fm;
      ctx.strokeStyle = '#f2a900';
      ctx.fillStyle = '#f2a900';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + ux * len, py + uy * len);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px + ux * (len + 8), py + uy * (len + 8));
      ctx.lineTo(px + ux * len - uy * 6, py + uy * len + ux * 6);
      ctx.lineTo(px + ux * len + uy * 6, py + uy * len - ux * 6);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#f2a900';
    ctx.fill();
    ctx.strokeStyle = '#1d2230';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }, [charges, probe, mode, width, height]);

  function pointer(e: PointerEvent) {
    const rect = canvasRef.current!.getBoundingClientRect();
    return { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height };
  }

  function hit(p: { x: number; y: number }) {
    if (Math.hypot((p.x - probe.x) * width, (p.y - probe.y) * height) < 14) return { kind: 'probe' as const, index: -1 };
    const i = charges.findIndex((c) => Math.hypot((p.x - c.x) * width, (p.y - c.y) * height) < 18);
    return i >= 0 ? { kind: 'charge' as const, index: i } : null;
  }

  const clamp = (v: number) => Math.max(0.02, Math.min(0.98, v));

  const [fx, fy] = field(probe.x * width, probe.y * height);
  const forceRel = Math.hypot(fx, fy);

  return (
    <Frame title={t('title')} caption={t('caption')}>
      <div ref={wrapRef}>
        <canvas
          ref={canvasRef}
          style={{ width: '100%', height: `${height}px`, touchAction: 'none', background: 'var(--bg)', borderRadius: '10px', cursor: 'grab', display: 'block' }}
          onPointerDown={(e) => {
            const h = hit(pointer(e));
            if (h) {
              drag.current = h;
              (e.target as HTMLElement).setPointerCapture(e.pointerId);
            }
          }}
          onPointerMove={(e) => {
            if (!drag.current) return;
            const p = pointer(e);
            if (drag.current.kind === 'probe') setProbe({ x: clamp(p.x), y: clamp(p.y) });
            else {
              const i = drag.current.index;
              setCharges((cs) => cs.map((c, k) => (k === i ? { ...c, x: clamp(p.x), y: clamp(p.y) } : c)));
            }
          }}
          onPointerUp={() => (drag.current = null)}
          onDblClick={(e) => {
            const h = hit(pointer(e as unknown as PointerEvent));
            if (h?.kind === 'charge') setCharges((cs) => cs.filter((_, k) => k !== h.index));
          }}
        />
      </div>
      <div class="controls">
        <button class="btn btn-small" onClick={() => setCharges((cs) => [...cs, { x: 0.2 + Math.random() * 0.6, y: 0.2 + Math.random() * 0.6, q: 1 }])} disabled={charges.length >= 16}>
          {t('addPos')}
        </button>
        <button class="btn btn-small" onClick={() => setCharges((cs) => [...cs, { x: 0.2 + Math.random() * 0.6, y: 0.2 + Math.random() * 0.6, q: -1 }])} disabled={charges.length >= 16}>
          {t('addNeg')}
        </button>
        <button class="btn btn-small" onClick={() => setCharges([])}>
          {t('clear')}
        </button>
        <div class="seg" role="group">
          <button class={mode === 'lines' ? 'on' : ''} onClick={() => setMode('lines')}>
            {t('lines')}
          </button>
          <button class={mode === 'arrows' ? 'on' : ''} onClick={() => setMode('arrows')}>
            {t('arrows')}
          </button>
        </div>
      </div>
      <div class="controls">
        <span style={{ fontSize: '0.88rem', color: 'var(--text-soft)' }}>{t('presets')}:</span>
        {(['dipole', 'same', 'plates'] as const).map((k) => (
          <button key={k} class="btn btn-small" onClick={() => setCharges(PRESETS[k])}>
            {t(k)}
          </button>
        ))}
        <div class="readout" style={{ marginLeft: 'auto' }}>
          {t('force')}: <b>{'▮'.repeat(Math.max(0, Math.min(10, Math.round(Math.log10(1 + forceRel * 30) * 3.5))))}</b>
        </div>
      </div>
    </Frame>
  );
}
