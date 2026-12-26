// Quiz bank for Module 2, Electrons on the move. Every text is [English, Bulgarian].
import { distance, int, loc, mc, options, pick, pictures, same, signed, tf, timeline, type L, type Source } from './types';

/** "This atom has P protons and E electrons. What is its charge?" with new numbers every time. */
const countCharge: Source = {
  id: 'gen-count',
  card: 'charge-count',
  kind: 'generated',
  make: () => {
    const p = int(7, 20);
    const d = pick([-3, -2, -1, 0, 1, 2, 3]);
    const e = p - d;
    const wrong = d === 0 ? [same('+1'), same('−1'), same(signed(p)), same(signed(-p))] : [same(signed(-d)), same('0'), same(signed(p)), same(signed(-e))];
    return {
      id: 'gen-count',
      card: 'charge-count',
      q: loc([`An atom has ${p} protons and ${e} electrons. What is its charge?`, `Атом има ${p} протона и ${e} електрона. Какъв е зарядът му?`]),
      options: options(same(signed(d)), wrong),
      why: loc([`Protons minus electrons: ${p} − ${e} = ${signed(d)}.`, `Протони минус електрони: ${p} − ${e} = ${signed(d)}.`]),
    };
  },
};

/** "A neutral object loses/gains N electrons." */
const movedElectrons: Source = {
  id: 'gen-moved',
  card: 'object',
  kind: 'generated',
  make: () => {
    const n = int(2, 9) * pick([1, 10, 100]);
    const gains = Math.random() < 0.5;
    const right = signed(gains ? -n : n);
    return {
      id: 'gen-moved',
      card: 'object',
      q: loc(
        gains
          ? [`A neutral balloon gains ${n} electrons. What is its charge now?`, `Неутрален балон получава ${n} електрона. Какъв е зарядът му сега?`]
          : [`A neutral glass rod loses ${n} electrons. What is its charge now?`, `Неутрална стъклена пръчка губи ${n} електрона. Какъв е зарядът ѝ сега?`],
      ),
      options: options(same(right), [same(signed(gains ? n : -n)), same('0'), same(signed(gains ? -2 * n : 2 * n))]),
      why: loc(
        gains
          ? [`Each extra electron adds −1, so the charge is ${right}.`, `Всеки излишен електрон добавя −1, затова зарядът е ${right}.`]
          : [`Each missing electron leaves one proton without a partner, so the charge is ${right}.`, `Всеки липсващ електрон оставя един протон без двойка, затова зарядът е ${right}.`],
      ),
    };
  },
};

/** Attract, repel or nothing, for a random pair. */
const pairForce: Source = {
  id: 'gen-pair',
  card: 'forces',
  kind: 'generated',
  make: () => {
    const attract: L = ['They pull towards each other', 'Привличат се'];
    const repel: L = ['They push each other away', 'Отблъскват се'];
    const nothing: L = ['Neither pushes nor pulls', 'Нито се привличат, нито се отблъскват'];
    const unlike: L = ['Opposite charges attract.', 'Разноименните заряди се привличат.'];
    const like: L = ['Like charges repel.', 'Едноименните заряди се отблъскват.'];
    const [q, right, why] = pick<[L, L, L]>([
      [['Two electrons are close together. What do they do?', 'Два електрона са близо един до друг. Какво правят?'], repel, like],
      [['Two protons are close together. What does the electric force do to them?', 'Два протона са близо един до друг. Какво прави с тях електрическата сила?'], repel, like],
      [['A proton and an electron are close together. What do they do?', 'Протон и електрон са близо един до друг. Какво правят?'], attract, unlike],
      [['An electron is close to a neutron. What does the electric force do?', 'Електрон е близо до неутрон. Какво прави електрическата сила?'], nothing, ['A neutron has no charge, so the electric force ignores it.', 'Неутронът няма заряд, затова електрическата сила не му действа.']],
      [['Two balloons both have extra electrons. What do they do?', 'Два балона имат излишни електрони. Какво правят?'], repel, ['Both are negative, and like charges repel.', 'И двата са отрицателни, а едноименните заряди се отблъскват.']],
      [['Two glass rods are both missing electrons. What do they do?', 'На две стъклени пръчки им липсват електрони. Какво правят?'], repel, ['Both are positive, and like charges repel.', 'И двете са положителни, а едноименните заряди се отблъскват.']],
      [['One rod has extra electrons, another is missing some. What do they do?', 'Една пръчка има излишни електрони, а на друга ѝ липсват. Какво правят?'], attract, ['One is negative and one positive: opposites attract.', 'Едната е отрицателна, другата положителна: разноименните се привличат.']],
    ]);
    return { id: 'gen-pair', card: 'forces', q: loc(q), options: options(right, [attract, repel, nothing].filter((o) => o !== right)), why: loc(why) };
  },
};

