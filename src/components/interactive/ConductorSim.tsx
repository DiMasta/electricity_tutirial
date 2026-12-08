import { useEffect, useRef, useState } from 'preact/hooks';
import { Frame, tr } from './Frame';
import type { Lang } from '../../i18n/ui';

type Material = 'copper' | 'glass' | 'silicon';

const T = {
  title: { en: 'Inside a material', bg: 'Вътре в материала' },
  copper: { en: 'Copper (conductor)', bg: 'Мед (проводник)' },
  glass: { en: 'Glass (insulator)', bg: 'Стъкло (изолатор)' },
  silicon: { en: 'Silicon (semiconductor)', bg: 'Силиций (полупроводник)' },
  voltage: { en: 'Connect a battery', bg: 'Свържи батерия' },
  temp: { en: 'Temperature', bg: 'Температура' },
  flow: { en: 'Net charges crossing per second', bg: 'Нетно преминали заряди за секунда' },
  free: { en: 'Free charge carriers', bg: 'Свободни носители на заряд' },
  caption: {
    en: 'Grey circles are atom cores (positive ions). Blue dots are electrons, hollow circles in silicon are “holes”: places where an electron is missing. Electrons always jiggle with heat; a battery adds a slow push to the left (towards +). Count how many charges reach the edge.',
    bg: 'Сивите кръгове са атомни остатъци (положителни йони). Сините точки са електрони, а празните кръгчета в силиция са „дупки“: места, където липсва електрон. Електроните постоянно трептят заради топлината; батерията добавя бавно бутане наляво (към +). Преброй колко заряда стигат до края.',
  },
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  home?: [number, number]; // bound electrons orbit their atom
  hole?: boolean;
}

