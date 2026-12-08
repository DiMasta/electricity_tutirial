import type { Localized } from '../i18n/ui';

export type Category = 'discovery' | 'power' | 'communication' | 'computing';

export interface TimelineEvent {
  year: number; // negative = BCE
  yearLabel?: Localized;
  who: Localized;
  title: Localized;
  text: Localized;
  category: Category;
  /** Lesson slug, once that lesson exists. */
  lesson?: string;
}

export const timeline: TimelineEvent[] = [
  {
    year: -600,
    yearLabel: { en: 'c. 600 BCE', bg: 'ок. 600 г. пр.н.е.' },
    who: { en: 'Thales of Miletus', bg: 'Талес от Милет' },
    title: { en: 'Rubbed amber attracts feathers', bg: 'Натърканият кехлибар привлича пера' },
    text: {
      en: 'Greek philosophers notice that amber (ēlektron in Greek) rubbed with fur attracts light objects. The word “electricity” comes from this.',
      bg: 'Гръцките философи забелязват, че кехлибарът (на гръцки ēlektron), натъркан с кожа, привлича леки предмети. Оттук идва думата „електричество“.',
    },
    category: 'discovery',
    lesson: 'module-1/01-atoms-and-charge',
  },
  {
    year: 1600,
    who: { en: 'William Gilbert', bg: 'Уилям Гилбърт' },
    title: { en: '“De Magnete” and the word electricus', bg: '„За магнита“ и думата electricus' },
    text: {
      en: 'Queen Elizabeth I’s physician tests dozens of materials and separates electric attraction from magnetism. He coins “electricus”: like amber.',
      bg: 'Лекарят на кралица Елизабет I изпитва десетки материали и разграничава електричното привличане от магнетизма. Той въвежда думата „electricus“: подобен на кехлибар.',
    },
    category: 'discovery',
    lesson: 'module-1/01-atoms-and-charge',
  },
  {
    year: 1729,
    who: { en: 'Stephen Gray', bg: 'Стивън Грей' },
    title: { en: 'Electricity can travel along a thread', bg: 'Електричеството може да пътува по конец' },
    text: {
      en: 'Gray sends electric “virtue” hundreds of feet along a silk-supported thread and discovers that some materials conduct and others insulate.',
      bg: 'Грей пренася електрическата „сила“ на стотици стъпки по конец, окачен на копринени нишки, и открива, че някои материали провеждат, а други изолират.',
    },
    category: 'discovery',
    lesson: 'module-1/03-conductors-insulators',
  },
  {
    year: 1733,
    who: { en: 'Charles du Fay', bg: 'Шарл дю Фе' },
    title: { en: 'Two kinds of electricity', bg: 'Два вида електричество' },
    text: {
      en: 'Du Fay finds that charged objects can either attract or repel: there are two kinds of charge (“vitreous” and “resinous”).',
      bg: 'Дю Фе установява, че наелектризираните предмети могат да се привличат или отблъскват: има два вида заряд („стъклен“ и „смолист“).',
    },
    category: 'discovery',
    lesson: 'module-1/02-static-and-fields',
  },
  {
    year: 1745,
    who: { en: 'von Kleist & van Musschenbroek', bg: 'фон Клайст и ван Мушенбрук' },
    title: { en: 'The Leyden jar stores charge', bg: 'Лайденската стъкленица съхранява заряд' },
    text: {
      en: 'A glass jar lined with metal can store a large charge and release it in one painful spark. It is the first capacitor.',
      bg: 'Стъклен съд, облицован с метал, може да натрупа голям заряд и да го освободи с една болезнена искра. Това е първият кондензатор.',
    },
    category: 'discovery',
    lesson: 'module-1/02-static-and-fields',
  },
  {
    year: 1752,
    who: { en: 'Benjamin Franklin', bg: 'Бенджамин Франклин' },
    title: { en: 'Lightning is electricity', bg: 'Мълнията е електричество' },
    text: {
      en: 'Franklin proposes the kite experiment and shows lightning is a giant electric spark. He names the two charges “positive” and “negative”.',
      bg: 'Франклин предлага опита с хвърчилото и показва, че мълнията е огромна електрическа искра. Той нарича двата заряда „положителен“ и „отрицателен“.',
    },
    category: 'discovery',
    lesson: 'module-1/02-static-and-fields',
  },
  {
    year: 1785,
    who: { en: 'Charles-Augustin de Coulomb', bg: 'Шарл-Огюстен дьо Кулон' },
    title: { en: 'The force law between charges', bg: 'Законът за силата между зарядите' },
    text: {
      en: 'Using a delicate torsion balance, Coulomb measures that the force between charges falls off with the square of the distance.',
      bg: 'С чувствителна торзионна везна Кулон измерва, че силата между зарядите намалява с квадрата на разстоянието.',
    },
    category: 'discovery',
    lesson: 'module-1/02-static-and-fields',
  },
  {
    year: 1791,
    who: { en: 'Luigi Galvani', bg: 'Луиджи Галвани' },
    title: { en: 'Frog legs twitch', bg: 'Жабешките крачета потрепват' },
    text: {
      en: 'Touching a frog’s nerve with two different metals makes its leg twitch. Galvani thinks it is “animal electricity”.',
      bg: 'При допир на жабешки нерв с два различни метала крачето потрепва. Галвани смята, че това е „животинско електричество“.',
    },
    category: 'discovery',
    lesson: 'module-1/04-voltage-current-resistance',
  },
  {
    year: 1800,
    who: { en: 'Alessandro Volta', bg: 'Алесандро Волта' },
    title: { en: 'The first battery', bg: 'Първата батерия' },
    text: {
      en: 'Volta stacks zinc and copper discs separated by brine-soaked cloth: the voltaic pile. For the first time, a steady current flows.',
      bg: 'Волта подрежда цинкови и медни дискове, разделени с напоен със солена вода плат: волтовият стълб. За първи път протича постоянен ток.',
    },
    category: 'discovery',
    lesson: 'module-1/04-voltage-current-resistance',
  },
  {
    year: 1820,
    who: { en: 'Hans Christian Ørsted', bg: 'Ханс Кристиан Ерстед' },
    title: { en: 'Current makes magnetism', bg: 'Токът създава магнетизъм' },
    text: {
      en: 'During a lecture, Ørsted sees a compass needle move next to a wire carrying current. Electricity and magnetism are connected.',
      bg: 'По време на лекция Ерстед вижда как стрелката на компас се отклонява до проводник с ток. Електричеството и магнетизмът са свързани.',
    },
    category: 'discovery',
  },
  {
    year: 1827,
    who: { en: 'Georg Simon Ohm', bg: 'Георг Симон Ом' },
    title: { en: 'Ohm’s law', bg: 'Закон на Ом' },
    text: {
      en: 'Ohm shows that current is proportional to voltage and inversely proportional to resistance. His work is first ridiculed, later celebrated.',
      bg: 'Ом показва, че токът е пропорционален на напрежението и обратно пропорционален на съпротивлението. Работата му първо е осмивана, после е призната.',
    },
    category: 'discovery',
    lesson: 'module-1/04-voltage-current-resistance',
  },
  {
    year: 1831,
    who: { en: 'Michael Faraday', bg: 'Майкъл Фарадей' },
    title: { en: 'Electromagnetic induction', bg: 'Електромагнитна индукция' },
    text: {
      en: 'Moving a magnet near a coil creates a current. Every generator and transformer in the world is based on this discovery.',
      bg: 'Движението на магнит до намотка създава ток. Всеки генератор и трансформатор в света се основава на това откритие.',
    },
    category: 'discovery',
  },
  {
    year: 1837,
    who: { en: 'Samuel Morse & others', bg: 'Самюъл Морз и други' },
    title: { en: 'The electric telegraph', bg: 'Електрическият телеграф' },
    text: {
      en: 'Pulses of current carry messages across countries, and later under oceans. Electricity becomes a way to send information.',
      bg: 'Импулси ток пренасят съобщения през цели държави, а по-късно и под океаните. Електричеството става начин за предаване на информация.',
    },
    category: 'communication',
  },
  {
    year: 1854,
    who: { en: 'George Boole', bg: 'Джордж Бул' },
    title: { en: 'The algebra of logic', bg: 'Алгебрата на логиката' },
    text: {
      en: 'Boole shows that logic can be written as algebra with only two values, true and false. It becomes the mathematics of every computer.',
      bg: 'Бул показва, че логиката може да се запише като алгебра само с две стойности: истина и лъжа. Тя става математиката на всеки компютър.',
    },
    category: 'computing',
  },
  {
    year: 1865,
    who: { en: 'James Clerk Maxwell', bg: 'Джеймс Кларк Максуел' },
    title: { en: 'Light is an electromagnetic wave', bg: 'Светлината е електромагнитна вълна' },
    text: {
      en: 'Maxwell unites electricity, magnetism and light in four equations and predicts radio waves.',
      bg: 'Максуел обединява електричеството, магнетизма и светлината в четири уравнения и предсказва радиовълните.',
    },
    category: 'discovery',
  },
  {
    year: 1879,
    who: { en: 'Thomas Edison & Joseph Swan', bg: 'Томас Едисън и Джоузеф Суон' },
    title: { en: 'A practical light bulb', bg: 'Практична електрическа крушка' },
    text: {
      en: 'Long-lasting incandescent bulbs create the first big reason to bring electricity into every home.',
      bg: 'Дълготрайните крушки с нажежаема жичка дават първата голяма причина електричеството да влезе във всеки дом.',
    },
    category: 'power',
  },
  {
    year: 1882,
    who: { en: 'Thomas Edison', bg: 'Томас Едисън' },
    title: { en: 'Pearl Street Station', bg: 'Електроцентралата „Пърл Стрийт“' },
    text: {
      en: 'The first commercial central power station starts supplying DC electricity to customers in New York.',
      bg: 'Първата търговска централна електроцентрала започва да доставя постоянен ток на клиенти в Ню Йорк.',
    },
    category: 'power',
  },
  {
    year: 1884,
    who: { en: 'John Henry Poynting', bg: 'Джон Хенри Пойнтинг' },
    title: { en: 'Energy flows through the fields', bg: 'Енергията тече през полетата' },
    text: {
      en: 'Poynting shows that electrical energy travels through the electric and magnetic fields around wires, not inside the metal.',
      bg: 'Пойнтинг показва, че електрическата енергия пътува през електричното и магнитното поле около проводниците, а не вътре в метала.',
    },
    category: 'discovery',
    lesson: 'module-1/05-inside-a-wire',
  },
  {
    year: 1888,
    who: { en: 'Nikola Tesla & George Westinghouse', bg: 'Никола Тесла и Джордж Уестингхаус' },
    title: { en: 'AC motors and the War of the Currents', bg: 'Двигатели за променлив ток и „Войната на токовете“' },
    text: {
      en: 'Tesla’s AC induction motor and Westinghouse’s AC system compete with Edison’s DC. AC wins because transformers make long-distance transmission cheap.',
      bg: 'Асинхронният двигател на Тесла и системата за променлив ток на Уестингхаус се състезават с постоянния ток на Едисън. Променливият ток печели, защото трансформаторите правят преноса на големи разстояния евтин.',
    },
    category: 'power',
  },
  {
    year: 1896,
    who: { en: 'Niagara Falls', bg: 'Ниагарския водопад' },
    title: { en: 'Hydroelectric power over long distance', bg: 'Водноелектрическа енергия на голямо разстояние' },
    text: {
      en: 'AC power from generators at Niagara Falls reaches Buffalo, 40 km away. The modern power grid is born.',
      bg: 'Променлив ток от генераторите при Ниагарския водопад достига до Бъфало, на 40 км. Ражда се съвременната електроенергийна мрежа.',
    },
    category: 'power',
  },
  {
    year: 1897,
    who: { en: 'J. J. Thomson', bg: 'Джоузеф Джон Томсън' },
    title: { en: 'Discovery of the electron', bg: 'Откриване на електрона' },
    text: {
      en: 'Thomson shows that cathode rays are made of tiny negatively charged particles, much lighter than atoms. Finally we know what carries current in wires.',
      bg: 'Томсън показва, че катодните лъчи са съставени от мънички отрицателно заредени частици, много по-леки от атомите. Най-сетне знаем какво пренася тока в проводниците.',
    },
    category: 'discovery',
    lesson: 'module-1/01-atoms-and-charge',
  },
  {
    year: 1904,
    who: { en: 'John Ambrose Fleming', bg: 'Джон Амброуз Флеминг' },
    title: { en: 'The vacuum tube diode', bg: 'Вакуумният диод' },
    text: {
      en: 'A one-way valve for electric current. Two years later Lee de Forest adds a grid to make the triode, the first electronic amplifier and switch.',
      bg: 'Еднопосочен вентил за електрическия ток. Две години по-късно Лий дьо Форест добавя решетка и създава триода, първия електронен усилвател и ключ.',
    },
    category: 'communication',
  },
  {
    year: 1911,
    who: { en: 'Ernest Rutherford', bg: 'Ърнест Ръдърфорд' },
    title: { en: 'The atomic nucleus', bg: 'Атомното ядро' },
    text: {
      en: 'Firing alpha particles at gold foil reveals that an atom is mostly empty space with a tiny, dense, positive nucleus.',
      bg: 'Обстрелването на златно фолио с алфа частици показва, че атомът е предимно празно пространство с мъничко, плътно, положително ядро.',
    },
    category: 'discovery',
    lesson: 'module-1/01-atoms-and-charge',
  },
  {
    year: 1937,
    who: { en: 'Claude Shannon', bg: 'Клод Шанън' },
    title: { en: 'Switches can do logic', bg: 'Ключовете могат да изпълняват логика' },
    text: {
      en: 'In his master’s thesis, Shannon shows that circuits of relays can carry out Boolean algebra. Any logic can be built from switches.',
      bg: 'В магистърската си теза Шанън показва, че вериги от релета могат да изпълняват булева алгебра. Всяка логика може да се изгради от ключове.',
    },
    category: 'computing',
  },
  {
    year: 1945,
    who: { en: 'ENIAC team', bg: 'Екипът на ENIAC' },
    title: { en: 'ENIAC: 17,468 vacuum tubes', bg: 'ENIAC: 17 468 вакуумни лампи' },
    text: {
      en: 'One of the first general-purpose electronic computers. It filled a room and used 150 kW of power.',
      bg: 'Един от първите електронни компютри с общо предназначение. Заемал цяла стая и консумирал 150 kW мощност.',
    },
    category: 'computing',
  },
  {
    year: 1947,
    who: { en: 'Bardeen, Brattain & Shockley', bg: 'Бардийн, Братейн и Шокли' },
    title: { en: 'The transistor', bg: 'Транзисторът' },
    text: {
      en: 'At Bell Labs, a tiny semiconductor device does the job of a vacuum tube, using far less power. Every chip today is made of transistors.',
      bg: 'В Bell Labs мъничко полупроводниково устройство върши работата на вакуумна лампа с много по-малко енергия. Всеки чип днес е изграден от транзистори.',
    },
    category: 'computing',
    lesson: 'module-1/03-conductors-insulators',
  },
  {
    year: 1958,
    who: { en: 'Jack Kilby & Robert Noyce', bg: 'Джак Килби и Робърт Нойс' },
    title: { en: 'The integrated circuit', bg: 'Интегралната схема' },
    text: {
      en: 'Many transistors and their wiring are built together on one piece of semiconductor: the microchip.',
      bg: 'Много транзистори и връзките между тях се изграждат заедно върху едно парче полупроводник: микрочипът.',
    },
    category: 'computing',
  },
  {
    year: 1964,
    who: { en: 'Texas Instruments', bg: 'Texas Instruments' },
    title: { en: '7400-series logic chips', bg: 'Логическите чипове от серия 7400' },
    text: {
      en: 'Standard logic gates, flip-flops and counters in small chips. The 74LS chips on your breadboard computer belong to this family.',
      bg: 'Стандартни логически елементи, тригери и броячи в малки чипове. Чиповете 74LS във вашия компютър на макетна платка са от това семейство.',
    },
    category: 'computing',
  },
  {
    year: 1965,
    who: { en: 'Gordon Moore', bg: 'Гордън Мур' },
    title: { en: 'Moore’s law', bg: 'Законът на Мур' },
    text: {
      en: 'Moore predicts that the number of transistors on a chip will double roughly every two years. The prediction holds for decades.',
      bg: 'Мур предвижда, че броят транзистори в един чип ще се удвоява приблизително на всеки две години. Предсказанието се сбъдва десетилетия наред.',
    },
    category: 'computing',
  },
  {
    year: 1971,
    who: { en: 'Intel (Faggin, Hoff, Mazor, Shima)', bg: 'Intel (Фаджин, Хоф, Мейзър, Шима)' },
    title: { en: 'The first microprocessor', bg: 'Първият микропроцесор' },
    text: {
      en: 'The Intel 4004 puts a whole CPU, about 2,300 transistors, on a single chip.',
      bg: 'Intel 4004 събира цял процесор, около 2300 транзистора, в един чип.',
    },
    category: 'computing',
  },
  {
    year: 1977,
    who: { en: 'Albert Malvino', bg: 'Албърт Малвино' },
    title: { en: 'SAP-1: the Simple-As-Possible computer', bg: 'SAP-1: „възможно най-простият“ компютър' },
    text: {
      en: 'The textbook “Digital Computer Electronics” describes SAP-1, a teaching CPU built from simple logic chips. It inspires the Ben Eater 8-bit computer.',
      bg: 'Учебникът „Digital Computer Electronics“ описва SAP-1, учебен процесор от прости логически чипове. Той вдъхновява 8-битовия компютър на Бен Ийтър.',
    },
    category: 'computing',
  },
  {
    year: 2016,
    who: { en: 'Ben Eater', bg: 'Бен Ийтър' },
    title: { en: 'The 8-bit breadboard computer series', bg: 'Видеопоредицата за 8-битов компютър на макетна платка' },
    text: {
      en: 'A video series and kit that teaches thousands of people to build a working CPU from 74LS chips on breadboards.',
      bg: 'Видеопоредица и комплект, чрез които хиляди хора се научават да сглобяват работещ процесор от чипове 74LS върху макетни платки.',
    },
    category: 'computing',
  },
];