/** Rub a giver with a grabber from the triboelectric series. */
const rubPair: Source = {
  id: 'gen-rub',
  card: 'series',
  kind: 'generated',
  make: () => {
    const give = pick<L>([['glass', 'стъкло'], ['human hair', 'човешка коса'], ['rabbit fur', 'заешка кожа'], ['wool', 'вълна']]);
    const grab = pick<L>([['a rubber balloon', 'гумен балон'], ['plastic wrap', 'фолио за храна'], ['a PVC pipe', 'PVC тръба'], ['Teflon', 'тефлон']]);
    const neg = Math.random() < 0.5;
    const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
    const up = (l: L): L => [cap(l[0]), cap(l[1])];
    const flip = Math.random() < 0.5;
    const [x, y] = flip ? [grab, give] : [give, grab];
    return {
      id: 'gen-rub',
      card: 'series',
      q: loc([
        `You rub together: ${x[0]} and ${y[0]}. Which one becomes ${neg ? 'negative' : 'positive'}?`,
        `Триеш едно в друго: ${x[1]} и ${y[1]}. Кое става ${neg ? 'отрицателно' : 'положително'}?`,
      ]),
      options: options(up(neg ? grab : give), [
        up(neg ? give : grab),
        ['Both of them', 'И двете'],
        ['Neither of them', 'Нито едното'],
      ]),
      why: loc([
        'Glass, hair, fur and wool give electrons away and become positive. Rubber and plastics grab them and become negative.',
        'Стъклото, косата, кожата и вълната отдават електрони и стават положителни. Гумата и пластмасите ги грабват и стават отрицателни.',
      ]),
    };
  },
};

