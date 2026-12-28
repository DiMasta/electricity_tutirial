// Modules shown on the picker page. Each module is a feed of cards.
import type { Localized } from '../i18n/ui';
import { prologueCards, type Card } from './prologue';
import { prologueBg } from './prologue.bg';
import { electronCards } from './electrons';
import { electronsBg } from './electrons.bg';
import { wireCards } from './wire';
import { wireBg } from './wire.bg';
import { plugCards } from './plug';
import { plugBg } from './plug.bg';
import images from './prologue-images.json';
import type { FeedCard, FeedImage } from '../components/Feed';

export interface Module {
  id: string;
  kicker: Localized;
  title: Localized;
  blurb: Localized;
  cover: string; // card id whose image (or diagram) is the cover
  cards: Card[];
  bg: Record<string, Partial<Card>>;
  drawn?: boolean; // cards use hand-built diagrams instead of photos
  done: Localized; // text on the final card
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
    done: {
      en: 'You now know how humanity discovered electricity.',
      bg: 'Вече знаеш как човечеството открило електричеството.',
    },
  },
  {
    id: 'electrons',
    kicker: { en: 'Module 2', bg: 'Модул 2' },
    title: { en: 'Electrons on the move', bg: 'Електрони в движение' },
    blurb: {
      en: 'What electrons are, how we found them, and why they jump from one thing to another.',
      bg: 'Какво са електроните, как ги открихме и защо прескачат от едно нещо на друго.',
    },
    cover: 'atom',
    cards: electronCards,
    bg: electronsBg,
    drawn: true,
    done: {
      en: 'You now know what electrons are and why they move between objects.',
      bg: 'Вече знаеш какво са електроните и защо се местят между предметите.',
    },
  },
  {
    id: 'wire',
    kicker: { en: 'Module 3', bg: 'Модул 3' },
    title: { en: 'The copper wire', bg: 'Медната жица' },
    blurb: {
      en: 'From rock to wire: why copper, how it is made, and how a lemon makes electrons run through it.',
      bg: 'От скалата до жицата: защо мед, как се прави и как един лимон кара електроните да потекат по нея.',
    },
    cover: 'lemon',
    cards: wireCards,
    bg: wireBg,
    drawn: true,
    done: {
      en: 'You now know where a wire comes from, how it carries electrons, and what keeps them moving.',
      bg: 'Вече знаеш откъде идва жицата, как пренася електрони и какво ги поддържа в движение.',
    },
  },
  {
    id: 'plug',
    kicker: { en: 'Module 4', bg: 'Модул 4' },
    title: { en: 'From power plant to plug', bg: 'От централата до контакта' },
    blurb: {
      en: 'How rocking electrons run your home: batteries, spinning magnets, pylons, sockets and appliances.',
      bg: 'Как люлеещите се електрони задвижват дома ти: батерии, въртящи се магнити, стълбове, контакти и уреди.',
    },
    cover: 'turbine',
    cards: plugCards,
    bg: plugBg,
    drawn: true,
    done: {
      en: 'You now know what really travels from the power plant to your lamp.',
      bg: 'Вече знаеш какво всъщност пътува от централата до лампата ти.',
    },
  },
];

const imageMap = images as Record<string, FeedImage>;
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function imageFor(id: string): FeedImage | undefined {
  const img = imageMap[id];
  return img ? { ...img, src: `${BASE}/${img.src}` } : undefined;
}

/** Cards with text in both languages, so the language can be switched without leaving the card. */
export function cardsFor(m: Module): FeedCard[] {
  return m.cards.map((c) => ({
    id: c.id,
    emoji: c.emoji,
    text: {
      en: { year: c.year, front: c.front, back: c.back },
      bg: { year: c.year, front: c.front, back: c.back, ...m.bg[c.id] },
    },
    img: m.drawn ? undefined : imageFor(c.id),
    diagram: m.drawn,
  }));
}
