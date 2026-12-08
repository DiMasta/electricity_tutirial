import type { Localized } from '../i18n/ui';

export interface LessonRef {
  /** Path under src/content/lessons/<lang>/, e.g. "module-1/01-atoms" */
  slug: string;
  title: Localized;
}

export interface Module {
  id: string;
  number: number;
  title: Localized;
  summary: Localized;
  /** Empty while the module is still being written. */
  lessons: LessonRef[];
}

export const curriculum: Module[] = [
  {
    id: 'module-1',
    number: 1,
    title: { en: 'What is electricity?', bg: 'Какво е електричеството?' },
    summary: {
      en: 'Atoms, charge, fields, conductors, and what voltage, current and resistance really are.',
      bg: 'Атоми, заряд, полета, проводници и какво всъщност са напрежението, токът и съпротивлението.',
    },
    lessons: [
      { slug: 'module-1/01-atoms-and-charge', title: { en: 'Atoms and electric charge', bg: 'Атоми и електрически заряд' } },
      { slug: 'module-1/02-static-and-fields', title: { en: 'Static electricity and electric fields', bg: 'Статично електричество и електрично поле' } },
      { slug: 'module-1/03-conductors-insulators', title: { en: 'Conductors, insulators and semiconductors', bg: 'Проводници, изолатори и полупроводници' } },
      { slug: 'module-1/04-voltage-current-resistance', title: { en: 'Voltage, current and resistance', bg: 'Напрежение, ток и съпротивление' } },
      { slug: 'module-1/05-inside-a-wire', title: { en: 'What really happens inside a wire', bg: 'Какво наистина се случва в проводника' } },
      { slug: 'module-1/06-module-test', title: { en: 'Module 1 test', bg: 'Тест към модул 1' } },
    ],
  },
  {
    id: 'module-2',
    number: 2,
    title: { en: 'Circuits and their laws', bg: 'Електрически вериги и техните закони' },
    summary: {
      en: 'Ohm’s law, power, series and parallel circuits, Kirchhoff’s laws, voltage dividers and the multimeter.',
      bg: 'Закон на Ом, мощност, последователни и успоредни вериги, закони на Кирхоф, делители на напрежение и мултиметър.',
    },
    lessons: [],
  },
  {
    id: 'module-3',
    number: 3,
    title: { en: 'Magnetism, AC and DC', bg: 'Магнетизъм, променлив и постоянен ток' },
    summary: {
      en: 'Electromagnetism, motors and generators, alternating current, inductors and transformers.',
      bg: 'Електромагнетизъм, двигатели и генератори, променлив ток, бобини и трансформатори.',
    },
    lessons: [],
  },
  {
    id: 'module-4',
    number: 4,
    title: { en: 'From power plant to wall socket', bg: 'От електроцентралата до контакта' },
    summary: {
      en: 'Generation, high-voltage transmission, three-phase power, the grid, and the wiring in your home.',
      bg: 'Производство, пренос при високо напрежение, трифазен ток, електроенергийната мрежа и инсталацията у дома.',
    },
    lessons: [],
  },
  {
    id: 'module-5',
    number: 5,
    title: { en: 'Inside a power supply', bg: 'Вътре в захранването' },
    summary: {
      en: 'How 230 V AC from the wall becomes the steady 5 V DC that a breadboard computer needs.',
      bg: 'Как 230 V променлив ток от контакта става стабилните 5 V постоянен ток, нужни на компютъра върху макетната платка.',
    },
    lessons: [],
  },
  {
    id: 'module-6',
    number: 6,
    title: { en: 'Breadboard components', bg: 'Компоненти за макетна платка' },
    summary: {
      en: 'The breadboard, resistors, capacitors, diodes, LEDs, transistors, buttons, the 555 timer and logic chips.',
      bg: 'Макетната платка, резистори, кондензатори, диоди, светодиоди, транзистори, бутони, таймерът 555 и логически чипове.',
    },
    lessons: [],
  },
  {
    id: 'module-7',
    number: 7,
    title: { en: 'From transistors to logic', bg: 'От транзистори до логика' },
    summary: {
      en: 'Binary, logic gates, adders, latches, flip-flops, registers, counters and the clock.',
      bg: 'Двоична система, логически елементи, суматори, ключалки, тригери, регистри, броячи и тактов сигнал.',
    },
    lessons: [],
  },
  {
    id: 'module-8',
    number: 8,
    title: { en: 'Building the 8-bit breadboard computer', bg: 'Изграждане на 8-битовия компютър' },
    summary: {
      en: 'Module by module through the Ben Eater 8-bit computer: clock, registers, ALU, RAM, program counter, output, control logic. With a full simulator.',
      bg: 'Модул по модул през 8-битовия компютър на Бен Ийтър: тактов генератор, регистри, АЛУ, RAM, програмен брояч, изход, управляваща логика. С пълен симулатор.',
    },
    lessons: [],
  },
  {
    id: 'module-9',
    number: 9,
    title: { en: 'From breadboard to modern chip', bg: 'От макетна платка до модерен чип' },
    summary: {
      en: 'CMOS, photolithography, Moore’s law, and why the same ideas scale to billions of transistors.',
      bg: 'CMOS, фотолитография, закон на Мур и защо същите идеи работят с милиарди транзистори.',
    },
    lessons: [],
  },
];

export const allLessons = curriculum.flatMap((m) => m.lessons.map((l) => ({ ...l, module: m })));

export function findLesson(slug: string) {
  const index = allLessons.findIndex((l) => l.slug === slug);
  return {
    lesson: allLessons[index],
    prev: index > 0 ? allLessons[index - 1] : undefined,
    next: index >= 0 && index < allLessons.length - 1 ? allLessons[index + 1] : undefined,
  };
}
