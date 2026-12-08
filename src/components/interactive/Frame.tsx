import type { ComponentChildren } from 'preact';

export function Frame({ title, caption, children }: { title: string; caption?: ComponentChildren; children: ComponentChildren }) {
  return (
    <figure class="widget" style={{ margin: '2em 0' }}>
      <div class="widget-head">
        <span class="badge">Interactive</span> {title}
      </div>
      <div class="widget-body">{children}</div>
      {caption && <figcaption class="widget-caption">{caption}</figcaption>}
    </figure>
  );
}

/** Pick a string by language from a small inline dictionary. */
export function tr<T extends Record<string, { en: string; bg: string }>>(dict: T, lang: 'en' | 'bg') {
  return (key: keyof T) => dict[key][lang];
}

/** Format a number with an SI prefix, e.g. 0.0021 -> "2.1 m". */
export function si(value: number, digits = 3): string {
  if (value === 0) return '0 ';
  const prefixes: [number, string][] = [
    [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'],
  ];
  const abs = Math.abs(value);
  for (const [f, p] of prefixes) {
    if (abs >= f * 0.9995) return `${Number((value / f).toPrecision(digits))} ${p}`;
  }
  return `${value.toExponential(2)} `;
}

/** Locale-aware decimal comma for Bulgarian. */
export function num(lang: 'en' | 'bg', s: string): string {
  return lang === 'bg' ? s.replace(/(\d)\.(\d)/g, '$1,$2') : s;
}