export const electronsQuiz: Source[] = [
  // ---------- Atoms and charge ----------
  mc('atom', 'atom', ['What is inside the nucleus of an atom?', 'Какво има в ядрото на атома?'],
    ['Protons and neutrons', 'Протони и неутрони'],
    [['Only electrons', 'Само електрони'], ['Protons and electrons', 'Протони и електрони'], ['Electrons and neutrons', 'Електрони и неутрони'], ['Nothing at all', 'Нищо']],
    ['The electrons are outside, around the nucleus.', 'Електроните са отвън, около ядрото.']),
  mc('stadium', 'stadium', ['If an atom were as big as a stadium, how big would its nucleus be?', 'Ако атомът беше голям колкото стадион, колко голямо щеше да е ядрото му?'],
    ['Like a pea', 'Колкото грахово зърно'],
    [['Like a football', 'Колкото футболна топка'], ['Like a car', 'Колкото кола'], ['Like the whole pitch', 'Колкото целия терен'], ['Like a player', 'Колкото футболист']],
    ['An atom is almost entirely empty space.', 'Атомът е почти изцяло празно пространство.']),
  mc('table', 'stadium', ['Atoms are almost empty. Why can’t your hand pass through a table?', 'Атомите са почти празни. Защо ръката ти не минава през масата?'],
    ['Their electrons repel each other', 'Електроните им се отблъскват'],
    [['The nuclei bump into each other', 'Ядрата се блъскат едно в друго'], ['Air pressure stops it', 'Въздушното налягане я спира'], ['The table is heavier', 'Масата е по-тежка'], ['Gravity holds it back', 'Гравитацията я задържа']],
    ['What feels solid is really electric repulsion.', 'Това, което усещаме като твърдо, всъщност е електрическо отблъскване.']),
  mc('test', 'charge-test', ['How can you tell that something is charged?', 'По какво познаваш, че нещо е заредено?'],
    ['It feels electric pushes and pulls', 'Привлича се и се отблъсква електрически'],
    [['It is always a little warmer than usual', 'Винаги е малко по-топло от обикновено'], ['It weighs noticeably more than before', 'Забележимо по-тежко е отпреди'], ['It has a different colour', 'С друг цвят е'], ['It shines in the dark', 'Свети в тъмното']],
    ['We only know charge by what it does.', 'Познаваме заряда само по това, което прави.']),
  mc('neutron', 'charge-test', ['You bring charged amber close to a neutron. What happens?', 'Доближаваш зареден кехлибар до неутрон. Какво става?'],
    ['Nothing: it has no charge', 'Нищо: той няма заряд'],
    [['It is pulled in', 'Привлича се'], ['It is pushed away', 'Отблъсква се'], ['It turns into an electron', 'Превръща се в електрон']],
    ['Something without charge doesn’t respond to the electric force.', 'Което няма заряд, не откликва на електрическата сила.']),
  mc('what', 'charge-id', ['Which description of charge is right?', 'Кое описание на заряда е вярно?'],
    ['A built-in property, like mass', 'Вградено свойство, като масата'],
    [['A liquid that flows inside atoms', 'Течност, която тече в атомите'], ['A thin coating on the electron', 'Тънко покритие върху електрона'], ['A fuel that particles use up', 'Гориво, което частиците изразходват'], ['Another word for speed', 'Друга дума за скорост']],
    ['It is part of what the particle is. It never wears off.', 'Той е част от самата частица и никога не се изтърква.']),
  tf('wear', 'charge-id', ['An electron always has the same charge, no matter how long you wait.', 'Електронът винаги има един и същ заряд, колкото и да чакаш.'], ['An electron slowly loses its charge as it moves.', 'Електронът бавно губи заряда си, докато се движи.'],
    ['An electron’s charge never changes and never runs out.', 'Зарядът на електрона никога не се променя и никога не свършва.']),
  mc('flat', 'charge-id', ['A battery is flat. What has it run out of?', 'Батерията е изтощена. Какво ѝ е свършило?'],
    ['Chemical push', 'Химичният тласък'],
    [['Its electrons', 'Електроните'], ['Its protons', 'Протоните'], ['Its neutrons', 'Неутроните'], ['The air inside it', 'Въздухът в нея']],
    ['The electrons are all still there. Nothing pushes them any more.', 'Всички електрони са още там. Просто вече нищо не ги тласка.']),
  mc('gravity', 'charge-gravity', ['What can the electric force do that gravity can’t?', 'Какво може електрическата сила, което гравитацията не може?'],
    ['Push things apart', 'Да отблъсква'],
    [['Work without touching', 'Да действа без допир'], ['Pull things together', 'Да привлича'], ['Get weaker with distance', 'Да отслабва с разстоянието'], ['Act on heavy things', 'Да действа на тежки неща']],
    ['Mass comes in one kind, so gravity only pulls. Charge comes in two kinds.', 'Масата е един вид, затова гравитацията само привлича. Зарядът е два вида.']),
  tf('stronger', 'imbalance', ['Between a proton and an electron, the electric pull is far stronger than gravity.', 'Между протон и електрон електрическото привличане е много по-силно от гравитацията.'], ['Between a proton and an electron, gravity is far stronger than the electric pull.', 'Между протон и електрон гравитацията е много по-силна от електрическото привличане.'],
    ['It is about 10³⁹ times stronger. That is why a tiny imbalance is enough to lift your hair.', 'Около 10³⁹ пъти по-силно е. Затова и мъничък дисбаланс стига, за да ти повдигне косата.']),
  mc('equal', 'two-charges', ['How do the charges of a proton and an electron compare?', 'Какви са зарядите на протона и електрона един спрямо друг?'],
    ['Same size, opposite sign', 'Еднакви по големина, с обратен знак'],
    [['The proton’s is 1,836 times bigger', 'На протона е 1836 пъти по-голям'], ['The electron’s is bigger', 'На електрона е по-голям'], ['Same size, same sign', 'Еднакви по големина и по знак'], ['Only the proton has charge', 'Само протонът има заряд']],
    ['The masses are very different, but the charges match exactly.', 'Масите са много различни, но зарядите съвпадат точно.']),
  mc('field', 'field', ['How can a charge pull on something without touching it?', 'Как зарядът привлича нещо, без да го докосва?'],
    ['Through its electric field', 'Чрез електрическото си поле'],
    [['By blowing air', 'Като издухва въздух'], ['By using gravity', 'Чрез гравитацията'], ['By warming the space between them', 'Като затопля пространството помежду им'], ['By sending out protons', 'Като изпуска протони']],
    ['The field fills the space around every charge, and other charges feel it.', 'Полето изпълва пространството около всеки заряд и другите заряди го усещат.']),
  mc('field-near', 'field', ['Where is a charge’s electric field strongest?', 'Къде електрическото поле на един заряд е най-силно?'],
    ['Right next to the charge', 'Точно до заряда'],
    [['Far away from it', 'Далеч от него'], ['It is equal everywhere', 'Навсякъде е еднакво'], ['Only inside metals', 'Само в металите']],
    ['It fades with distance, like a smell.', 'Отслабва с разстоянието, като миризма.']),
  mc('neutral', 'neutral', ['What does it mean that an object is neutral?', 'Какво означава, че един предмет е неутрален?'],
    ['Its plus and minus balance', 'Плюсът и минусът се уравновесяват'],
    [['It has no charges inside', 'В него няма никакви заряди'], ['It is made only of neutrons', 'Съставен е само от неутрони'], ['It has lost all its electrons', 'Загубил е всичките си електрони'], ['Its charge has been used up', 'Зарядът му е изразходван']],
    ['A neutral object is full of charges, in equal numbers.', 'Неутралният предмет е пълен със заряди, но поравно.']),
  mc('minus5', 'charge-count', ['An object has a charge of −5. What does that tell you?', 'Предмет има заряд −5. Какво ти казва това?'],
    ['It has 5 more electrons than protons', 'Има 5 електрона повече от протоните'],
    [['It has 5 more protons than electrons', 'Има 5 протона повече от електроните'], ['It has exactly 5 electrons', 'Има точно 5 електрона'], ['It is missing 5 electrons', 'Липсват му 5 електрона'], ['It has lost 5 protons', 'Загубил е 5 протона']],
    ['Charge is the number of protons minus the number of electrons.', 'Зарядът е броят на протоните минус броя на електроните.']),
  mc('why', 'charge-why', ['Why does an electron have charge?', 'Защо електронът има заряд?'],
    ['Nobody knows: nature is simply like that', 'Никой не знае: природата просто е такава'],
    [['Because it moves so fast', 'Защото се движи много бързо'], ['Because it was rubbed', 'Защото е бил натрит'], ['Because it is so light', 'Защото е толкова лек'], ['Because it contains smaller charged parts', 'Защото съдържа по-малки заредени части']],
    ['We can measure charge very precisely, but it seems to be a basic ingredient of nature.', 'Можем да измерим заряда много точно, но той изглежда е основна съставка на природата.']),
  mc('mass', 'mass', ['Why is it electrons, not protons, that move between objects?', 'Защо между предметите се местят електроните, а не протоните?'],
    ['They are light and on the outside', 'Леки са и са отвън'],
    [['They are heavier than protons', 'По-тежки са от протоните'], ['They have no charge', 'Нямат заряд'], ['There are far more of them in an atom', 'В атома има много повече от тях'], ['They sit inside the nucleus', 'Намират се в ядрото']],
    ['Protons are heavy and locked in the nucleus.', 'Протоните са тежки и заключени в ядрото.']),

  // ---------- How the electron was discovered ----------
  mc('rays', 'thomson', ['What were the mysterious cathode rays really?', 'Какво всъщност били загадъчните катодни лъчи?'],
    ['A stream of electrons', 'Поток от електрони'],
    [['A kind of light', 'Вид светлина'], ['Burning air', 'Горящ въздух'], ['A stream of protons', 'Поток от протони'], ['Glowing glass dust', 'Светещ стъклен прах']],
    ['Thomson showed this in 1897, and that was the discovery of the electron.', 'Томсън го показал през 1897 г. и това било откриването на електрона.']),
  mc('name', 'stoney', ['What is the electron named after?', 'На какво е наречен електронът?'],
    ['Amber', 'На кехлибара'],
    [['Lightning', 'На мълнията'], ['The scientist who found it', 'На учения, който го открил'], ['A Greek god', 'На гръцки бог'], ['A city in Greece', 'На град в Гърция']],
    ['Stoney chose the name in 1891, from the Greek ēlektron.', 'Стоуни избрал името през 1891 г. от гръцкото ēlektron.']),
  mc('bend', 'thomson', ['How did Thomson know that the rays were negative?', 'Как Томсън разбрал, че лъчите са отрицателни?'],
    ['They bent towards the positive plate', 'Завивали към положителната пластина'],
    [['They bent towards the negative plate', 'Завивали към отрицателната пластина'], ['They travelled in a straight line', 'Движели се по права линия'], ['They glowed blue', 'Светели в синьо'], ['They heated the glass', 'Нагрявали стъклото']],
    ['Opposites attract, so something pulled to plus must be minus.', 'Разноименните се привличат, значи привлеченото от плюса е минус.']),
  mc('plum', 'plum', ['How did Thomson picture the atom in 1904?', 'Как Томсън си представял атома през 1904 г.?'],
    ['Electrons stuck in a positive ball', 'Електрони, забодени в положителна топка'],
    [['Electrons around a tiny nucleus', 'Електрони около мъничко ядро'], ['Protons dotted through a negative ball', 'Протони, пръснати в отрицателна топка'], ['A hard ball with nothing inside', 'Твърда топка без нищо вътре'], ['Two rings of protons', 'Два пръстена от протони']],
    ['The “plum pudding” was a sensible guess, but wrong.', '„Пудингът със сливи“ бил разумно предположение, но погрешно.']),
  mc('millikan', 'millikan', ['What did Millikan’s oil drops show?', 'Какво показали маслените капчици на Миликан?'],
    ['Charge comes in equal packets', 'Зарядът идва на еднакви порции'],
    [['Charge can have any value', 'Зарядът може да има всякаква стойност'], ['Oil can’t be charged', 'Маслото не може да се зареди'], ['Gravity ignores small drops', 'Гравитацията не действа на малки капки'], ['Atoms have a nucleus', 'Атомите имат ядро']],
    ['Each drop carried a whole number of electron charges.', 'Всяка капчица носела цял брой електронни заряди.']),
  mc('bounce', 'rutherford', ['What was so surprising in the gold foil experiment?', 'Какво било толкова изненадващо в опита със златното фолио?'],
    ['A few particles bounced back', 'Няколко частици отскочили назад'],
    [['The foil melted', 'Фолиото се стопило'], ['The gold changed colour', 'Златото сменило цвета си'], ['No particles got through', 'Никоя частица не минала'], ['The particles stopped inside', 'Частиците спрели вътре']],
    ['Only something tiny, heavy and positive could throw them back: the nucleus.', 'Само нещо мъничко, тежко и положително можело да ги върне: ядрото.']),

  // ---------- Why electrons move ----------
  mc('outer', 'outer', ['Which electrons are easiest to pull off an atom?', 'Кои електрони се откъсват най-лесно от атома?'],
    ['The outermost ones', 'Най-външните'],
    [['The innermost ones', 'Най-вътрешните'], ['The ones in the nucleus', 'Тези в ядрото'], ['All are equally easy', 'Всички еднакво лесно']],
    ['They are farthest from the nucleus, and the inner electrons shield them.', 'Те са най-далеч от ядрото и вътрешните електрони ги заслоняват.']),
  mc('ion', 'ion-neg', ['What is an ion?', 'Какво е йон?'],
    ['An atom with overall charge', 'Атом с общ заряд, различен от нула'],
    [['An atom without neutrons', 'Атом без неутрони'], ['An electron without an atom', 'Електрон без атом'], ['Two atoms stuck together', 'Два слепени атома'], ['An atom that has cooled down', 'Атом, който се е охладил']],
    ['Its protons and electrons are unequal in number: more electrons make it negative, fewer make it positive.', 'Протоните и електроните му не са поравно: с повече електрони е отрицателен, с по-малко е положителен.']),
  mc('positive', 'ion-pos', ['How does an atom become positive?', 'Как атомът става положителен?'],
    ['It loses an electron', 'Губи електрон'],
    [['It gains a proton', 'Получава протон'], ['It gains an electron', 'Получава електрон'], ['It loses a neutron', 'Губи неутрон'], ['It gains a neutron', 'Получава неутрон']],
    ['Nothing positive is added. A minus has left.', 'Нищо положително не е добавено. Тръгнал си е един минус.']),
  tf('protons', 'object', ['A positively charged object is missing some electrons.', 'На положително заредения предмет му липсват електрони.'], ['A positively charged object has collected extra protons.', 'Положително зареденият предмет е събрал излишни протони.'],
    ['Protons stay locked in their nuclei. Only electrons move.', 'Протоните стоят заключени в ядрата. Местят се само електроните.']),
  mc('few', 'imbalance', ['How many extra electrons does a rubbed balloon have?', 'Колко излишни електрона има натритият балон?'],
    ['Under one per 100 billion atoms', 'Под един на 100 милиарда атома'],
    [['About one for every single atom', 'Около един на всеки отделен атом'], ['About one per thousand atoms', 'Около един на хиляда атома'], ['About ten per atom', 'Около десет на атом'], ['None at all', 'Нито един']],
    ['The electric force is so strong that a tiny imbalance is enough.', 'Електрическата сила е толкова голяма, че и мъничък дисбаланс стига.']),
  mc('grip', 'grip', ['Why do electrons go from the wool to the amber, not the other way?', 'Защо електроните минават от вълната към кехлибара, а не обратно?'],
    ['Amber holds them tighter', 'Кехлибарът ги държи по-здраво'],
    [['Amber is heavier', 'Кехлибарът е по-тежък'], ['Wool has no protons', 'Вълната няма протони'], ['Amber is warmer', 'Кехлибарът е по-топъл'], ['Wool is already negative', 'Вълната вече е отрицателна']],
    ['At every point of contact, the stronger grip wins.', 'Във всяка точка на допир печели по-силната хватка.']),
  mc('rubbing', 'rubbing', ['Touching is enough to move electrons. So why do we rub?', 'За преминаването на електрони стига и допир. Защо тогава трием?'],
    ['To make more contact points', 'За повече допирни точки'],
    [['To create new electrons', 'За да създадем нови електрони'], ['To warm up the protons', 'За да загреем протоните'], ['To remove the air', 'За да махнем въздуха'], ['To turn it into a magnet', 'За да го превърнем в магнит']],
    ['Surfaces are rough, so they really touch in only a few spots at a time.', 'Повърхностите са грапави и реално се допират само в няколко точки.']),
  tf('touch', 'contact', ['A simple touch between two different materials can already move electrons.', 'Дори обикновен допир между два различни материала може да премести електрони.'], ['Electrons can cross only if two materials are rubbed hard.', 'Електроните преминават само ако два материала се трият силно.'],
    ['Touching is enough. Rubbing only makes many more points of contact.', 'Допирът стига. Триенето само прави много повече точки на допир.']),
  mc('wool', 'amber-wool', ['After you rub amber with wool, what is the wool’s charge?', 'Какъв е зарядът на вълната, след като натриеш с нея кехлибар?'],
    ['Positive: it lost electrons', 'Положителен: загубила е електрони'],
    [['Negative: it gained electrons', 'Отрицателен: получила е електрони'], ['Zero: only the amber changes', 'Нула: променя се само кехлибарът'], ['Positive: it gained protons', 'Положителен: получила е протони']],
    ['The amber took its electrons, so protons are now in the majority.', 'Кехлибарът е взел електроните ѝ и сега протоните са повече.']),
  mc('ledger', 'ledger', ['Wool gives 1,000 electrons to amber. What is the total charge of the two together?', 'Вълната дава 1000 електрона на кехлибара. Какъв е общият заряд на двете заедно?'],
    ['0', '0'],
    [same('+1000'), same('−1000'), same('+2000'), same('−2000')],
    ['+1000 and −1000 make 0. Charge moves, but the total never changes.', '+1000 и −1000 дават 0. Зарядът се мести, но общото количество не се променя.']),
  tf('conserve', 'ledger', ['Charge can be moved, but never created or destroyed.', 'Зарядът може да се мести, но никога не се създава или унищожава.'], ['Rubbing creates charge that wasn’t there before.', 'Триенето създава заряд, който преди това го е нямало.'],
    ['This is the law of conservation of charge.', 'Това е законът за запазване на заряда.']),
  mc('glass', 'glass-silk', ['Rubbed with silk, glass becomes positive. What happened?', 'Натрито с коприна, стъклото става положително. Какво се е случило?'],
    ['The silk took electrons from the glass', 'Коприната е взела електрони от стъклото'],
    [['The glass took electrons from the silk', 'Стъклото е взело електрони от коприната'], ['The silk gave protons to the glass', 'Коприната е дала протони на стъклото'], ['The glass made new protons', 'Стъклото е създало нови протони'], ['Electrons were destroyed', 'Унищожени са електрони']],
    ['Positive always means that electrons are missing.', 'Положителен винаги означава, че липсват електрони.']),
  mc('names', 'franklin', ['Why is the electron’s charge called negative?', 'Защо зарядът на електрона се нарича отрицателен?'],
    ['Franklin happened to choose it in 1747', 'Франклин случайно го избрал през 1747 г.'],
    [['Because electrons are bad for atoms', 'Защото електроните вредят на атомите'], ['Because electrons weigh less than nothing', 'Защото електроните тежат по-малко от нула'], ['Because electrons always fall down', 'Защото електроните винаги падат надолу'], ['Because Thomson measured it that way', 'Защото Томсън така го измерил']],
    ['It is only a name, given 150 years before the electron was found. If he had guessed the other way, electrons would be positive.', 'Това е само име, дадено 150 години преди откриването на електрона. Ако беше предположил обратното, електроните щяха да са положителни.']),
  mc('conventional', 'franklin', ['In circuit diagrams, which way does conventional current flow?', 'Накъде тече токът по условната посока в електрическите схеми?'],
    ['Opposite to the electrons', 'Обратно на електроните'],
    [['The same way as the electrons', 'Накъдето и електроните'], ['It doesn’t have a direction', 'Няма посока'], ['Always from left to right', 'Винаги отляво надясно']],
    ['Diagrams go from plus to minus. In a wire, the electrons go from minus to plus.', 'На схемите е от плюс към минус. В проводника електроните отиват от минус към плюс.']),
  mc('wall', 'polarize', ['How can a charged balloon stick to a neutral wall?', 'Как зареден балон залепва за неутрална стена?'],
    ['It shifts the wall’s electrons', 'Измества електроните в стената'],
    [['The wall becomes a magnet', 'Стената става магнит'], ['It pulls protons out of the wall', 'Издърпва протони от стената'], ['Air pressure glues it on', 'Въздушното налягане го залепва'], ['Rubber is naturally sticky', 'Гумата е лепкава по природа']],
    ['The near side of the wall becomes slightly positive and is attracted.', 'Близката страна на стената става леко положителна и се привлича.']),
  mc('spark', 'spark', ['What is a spark?', 'Какво е искрата?'],
    ['Electrons jumping through air', 'Електрони, прескачащи през въздуха'],
    [['Burning dust', 'Горящ прах'], ['Protons leaving the metal', 'Протони, напускащи метала'], ['Two atoms joining', 'Съединяване на два атома'], ['Light bouncing off metal', 'Светлина, отразена от метал']],
    ['They slam into air molecules, which glow and crackle.', 'Те се блъскат в молекулите на въздуха, които светят и пращят.']),
  mc('ground', 'ground', ['You connect a negatively charged ball to the Earth. What happens?', 'Свързваш отрицателно заредено кълбо със Земята. Какво става?'],
    ['The extra electrons drain away', 'Излишните електрони се оттичат'],
    [['It becomes even more negative', 'Става още по-отрицателно'], ['Its protons drain away', 'Протоните му се оттичат'], ['It becomes a magnet', 'Става магнит'], ['Nothing changes', 'Нищо не се променя']],
    ['The Earth is so big that it can soak up any number of electrons.', 'Земята е толкова голяма, че поема колкото и да е електрони.']),
  mc('dry', 'humidity', ['When do static electricity tricks work best?', 'Кога фокусите със статично електричество стават най-добре?'],
    ['On a dry winter day', 'В сух зимен ден'],
    [['On a humid summer day', 'Във влажен летен ден'], ['In the rain', 'На дъжда'], ['In a steamy bathroom', 'В баня, пълна с пара'], ['In thick fog', 'В гъста мъгла']],
    ['Water in the air makes a thin film that lets charge leak away.', 'Водата във въздуха образува тънък слой, по който зарядът изтича.']),
  mc('esd', 'esd', ['What should you do before picking up a 74LS chip?', 'Какво трябва да направиш, преди да хванеш чип 74LS?'],
    ['Touch something metal', 'Да докоснеш нещо метално'],
    [['Rub your hands on a sweater', 'Да потриеш ръце в пуловер'], ['Walk across a carpet', 'Да минеш по килим'], ['Put on wool gloves', 'Да сложиш вълнени ръкавици'], ['Wipe the chip with a wet cloth', 'Да избършеш чипа с мокра кърпа']],
    ['That lets your extra charge flow away harmlessly.', 'Така излишният ти заряд изтича безопасно.']),
  tf('unfelt', 'esd', ['A spark too weak to feel can still damage a chip.', 'Искра, която не усещаш, пак може да повреди чип.'], ['If you don’t feel a spark, your chip is safe.', 'Ако не усетиш искра, чипът ти е в безопасност.'],
    ['You feel about 3,000 volts and more. A few hundred can be enough to harm a chip.', 'Ти усещаш от около 3000 волта нагоре. За чипа може да са опасни и няколкостотин.']),
  mc('pump', 'pump', ['What does a battery do?', 'Какво прави батерията?'],
    ['It pushes electrons round a loop', 'Тласка електрони по затворен кръг'],
    [['It makes electrons out of nothing', 'Създава електрони от нищото'], ['It burns electrons for energy', 'Изгаря електрони за енергия'], ['It turns protons into electrons', 'Превръща протони в електрони'], ['It stops electrons from moving', 'Спира движението на електроните']],
    ['It is a pump, not a tank: electrons leave at one end and return at the other.', 'Тя е помпа, а не резервоар: електроните излизат от единия край и се връщат в другия.']),
  mc('static', 'pump', ['What is the difference between static electricity and electric current?', 'Каква е разликата между статично електричество и електричен ток?'],
    ['In a current, the electrons keep flowing', 'При тока електроните текат непрекъснато'],
    [['Static electricity is made of protons', 'Статичното електричество е от протони'], ['Current has no electrons', 'В тока няма електрони'], ['Static electricity exists only in winter', 'Статично електричество има само зиме'], ['Current exists only in batteries', 'Ток има само в батериите']],
    ['Static: electrons moved once and stuck. Current: electrons that keep moving.', 'Статично: електрони, преместени веднъж и заседнали. Ток: електрони, които продължават да се движат.']),

  // ---------- Different every time ----------
  countCharge,
  movedElectrons,
  pairForce,
  rubPair,
  distance('forces'),
  timeline([
    { card: 'glass-silk', year: 1733, label: ['Two kinds of electricity found', 'Открити са два вида електричество'] },
    { card: 'franklin', year: 1747, label: ['The names “positive” and “negative”', 'Имената „положителен“ и „отрицателен“'] },
    { card: 'forces', year: 1785, label: ['Coulomb measures the force', 'Кулон измерва силата'] },
    { card: 'crookes', year: 1858, label: ['Glowing cathode-ray tubes', 'Светещите тръби с катодни лъчи'] },
    { card: 'stoney', year: 1891, label: ['The name “electron”', 'Името „електрон“'] },
    { card: 'thomson', year: 1897, label: ['The electron is discovered', 'Открит е електронът'] },
    { card: 'rutherford', year: 1911, label: ['The nucleus is discovered', 'Открито е ядрото'] },
  ], 5),
  ...pictures({
    thomson: ['A beam of electrons bending towards plus', 'Лъч от електрони, който завива към плюса'],
    rutherford: ['Particles fired at gold foil', 'Частици, изстреляни по златно фолио'],
    'ion-pos': ['An atom losing an electron', 'Атом, който губи електрон'],
    polarize: ['Charged amber pulling neutral paper', 'Зареден кехлибар, който привлича неутрална хартия'],
    ground: ['Electrons draining into the Earth', 'Електрони, които се оттичат в Земята'],
    plum: ['The “plum pudding” atom', 'Атомът като „пудинг със сливи“'],
    millikan: ['An oil drop floating between plates', 'Маслена капка, която се рее между пластини'],
    pump: ['A battery pushing electrons round a loop', 'Батерия, която тласка електрони по кръг'],
    field: ['The electric field around a plus', 'Електрическото поле около плюс'],
    'charge-test': ['Three particles near charged amber', 'Три частици край зареден кехлибар'],
  }),
];
