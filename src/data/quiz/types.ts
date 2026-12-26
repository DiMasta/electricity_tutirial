// Quiz building blocks. A quiz is a random selection of "sources"; each source makes a fresh question every
// time it is asked: wrong answers are drawn from a larger pool, and some questions invent new numbers.
import type { Localized } from '../../i18n/ui';

/** Text in both languages: [English, Bulgarian]. */
export type L = readonly [en: string, bg: string];

export interface Question {
  id: string;
  card: string; // id of the card that explains the answer
  q: Localized;
  options: { text: Localized; ok: boolean }[];
  why: Localized;
  picture?: boolean; // show the card's photo or (unlabelled) diagram
}

export type Kind = 'fixed' | 'truefalse' | 'picture' | 'generated';

export interface Source {
  id: string;
  card: string;
  kind: Kind;
  make: () => Question;
}

export const loc = ([en, bg]: L): Localized => ({ en, bg });
export const rand = (n: number) => Math.floor(Math.random() * n);
export const pick = <T>(a: readonly T[]): T => a[rand(a.length)];
export const int = (lo: number, hi: number) => lo + rand(hi - lo + 1);
export function shuffle<T>(a: readonly T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
/** A signed number with a real minus sign: +3, −2, 0. */
export const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
export const same = (s: string): L => [s, s];

/** The right answer plus up to three wrong ones, in random order. */
export function options(right: L, wrong: readonly L[]): Question['options'] {
  return shuffle([
    { text: loc(right), ok: true },
    ...shuffle(wrong)
      .slice(0, 3)
      .map((w) => ({ text: loc(w), ok: false })),
  ]);
}

/** Multiple choice with a pool of wrong answers. */
export const mc = (id: string, card: string, q: L, right: L, wrong: L[], why: L): Source => ({
  id,
  card,
  kind: 'fixed',
  make: () => ({ id, card, q: loc(q), options: options(right, wrong), why: loc(why) }),
});

/** True or false: shows either the true or the false version of a statement. */
export const tf = (id: string, card: string, yes: L, no: L, why: L): Source => ({
  id,
  card,
  kind: 'truefalse',
  make: () => {
    const truth = Math.random() < 0.5;
    return {
      id,
      card,
      q: loc(truth ? yes : no),
      options: [
        { text: loc(['True', 'Вярно']), ok: truth },
        { text: loc(['False', 'Невярно']), ok: !truth },
      ],
      why: loc(why),
    };
  },
});

/** "What does this picture show?" for a set of cards; the other labels are the wrong answers. */
export const pictures = (labels: Record<string, L>): Source[] =>
  Object.keys(labels).map((card) => ({
    id: `pic-${card}`,
    card,
    kind: 'picture',
    make: () => ({
      id: `pic-${card}`,
      card,
      picture: true,
      q: loc(['What does this picture show?', 'Какво показва тази картина?']),
      options: options(
        labels[card],
        Object.keys(labels)
          .filter((k) => k !== card)
          .map((k) => labels[k]),
      ),
      why: loc(labels[card]),
    }),
  }));

/** "Who did this?" for a set of people; the other people are the wrong answers. */
export const people = (list: { card: string; name: L; q: L; why: L }[]): Source[] =>
  list.map((p) => ({
    id: `who-${p.card}`,
    card: p.card,
    kind: 'fixed',
    make: () => ({
      id: `who-${p.card}`,
      card: p.card,
      q: loc(p.q),
      options: options(
        p.name,
        list.filter((o) => o !== p).map((o) => o.name),
      ),
      why: loc(p.why),
    }),
  }));

/** "Which came first / last?" with four random events at least `gap` years apart. */
export const timeline = (events: { card: string; year: number; label: L }[], gap: number): Source => ({
  id: 'gen-timeline',
  card: '',
  kind: 'generated',
  make: () => {
    const chosen: typeof events = [];
    for (const e of shuffle(events)) {
      if (chosen.length < 4 && chosen.every((c) => Math.abs(c.year - e.year) >= gap)) chosen.push(e);
    }
    chosen.sort((a, b) => a.year - b.year);
    const first = Math.random() < 0.5;
    const right = first ? chosen[0] : chosen[chosen.length - 1];
    const when = (y: number, l: 0 | 1) => (y < 0 ? (l ? `${-y} г. пр.н.е.` : `${-y} BCE`) : l ? `${y} г.` : `${y}`);
    const list = (l: 0 | 1) => chosen.map((e) => `${e.label[l]} (${when(e.year, l)})`).join(' → ');
    return {
      id: 'gen-timeline',
      card: right.card,
      q: loc(first ? ['Which of these came first?', 'Кое от тези се е случило първо?'] : ['Which of these came last?', 'Кое от тези се е случило последно?']),
      options: options(
        right.label,
        chosen.filter((e) => e !== right).map((e) => e.label),
      ),
      why: loc([list(0), list(1)]),
    };
  },
});

/** Coulomb's law with a random change of distance. */
export const distance = (card: string): Source => ({
  id: 'gen-distance',
  card,
  kind: 'generated',
  make: () => {
    const n = pick([2, 3, 4]);
    const closer = Math.random() < 0.5;
    const stronger = (k: number): L => [`${k} times stronger`, `${k} пъти по-силна`];
    const weaker = (k: number): L => [`${k} times weaker`, `${k} пъти по-слаба`];
    const unchanged: L = ['The same as before', 'Същата като преди'];
    const right = closer ? stronger(n * n) : weaker(n * n);
    const other = n === 2 ? 8 : n * 2;
    const wrong = closer ? [stronger(n), stronger(other), weaker(n * n), unchanged] : [weaker(n), weaker(other), stronger(n * n), unchanged];
    return {
      id: 'gen-distance',
      card,
      q: loc(
        closer
          ? [`Two charges move ${n} times closer together. The force between them becomes…`, `Два заряда се доближават ${n} пъти. Силата между тях става…`]
          : [`Two charges move ${n} times farther apart. The force between them becomes…`, `Два заряда се раздалечават ${n} пъти. Силата между тях става…`],
      ),
      options: options(right, wrong),
      why: loc([
        `The force changes with the square of the distance: ${n} × ${n} = ${n * n}.`,
        `Силата се променя с квадрата на разстоянието: ${n} × ${n} = ${n * n}.`,
      ]),
    };
  },
});
