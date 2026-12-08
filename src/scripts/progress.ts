// Learner progress, stored in this browser only.
const KEY = 'sts-progress-v1';

export interface Progress {
  completed: Record<string, number>; // lesson slug -> timestamp
  quizzes: Record<string, { best: number; total: number }>;
  last?: string; // last visited lesson slug
}

export function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { completed: {}, quizzes: {}, ...JSON.parse(raw) };
  } catch {}
  return { completed: {}, quizzes: {} };
}

function save(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {}
  window.dispatchEvent(new CustomEvent('sts-progress', { detail: p }));
}

export function markComplete(slug: string) {
  const p = load();
  if (!p.completed[slug]) p.completed[slug] = Date.now();
  save(p);
}

export function unmarkComplete(slug: string) {
  const p = load();
  delete p.completed[slug];
  save(p);
}

export function recordQuiz(id: string, score: number, total: number) {
  const p = load();
  const prev = p.quizzes[id];
  if (!prev || score / total > prev.best / prev.total) p.quizzes[id] = { best: score, total };
  save(p);
}

export function setLast(slug: string) {
  const p = load();
  p.last = slug;
  save(p);
}

/** The lesson slug of the current page, if it is a lesson page. */
export function currentLessonSlug(): string | undefined {
  return document.querySelector<HTMLElement>('[data-lesson-slug]')?.dataset.lessonSlug;
}
