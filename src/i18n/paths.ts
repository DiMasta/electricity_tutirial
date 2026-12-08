import type { Lang } from './ui';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Absolute URL path for a page in a given language, e.g. href('bg', 'lessons/module-1/01-atoms-and-charge'). */
export function href(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return `${BASE}/${lang}/${clean ? clean + '/' : ''}`;
}

/** Same page, other language. */
export function switchLang(pathname: string, to: Lang): string {
  const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  const parts = rest.split('/').filter(Boolean);
  parts[0] = to;
  return `${BASE}/${parts.join('/')}/`;
}

export function asset(path: string): string {
  return `${BASE}/${path.replace(/^\/+/, '')}`;
}

export function langFromPath(pathname: string): Lang {
  const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return rest.split('/').filter(Boolean)[0] === 'bg' ? 'bg' : 'en';
}