export default function ConductorSim({ lang }: { lang: Lang }) {
  const t = tr(T, lang);
  const [material, setMaterial] = useState<Material>('copper');
  const [on, setOn] = useState(false);
  const [temp, setTemp] = useState(300);
  const [rate, setRate] = useState(0);
  const [freeCount, setFreeCount] = useState(0);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ material, on, temp });
  state.current = { material, on, temp };

  useEffect(() => {
    const cv = cvRef.current!;
    const W = 640;
    const H = 260;
    const dpr = window.devicePixelRatio || 1;
    cv.width = W * dpr;
    cv.height = H * dpr;
    const ctx = cv.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const css = getComputedStyle(cv);
    const neg = css.getPropertyValue('--negative').trim() || '#2f62e9';
    const ionColor = css.getPropertyValue('--text-soft').trim() || '#999';

    const cols = 12;
    const rows = 5;
    const gx = W / cols;
    const gy = H / rows;
    const atoms: [number, number][] = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) atoms.push([gx * (c + 0.5), gy * (r + 0.5)]);

    let particles: Particle[] = [];
    let lastKey = '';
    let crossings: [number, number][] = []; // [time, +1/-1]: net flow of charge

    function rebuild() {
      const { material: m, temp: tK } = state.current;
      particles = [];
      if (m === 'copper') {
        // About one free electron per copper atom.
        for (let i = 0; i < atoms.length; i++) {
          const a = Math.random() * Math.PI * 2;
          particles.push({ x: Math.random() * W, y: Math.random() * H, vx: Math.cos(a) * 2, vy: Math.sin(a) * 2 });
        }
      } else {
        // Electrons bound to atoms.
        for (const [x, y] of atoms) particles.push({ x, y, vx: 0, vy: 0, home: [x, y] });
        if (m === 'silicon') {
          // Heat frees a few electrons, each leaving a hole behind.
          const freed = Math.round(Math.max(0, (tK - 200) / 40));
          for (let i = 0; i < freed; i++) {
            const idx = Math.floor(Math.random() * particles.length);
            const p = particles[idx];
            if (!p.home) continue;
            particles.push({ x: p.home[0], y: p.home[1], vx: 0, vy: 0, hole: true });
            delete p.home;
            const a = Math.random() * Math.PI * 2;
            p.vx = Math.cos(a) * 2;
            p.vy = Math.sin(a) * 2;
          }
        }
      }
      setFreeCount(particles.filter((p) => !p.home).length);
    }

    let raf = 0;
    let tick = 0;
    const loop = () => {
      const { material: m, on: v, temp: tK } = state.current;
      const key = `${m}-${m === 'silicon' ? Math.round(tK / 40) : ''}`;
      if (key !== lastKey) {
        lastKey = key;
        rebuild();
      }
      tick++;
      const thermal = 0.6 + tK / 300;
      const now = performance.now();

      for (const p of particles) {
        if (p.home) {
          // Bound electron: jiggles around its atom.
          const a = tick * 0.15 + p.home[0] * 0.1 + p.home[1];
          p.x = p.home[0] + Math.cos(a) * 9 * Math.sqrt(thermal) + (v ? -2.5 : 0);
          p.y = p.home[1] + Math.sin(a * 1.3) * 9 * Math.sqrt(thermal);
          continue;
        }
        if (p.hole) {
          // Holes hop from atom to atom, drifting right (with the field) when the battery is connected.
          if (tick % 14 === 0) {
            const dx = (v ? (Math.random() < 0.75 ? 1 : -1) : Math.random() < 0.5 ? 1 : -1) * gx;
            const dy = Math.random() < 0.3 ? (Math.random() < 0.5 ? gy : -gy) : 0;
            p.x += dx;
            p.y = Math.min(H - gy / 2, Math.max(gy / 2, p.y + dy));
            if (p.x > W) {
              p.x -= W;
              crossings.push([now, 1]);
            } else if (p.x < 0) {
              p.x += W;
              crossings.push([now, -1]);
            }
          }
          continue;
        }
        // Free electron: random thermal motion, collisions, plus drift to the left when voltage is applied.
        if (Math.random() < 0.04) {
          const a = Math.random() * Math.PI * 2;
          p.vx = Math.cos(a) * 2 * thermal;
          p.vy = Math.sin(a) * 2 * thermal;
        }
        if (v) p.vx -= 0.06;
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) {
          p.y = -p.y;
          p.vy = Math.abs(p.vy);
        }
        if (p.y > H) {
          p.y = 2 * H - p.y;
          p.vy = -Math.abs(p.vy);
        }
        if (p.x < 0) {
          p.x += W;
          crossings.push([now, 1]);
        } else if (p.x > W) {
          p.x -= W;
          crossings.push([now, -1]);
        }
      }
      crossings = crossings.filter((c) => now - c[0] < 3000);
      if (tick % 15 === 0) setRate(Math.max(0, Math.round(crossings.reduce((sum, c) => sum + c[1], 0) / 3)));

      // Draw
      ctx.clearRect(0, 0, W, H);
      // Battery terminals
      ctx.fillStyle = 'rgba(214,69,61,0.12)';
      ctx.fillRect(0, 0, 18, H);
      ctx.fillStyle = 'rgba(47,98,233,0.12)';
      ctx.fillRect(W - 18, 0, 18, H);
      if (v) {
        ctx.font = 'bold 18px system-ui';
        ctx.fillStyle = '#d6453d';
        ctx.fillText('+', 4, H / 2 + 6);
        ctx.fillStyle = neg;
        ctx.fillText('−', W - 15, H / 2 + 6);
      }
      for (const [x, y] of atoms) {
        ctx.beginPath();
        ctx.arc(x, y, 11, 0, Math.PI * 2);
        ctx.fillStyle = ionColor;
        ctx.globalAlpha = 0.35;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = ionColor;
        ctx.font = 'bold 12px system-ui';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', x, y + 1);
      }
      for (const p of particles) {
        ctx.beginPath();
        if (p.hole) {
          ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
          ctx.strokeStyle = '#d6453d';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = neg;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(loop);
    };

    // Only animate while visible.
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(cv);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Frame title={t('title')} caption={t('caption')}>
      <canvas ref={cvRef} style={{ width: '100%', aspectRatio: '640 / 260', background: 'var(--bg)', borderRadius: '10px', display: 'block' }} />
      <div class="controls">
        <div class="seg" role="group">
          {(['copper', 'glass', 'silicon'] as Material[]).map((m) => (
            <button key={m} class={material === m ? 'on' : ''} onClick={() => setMaterial(m)}>
              {t(m)}
            </button>
          ))}
        </div>
        <label style={{ display: 'flex', gap: '0.4em', alignItems: 'center', fontSize: '0.92rem' }}>
          <input type="checkbox" checked={on} onChange={(e) => setOn((e.target as HTMLInputElement).checked)} /> 🔋 {t('voltage')}
        </label>
      </div>
      {material === 'silicon' && (
        <div class="controls">
          <div class="control">
            <label>
              {t('temp')} <output>{temp} K ({temp - 273} °C)</output>
            </label>
            <input type="range" min={200} max={600} step={10} value={temp} onInput={(e) => setTemp(+(e.target as HTMLInputElement).value)} />
          </div>
        </div>
      )}
      <div class="readouts">
        <div class="readout">
          {t('free')}: <b>{freeCount}</b>
        </div>
        <div class="readout">
          {t('flow')}: <b>{rate}</b>
        </div>
      </div>
    </Frame>
  );
}
