// Quiz banks by module, and how a new quiz is put together.
import { shuffle, type Question, type Source } from './types';
import { prologueQuiz } from './prologue';
import { electronsQuiz } from './electrons';
import { wireQuiz } from './wire';
import { plugQuiz } from './plug';

export const quizBanks: Record<string, Source[]> = { prologue: prologueQuiz, electrons: electronsQuiz, wire: wireQuiz, plug: plugQuiz };
export const QUIZ_LENGTH = 10;

/** Saved in localStorage under quizKey(module). */
export interface QuizStats {
  seen: Record<string, { ok: boolean; at: number }>; // last answer to each question
  lastIds: string[]; // questions in the previous quiz
  last?: { score: number; total: number; at: number };
  best?: number;
}
export const quizKey = (module: string) => `sts-quiz-${module}`;
export const emptyStats = (): QuizStats => ({ seen: {}, lastIds: [], best: undefined });

const DAY = 86_400_000;
const MAX_OF_KIND: Record<Source['kind'], number> = { fixed: 10, truefalse: 2, picture: 2, generated: 3 };

/**
 * Picks a random quiz. Questions you got wrong last time come back most often, new ones often, and ones you
 * know rarely (more often again after a few days). Questions from the previous quiz are skipped unless you
 * missed them, and no two questions are about the same card.
 */
export function newQuiz(bank: Source[], stats: QuizStats, length = QUIZ_LENGTH): Question[] {
  const now = Date.now();
  const weight = (s: Source) => {
    if (s.kind === 'generated') return 3; // different every time anyway
    const seen = stats.seen[s.id];
    if (!seen) return 3;
    if (!seen.ok) return 8;
    if (stats.lastIds.includes(s.id)) return 0;
    return now - seen.at > 3 * DAY ? 2 : 0.7;
  };
  const ranked = bank
    .map((s) => ({ s, w: weight(s) }))
    .filter((x) => x.w > 0)
    .map((x) => ({ s: x.s, key: Math.random() ** (1 / x.w) }))
    .sort((a, b) => b.key - a.key);

  const out: Question[] = [];
  const cards = new Set<string>();
  const used = { fixed: 0, truefalse: 0, picture: 0, generated: 0 };
  for (const { s } of ranked) {
    if (out.length === length) break;
    if (used[s.kind] >= MAX_OF_KIND[s.kind] || cards.has(s.card)) continue;
    const q = s.make();
    if (cards.has(q.card)) continue;
    cards.add(q.card);
    used[s.kind]++;
    out.push(q);
  }
  return shuffle(out);
}
