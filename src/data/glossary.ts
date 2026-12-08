import type { Localized } from '../i18n/ui';

export interface GlossaryEntry {
  term: Localized;
  def: Localized;
}

/** Keyed by a stable id used in lessons: <Term id="voltage">voltage</Term> */
export const glossary: Record<string, GlossaryEntry> = {
  atom: {
    term: { en: 'Atom', bg: 'Атом' },
    def: {
      en: 'The smallest piece of a chemical element. A tiny, dense nucleus of protons and neutrons surrounded by a cloud of electrons.',
      bg: 'Най-малката частица от химичен елемент. Мъничко плътно ядро от протони и неутрони, обградено от облак от електрони.',
    },
  },
  proton: {
    term: { en: 'Proton', bg: 'Протон' },
    def: {
      en: 'A particle in the atomic nucleus with a charge of +1 elementary charge. The number of protons decides which element an atom is.',
      bg: 'Частица в атомното ядро със заряд +1 елементарен заряд. Броят протони определя кой химичен елемент е атомът.',
    },
  },
  neutron: {
    term: { en: 'Neutron', bg: 'Неутрон' },
    def: {
      en: 'A particle in the atomic nucleus with no electric charge.',
      bg: 'Частица в атомното ядро без електрически заряд.',
    },
  },
  electron: {
    term: { en: 'Electron', bg: 'Електрон' },
    def: {
      en: 'A very light particle with a charge of −1 elementary charge. Electrons are the charges that move in metal wires.',
      bg: 'Много лека частица със заряд −1 елементарен заряд. Електроните са зарядите, които се движат в металните проводници.',
    },
  },
  ion: {
    term: { en: 'Ion', bg: 'Йон' },
    def: {
      en: 'An atom (or molecule) that has gained or lost electrons, so it has a net electric charge.',
      bg: 'Атом (или молекула), който е получил или загубил електрони и затова има ненулев електрически заряд.',
    },
  },
  charge: {
    term: { en: 'Electric charge', bg: 'Електрически заряд' },
    def: {
      en: 'A basic property of particles that makes them push or pull on each other. It comes in two kinds, positive and negative. Measured in coulombs (C).',
      bg: 'Основно свойство на частиците, заради което те се привличат или отблъскват. Има два вида: положителен и отрицателен. Измерва се в кулони (C).',
    },
  },
  coulomb: {
    term: { en: 'Coulomb (C)', bg: 'Кулон (C)' },
    def: {
      en: 'The unit of electric charge. One coulomb is the charge of about 6.24 × 10¹⁸ electrons.',
      bg: 'Единицата за електрически заряд. Един кулон е зарядът на около 6,24 × 10¹⁸ електрона.',
    },
  },
  'elementary-charge': {
    term: { en: 'Elementary charge (e)', bg: 'Елементарен заряд (e)' },
    def: {
      en: 'The charge of one proton, 1.602 × 10⁻¹⁹ C. An electron has exactly the opposite charge.',
      bg: 'Зарядът на един протон, 1,602 × 10⁻¹⁹ C. Електронът има точно противоположния заряд.',
    },
  },
  'coulombs-law': {
    term: { en: 'Coulomb’s law', bg: 'Закон на Кулон' },
    def: {
      en: 'The force between two charges is proportional to the product of the charges and falls off with the square of the distance: F = k·q₁·q₂ / r².',
      bg: 'Силата между два заряда е пропорционална на произведението им и намалява с квадрата на разстоянието: F = k·q₁·q₂ / r².',
    },
  },
  'electric-field': {
    term: { en: 'Electric field', bg: 'Електрично поле' },
    def: {
      en: 'The influence a charge spreads into the space around it. At every point it tells you the force a small positive charge would feel there.',
      bg: 'Въздействието, което зарядът разпространява в пространството около себе си. Във всяка точка то показва каква сила би усетил малък положителен заряд там.',
    },
  },
  static: {
    term: { en: 'Static electricity', bg: 'Статично електричество' },
    def: {
      en: 'Electric charge that has built up on an object and stays there, instead of flowing in a circuit.',
      bg: 'Електрически заряд, натрупан върху предмет, който остава там, вместо да тече във верига.',
    },
  },
  conductor: {
    term: { en: 'Conductor', bg: 'Проводник' },
    def: {
      en: 'A material in which charges can move easily, such as copper or aluminium. Metals conduct because they have free electrons.',
      bg: 'Материал, в който зарядите се движат лесно, например мед или алуминий. Металите провеждат ток, защото имат свободни електрони.',
    },
  },
  insulator: {
    term: { en: 'Insulator', bg: 'Изолатор' },
    def: {
      en: 'A material in which charges cannot move easily, such as glass, rubber or plastic. Its electrons are tightly bound to their atoms.',
      bg: 'Материал, в който зарядите не могат да се движат лесно, например стъкло, гума или пластмаса. Електроните му са здраво свързани с атомите.',
    },
  },
  semiconductor: {
    term: { en: 'Semiconductor', bg: 'Полупроводник' },
    def: {
      en: 'A material such as silicon whose ability to conduct sits between a conductor and an insulator, and can be controlled. Transistors and chips are made from it.',
      bg: 'Материал като силиция, чиято проводимост е между тази на проводник и изолатор и може да се управлява. От него се правят транзисторите и чиповете.',
    },
  },
  'free-electron': {
    term: { en: 'Free electron', bg: 'Свободен електрон' },
    def: {
      en: 'An electron in a metal that is not tied to one atom and can wander through the whole crystal.',
      bg: 'Електрон в метал, който не е свързан с определен атом и може да се движи из целия кристал.',
    },
  },
  voltage: {
    term: { en: 'Voltage (V)', bg: 'Напрежение (V)' },
    def: {
      en: 'The difference in electric potential energy per unit of charge between two points: how hard the source “pushes” each coulomb. Measured in volts. 1 V = 1 joule per coulomb.',
      bg: 'Разликата в електрическата потенциална енергия на единица заряд между две точки: колко силно източникът „бута“ всеки кулон. Измерва се във волтове. 1 V = 1 джаул на кулон.',
    },
  },
  current: {
    term: { en: 'Current (I)', bg: 'Ток (I)' },
    def: {
      en: 'The amount of charge passing a point per second. Measured in amperes (amps). 1 A = 1 coulomb per second.',
      bg: 'Количеството заряд, което преминава през дадена точка за секунда. Измерва се в ампери. 1 A = 1 кулон за секунда.',
    },
  },
  resistance: {
    term: { en: 'Resistance (R)', bg: 'Съпротивление (R)' },
    def: {
      en: 'How strongly something opposes the flow of current. Measured in ohms (Ω). A resistance of 1 Ω lets 1 A flow when 1 V is applied.',
      bg: 'Колко силно нещо противодейства на протичането на ток. Измерва се в омове (Ω). Съпротивление от 1 Ω пропуска 1 A при приложено напрежение 1 V.',
    },
  },
  'ohms-law': {
    term: { en: 'Ohm’s law', bg: 'Закон на Ом' },
    def: {
      en: 'For many materials, current is proportional to voltage: V = I × R.',
      bg: 'За много материали токът е пропорционален на напрежението: V = I × R.',
    },
  },
  circuit: {
    term: { en: 'Circuit', bg: 'Електрическа верига' },
    def: {
      en: 'A closed loop through which current can flow: a source, a load and the wires connecting them.',
      bg: 'Затворен път, по който може да тече ток: източник, консуматор и проводниците между тях.',
    },
  },
  'drift-velocity': {
    term: { en: 'Drift velocity', bg: 'Дрейфова скорост' },
    def: {
      en: 'The slow average speed at which electrons move along a wire when current flows, typically a fraction of a millimetre per second.',
      bg: 'Бавната средна скорост, с която електроните се придвижват по проводника, когато тече ток. Обикновено е част от милиметъра в секунда.',
    },
  },
  'conventional-current': {
    term: { en: 'Conventional current', bg: 'Условна посока на тока' },
    def: {
      en: 'The agreed direction of current: from + to −. Electrons in a wire actually move the opposite way, from − to +.',
      bg: 'Приетата посока на тока: от + към −. Електроните в проводника всъщност се движат в обратна посока, от − към +.',
    },
  },
  power: {
    term: { en: 'Power (P)', bg: 'Мощност (P)' },
    def: {
      en: 'How fast energy is delivered or used. Measured in watts (W). In a circuit, P = V × I.',
      bg: 'Колко бързо се доставя или изразходва енергия. Измерва се във ватове (W). В електрическа верига P = V × I.',
    },
  },
  energy: {
    term: { en: 'Energy', bg: 'Енергия' },
    def: {
      en: 'The ability to do work: to move something, heat it, or light it up. Measured in joules (J).',
      bg: 'Способността да се извърши работа: да се премести нещо, да се затопли или освети. Измерва се в джаули (J).',
    },
  },
  ground: {
    term: { en: 'Ground (GND)', bg: 'Маса (GND)' },
    def: {
      en: 'The reference point in a circuit that we call 0 V. All other voltages are measured relative to it.',
      bg: 'Отправната точка във веригата, която наричаме 0 V. Всички други напрежения се измерват спрямо нея.',
    },
  },
  breadboard: {
    term: { en: 'Breadboard', bg: 'Макетна платка' },
    def: {
      en: 'A reusable board with spring clips inside, for building circuits without soldering.',
      bg: 'Платка за многократна употреба с пружиниращи контакти, за сглобяване на схеми без запояване.',
    },
  },
  'leyden-jar': {
    term: { en: 'Leyden jar', bg: 'Лайденска стъкленица' },
    def: {
      en: 'An early device (1745) for storing electric charge: a glass jar coated with metal inside and out. The first capacitor.',
      bg: 'Ранно устройство (1745 г.) за съхраняване на електрически заряд: стъклен съд, облицован с метал отвътре и отвън. Първият кондензатор.',
    },
  },
};
