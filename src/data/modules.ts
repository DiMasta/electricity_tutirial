// Modules shown on the picker page. Each module is a feed of cards.
import type { Lang, Localized } from '../i18n/ui';
import { prologueCards, type Card } from './prologue';
import { prologueBg } from './prologue.bg';
import images from './prologue-images.json';
import type { FeedCard, FeedImage } from '../components/Feed';

export interface Module {
  id: string;
  kicker: Localized;
  title: Localized;
  blurb: Localized;
  cover: string; // card id whose image is the cover
  cards: Card[];
  bg: Record<string, Partial<Card>>;
}

export const modules: Module[] = [
  {
    id: 'prologue',
    kicker: { en: 'Prologue', bg: 'Пролог' },
    title: { en: 'How we discovered electricity', bg: 'Как открихме електричеството' },
    blurb: {
      en: 'Lightning gods, shocking fish and magic amber: 2,500 years of clues.',
      bg: 'Богове на мълнията, риби, които удрят, и вълшебен кехлибар: 2500 години следи.',
    },
    cover: 'franklin',
    cards: prologueCards,
    bg: prologueBg,
  },
];

const imageMap = images as Record<string, FeedImage>;
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function imageFor(id: string): FeedImage | undefined {
  const img = imageMap[id];
  return img ? { ...img, src: `${BASE}/${img.src}` } : undefined;
}

export function cardsFor(m: Module, lang: Lang): FeedCard[] {
  return m.cards.map((c) => {
    const tr = lang === 'bg' ? m.bg[c.id] ?? {} : {};
    return {
      id: c.id,
      emoji: c.emoji,
      year: tr.year ?? c.year,
      front: tr.front ?? c.front,
      back: tr.back ?? c.back,
      img: imageFor(c.id),
    };
  });
}
