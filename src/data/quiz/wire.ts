// Quiz bank for Module 3, The copper wire. Every text is [English, Bulgarian].
import { int, loc, mc, options, pick, pictures, same, shuffle, signed, tf, type L, type Source } from './types';

/** Two equal metal balls with random charges share them through a wire. */
const evenOut: Source = {
  id: 'gen-even',
  card: 'even',
  kind: 'generated',
  make: () => {
    const a = int(2, 12);
    const b = a + 2 * int(-Math.floor((a - 1) / 2), 4);
    const d = (b - a) / 2;
    const right = signed(d);
    const wrong = [...new Set([signed(-a), signed(b), '0', signed(2 * d), signed(-d)])].filter((x) => x !== right).map(same);
    return {
      id: 'gen-even',
      card: 'even',
      q: loc([
        `Two equal metal balls have charges −${a} and +${b}. You join them with a wire. What charge does each one end up with?`,
        `Две еднакви метални топки имат заряди −${a} и +${b}. Свързваш ги с жица. Какъв заряд остава на всяка?`,
      ]),
      options: options(same(right), wrong),
      why: loc([
        `Together they have ${signed(b - a)}. The wire lets it spread evenly, so each gets half: ${right}.`,
        `Общо имат ${signed(b - a)}. По жицата зарядът се разпределя поравно, затова всяка получава половината: ${right}.`,
      ]),
    };
  },
};

/** N lemons in a row. */
const lemonVolts: Source = {
  id: 'gen-lemons',
  card: 'lemon-row',
  kind: 'generated',
  make: () => {
    const n = int(2, 8);
    const v = (x: number): L => [`${x.toFixed(1)} volts`, `${x.toFixed(1).replace('.', ',')} волта`];
    return {
      id: 'gen-lemons',
      card: 'lemon-row',
      q: loc([
        `You join ${n} lemon batteries of 0.9 volts in a row. How big is the push altogether?`,
        `Свързваш ${n} лимонови батерии по 0,9 волта една след друга. Колко е общият тласък?`,
      ]),
      options: options(v(n * 0.9), [v(0.9), v((n + 1) * 0.9), v(n * 1.5)]),
      why: loc([`In a row the pushes add up: ${n} × 0.9 = ${v(n * 0.9)[0]}.`, `Когато са една след друга, тласъците се събират: ${n} × 0,9 = ${v(n * 0.9)[1]}.`]),
    };
  },
};

/** Pick the conductor among insulators, or the other way round. */
const whichConducts: Source = {
  id: 'gen-conducts',
  card: 'conductors',
  kind: 'generated',
  make: () => {
    const yes: L[] = [['Copper', 'Мед'], ['Silver', 'Сребро'], ['Iron', 'Желязо'], ['Gold', 'Злато'], ['Aluminium', 'Алуминий'], ['Salty water', 'Солена вода']];
    const no: L[] = [['Amber', 'Кехлибар'], ['Glass', 'Стъкло'], ['Rubber', 'Гума'], ['Plastic', 'Пластмаса'], ['Dry wood', 'Сухо дърво'], ['Silk', 'Коприна']];
    const conductor = Math.random() < 0.5;
    const right = pick(conductor ? yes : no);
    return {
      id: 'gen-conducts',
      card: 'conductors',
      q: loc(conductor ? ['Which of these is a conductor?', 'Кое от тези е проводник?'] : ['Which of these is an insulator?', 'Кое от тези е изолатор?']),
      options: options(right, shuffle(conductor ? no : yes)),
      why: loc(
        conductor
          ? ['Conductors let charge move through them: all metals do, and so does salty water.', 'Проводниците пропускат заряда: такива са всички метали, а и солената вода.']
          : ['Insulators keep every electron at home, so charge can’t move through them.', 'В изолаторите всеки електрон си стои у дома, затова зарядът не може да минава през тях.'],
      ),
    };
  },
};

export const wireQuiz: Source[] = [
  evenOut,
  lemonVolts,
  whichConducts,

  // ---------- Why copper ----------
  mc('road-job', 'road', ['What is the job of a wire?', 'Каква е работата на жицата?'], ['To give electrons a path', 'Да дава път на електроните'], [
    ['To produce new electrons', 'Да произвежда нови електрони'],
    ['To store electrons for later', 'Да пази електрони за по-късно'],
    ['To turn protons into electrons', 'Да превръща протони в електрони'],
    ['To slow electrons down safely', 'Да забавя електроните безопасно'],
  ], ['A wire makes nothing and stores nothing: it is a road from one place to another.', 'Жицата нищо не произвежда и нищо не пази: тя е път от едно място до друго.']),
  mc('copper-outer', 'copper-atom', ['What is special about a copper atom?', 'Какво е особеното на медния атом?'], ['Its outermost electron is barely held', 'Най-външният му електрон почти не е задържан'], [
    ['Its nucleus has no protons in it at all', 'В ядрото му изобщо няма протони'],
    ['It has more electrons than protons', 'Има повече електрони, отколкото протони'],
    ['All 29 of its electrons are free to leave', 'Всичките му 29 електрона са свободни да си тръгнат'],
    ['Its electrons are lighter than others', 'Електроните му са по-леки от другите'],
  ], ['Of copper’s 29 electrons, 28 are held tightly and one sits alone on the outside.', 'От 29-те електрона на медта 28 са държани здраво, а един е сам най-отвън.']),
  mc('copper-free', 'copper-atom', ['About how many electrons does each copper atom let go of inside the metal?', 'Приблизително колко електрона пуска всеки меден атом в метала?'], ['One', 'Един'], [
    ['None', 'Нито един'],
    ['Ten', 'Десет'],
    ['Eighteen', 'Осемнадесет'],
    ['All 29', 'Всичките 29'],
  ], ['Only the single outermost electron leaves. The other 28 stay with the atom.', 'Тръгва само най-външният електрон. Останалите 28 остават при атома.']),
  mc('sea-moves', 'sea', ['What moves when current flows in copper?', 'Какво се движи, когато през медта тече ток?'], ['The free electrons', 'Свободните електрони'], [
    ['The copper atoms', 'Медните атоми'],
    ['The protons', 'Протоните'],
    ['The positive ions', 'Положителните йони'],
    ['The neutrons', 'Неутроните'],
  ], ['The copper ions stay fixed in place; only the sea of free electrons moves.', 'Медните йони стоят на място; движи се само морето от свободни електрони.']),
  tf('sea-neutral', 'sea', ['A copper wire full of free electrons is still neutral.', 'Медна жица, пълна със свободни електрони, пак е неутрална.'], ['A copper wire is always negative, because it is full of free electrons.', 'Медната жица винаги е отрицателна, защото е пълна със свободни електрони.'], ['For every roaming electron there is a positive copper ion, so everything cancels out.', 'На всеки бродещ електрон се пада по един положителен меден йон, затова всичко се уравновесява.']),
  mc('stuck-why', 'stuck-home', ['Why can’t charge travel through amber?', 'Защо зарядът не може да пътува през кехлибара?'], ['Its electrons are held in place', 'Електроните му са задържани на място'], [
    ['It doesn’t contain any electrons at all', 'В него изобщо няма електрони'],
    ['It is too light for electrons to enter', 'Твърде лек е, за да влязат електрони'],
    ['Its electrons are positive, not negative', 'Електроните му са положителни, а не отрицателни'],
    ['It is much too warm for them to move', 'Твърде топъл е, за да се движат те'],
  ], ['Amber has plenty of electrons, but each one is locked to its own atoms.', 'В кехлибара има много електрони, но всеки е заключен при своите атоми.']),
  tf('stuck-stays', 'stuck-home', ['Extra electrons rubbed onto amber stay where they landed.', 'Излишните електрони, натрупани с триене върху кехлибара, остават там, където са попаднали.'], ['Extra electrons rubbed onto amber spread quickly through all of it.', 'Излишните електрони, натрупани с триене върху кехлибара, бързо се разпръсват из целия него.'], ['Amber is an insulator: there is no road for the electrons to move along.', 'Кехлибарът е изолатор: електроните нямат път, по който да се движат.']),
  mc('cond-word', 'conductors', ['What do we call a material that lets electrons through?', 'Как наричаме материал, който пропуска електроните?'], ['A conductor', 'Проводник'], [
    ['An insulator', 'Изолатор'],
    ['An ion', 'Йон'],
    ['A battery', 'Батерия'],
    ['A nucleus', 'Ядро'],
  ], ['Conductors let electrons through; insulators block them.', 'Проводниците пропускат електроните, а изолаторите ги спират.']),
  mc('cond-semi', 'conductors', ['What are computer chips made of?', 'От какво се правят компютърните чипове?'], ['A semiconductor: silicon', 'Полупроводник: силиций'], [
    ['A perfect insulator: glass', 'Отличен изолатор: стъкло'],
    ['The best conductor: silver', 'Най-добрия проводник: сребро'],
    ['A soft metal: aluminium', 'Мек метал: алуминий'],
    ['A fossil resin: amber', 'Вкаменена смола: кехлибар'],
  ], ['Semiconductors can be switched between conducting and blocking, which is what a chip needs.', 'Полупроводниците могат да се превключват между пропускане и спиране, а точно това е нужно на чипа.']),
  mc('gray-found', 'gray-wire', ['What did Stephen Gray learn when he swapped silk threads for brass wire?', 'Какво разбрал Стивън Грей, когато сменил копринените нишки с месингова жица?'], ['The material decides, not the thickness', 'Важен е материалът, а не дебелината'], [
    ['Thin threads carry more than thick ones', 'Тънките нишки пренасят повече от дебелите'],
    ['Electricity can only travel downwards', 'Електричеството може да пътува само надолу'],
    ['Brass makes electricity by itself', 'Месингът сам произвежда електричество'],
    ['Silk carries electricity better than metal', 'Коприната пренася електричество по-добре от метала'],
  ], ['The brass was as thin as the silk, yet the electricity escaped through it.', 'Месингът бил тънък колкото коприната, но електричеството изтичало през него.']),
  mc('gray-names', 'gray-wire', ['Who gave conductors and insulators their names?', 'Кой дал имената „проводници“ и „изолатори“?'], ['John Desaguliers', 'Джон Дезагюлие'], [
    ['Alessandro Volta', 'Алесандро Волта'],
    ['Benjamin Franklin', 'Бенджамин Франклин'],
    ['J. J. Thomson', 'Дж. Дж. Томсън'],
    ['Luigi Galvani', 'Луиджи Галвани'],
  ], ['Gray discovered the difference in 1729, and Desaguliers later named the two kinds.', 'Грей открил разликата през 1729 г., а по-късно Дезагюлие дал имената на двата вида.']),
  mc('podium-best', 'podium', ['Which metal conducts electricity best of all?', 'Кой метал провежда електричеството най-добре от всички?'], ['Silver', 'Сребро'], [
    ['Copper', 'Мед'],
    ['Gold', 'Злато'],
    ['Aluminium', 'Алуминий'],
    ['Iron', 'Желязо'],
  ], ['Silver is about 6% better than copper, but far too expensive for wires.', 'Среброто е с около 6% по-добро от медта, но е твърде скъпо за жици.']),
  mc('podium-gold', 'podium', ['Why are some connectors coated with gold?', 'Защо някои конектори са покрити със злато?'], ['It never tarnishes', 'Никога не потъмнява'], [
    ['It is the best conductor of all', 'То е най-добрият проводник от всички'],
    ['It is cheaper than using copper', 'По-евтино е от медта'],
    ['It stops electrons from passing', 'Спира преминаването на електрони'],
    ['It is lighter than aluminium', 'По-леко е от алуминия'],
  ], ['Gold is only third in the ranking, but it stays clean for years.', 'Златото е едва трето в класацията, но остава чисто с години.']),
  mc('coat-why', 'coat', ['Why do wires have a plastic coat?', 'Защо жиците имат пластмасова обвивка?'], ['So electrons can’t escape where wires touch', 'За да не минават електрони там, където жиците се допират'], [
    ['So the electrons stay warm and move faster', 'За да са на топло електроните и да се движат по-бързо'],
    ['Because plastic conducts better than copper', 'Защото пластмасата провежда по-добре от медта'],
    ['To add extra electrons to the copper inside', 'За да добавя допълнителни електрони към медта вътре'],
    ['To make the wire heavier and more stable', 'За да е жицата по-тежка и по-стабилна'],
  ], ['Plastic is an insulator, so it keeps the electrons on their road and protects you.', 'Пластмасата е изолатор: държи електроните на пътя им и те пази.']),
  tf('coat-colour', 'coat', ['The colour of a wire’s coat makes no difference to the electrons.', 'Цветът на обвивката няма значение за електроните.'], ['Red wires carry more electrons than black ones.', 'Червените жици пренасят повече електрони от черните.'], ['Colours are only there to help people: red for plus and black for ground.', 'Цветовете само помагат на хората: червено за плюс и черно за маса.']),

  // ---------- One quick rush ----------
  mc('amber-why', 'amber-wire', ['You join charged amber and wool with a copper wire. Why does almost nothing happen?', 'Свързваш зареден кехлибар и вълна с медна жица. Защо почти нищо не става?'], ['Their electrons can’t move to the wire', 'Електроните им не могат да стигнат до жицата'], [
    ['Copper stops electrons from amber', 'Медта спира електроните от кехлибара'],
    ['Amber and wool have the same charge', 'Кехлибарът и вълната имат еднакъв заряд'],
    ['The wire is too thin to let them through', 'Жицата е твърде тънка, за да ги пропусне'],
    ['The electrons fall to the ground first', 'Електроните първо падат на земята'],
  ], ['The wire is a fine road, but amber and wool are insulators: only the electrons at the touching spot can leave.', 'Жицата е чудесен път, но кехлибарът и вълната са изолатори: тръгват само електроните на мястото на допира.']),
  mc('balls-spread', 'two-balls', ['Where do extra electrons go on a metal ball?', 'Къде отиват излишните електрони върху метална топка?'], ['They spread evenly over the surface', 'Разпръскват се равномерно по повърхността'], [
    ['They gather in the very centre of the ball', 'Събират се в самия център на топката'],
    ['They stay at the spot where they landed', 'Остават на мястото, където са попаднали'],
    ['They all sink down to the bottom of it', 'Всичките потъват на дъното ѝ'],
    ['They turn into protons one after another', 'Един след друг се превръщат в протони'],
  ], ['They push each other away until they are as far apart as they can get.', 'Те се отблъскват, докато застанат възможно най-далеч един от друг.']),
  mc('rush-current', 'rush', ['What is an electric current?', 'Какво е електрически ток?'], ['Charge on the move', 'Движещ се заряд'], [
    ['Charge standing still', 'Неподвижен заряд'],
    ['A kind of hot metal', 'Вид горещ метал'],
    ['Light inside a wire', 'Светлина в жицата'],
    ['A row of protons', 'Редица от протони'],
  ], ['When electrons rush through the wire, there is a current in it. When they stop, the current is gone.', 'Когато електроните тичат по жицата, в нея има ток. Спрат ли, няма ток.']),
  mc('rush-way', 'rush', ['One metal ball has extra electrons, the other is missing some. Which way do electrons run through the wire?', 'На едната метална топка има излишни електрони, а на другата липсват. Накъде тичат електроните по жицата?'], ['From the negative ball to the positive', 'От отрицателната към положителната'], [
    ['From the positive ball to the negative', 'От положителната към отрицателната'],
    ['Both ways, in equal numbers', 'И в двете посоки, по равен брой'],
    ['Nowhere: only protons move', 'Никъде: движат се само протоните'],
    ['Out of the wire, into the air', 'Извън жицата, във въздуха'],
  ], ['The crowded electrons are pushed out of the negative ball and pulled towards the positive one.', 'Струпаните електрони биват изтласкани от отрицателната топка и привлечени от положителната.']),
  mc('even-stop', 'even', ['Why does the flow between two charged balls stop?', 'Защо потокът между две заредени топки спира?'], ['The difference is gone', 'Вече няма разлика'], [
    ['The electrons are all used up', 'Електроните са изразходвани'],
    ['The wire has become full', 'Жицата се е напълнила'],
    ['The electrons get tired', 'Електроните се изморяват'],
    ['The copper has turned cold', 'Медта е изстинала'],
  ], ['The electrons are all still there, but when both sides are even nothing pushes them.', 'Всички електрони са още там, но щом двете страни са изравнени, нищо не ги тласка.']),
  mc('even-voltage', 'even', ['What is the electrical difference that pushes electrons called?', 'Как се нарича електрическата разлика, която тласка електроните?'], ['Voltage', 'Напрежение'], [
    ['Current', 'Ток'],
    ['Mass', 'Маса'],
    ['Friction', 'Триене'],
    ['Conduction', 'Проводимост'],
  ], ['Voltage is measured in volts. No voltage between two points means no current.', 'Напрежението се измерва във волтове. Няма ли напрежение между две точки, няма и ток.']),
  tf('pipe-full', 'full-pipe', ['A wire is full of free electrons even when it isn’t connected to anything.', 'Жицата е пълна със свободни електрони дори когато не е свързана с нищо.'], ['A wire is empty until a battery fills it with electrons.', 'Жицата е празна, докато батерията не я напълни с електрони.'], ['The free electrons come with the copper; a battery only makes them move.', 'Свободните електрони идват с медта; батерията само ги кара да се движат.']),
  mc('pipe-hose', 'full-pipe', ['A wire is most like…', 'Жицата прилича най-много на…'], ['a hose already full of water', 'маркуч, вече пълен с вода'], [
    ['an empty hose waiting for water', 'празен маркуч, който чака вода'],
    ['a bucket with a hole in it', 'кофа с дупка'],
    ['a frozen river in winter', 'замръзнала река през зимата'],
    ['a sponge that soaks up water', 'гъба, която попива вода'],
  ], ['Open the tap and water comes out at once, because the hose was full all along.', 'Отваряш крана и веднага потича вода, защото маркучът е бил пълен през цялото време.']),
  mc('nudge-lamp', 'nudge', ['Why does a lamp light up the moment you flip the switch?', 'Защо лампата светва в мига, в който натиснеш ключа?'], ['The push races through the full wire', 'Тласъкът лети по пълната жица'], [
    ['Electrons fly from the switch to the lamp', 'Електроните летят от ключа до лампата'],
    ['The lamp keeps some light stored inside', 'Лампата пази малко светлина в себе си'],
    ['The electrons travel through the air', 'Електроните пътуват през въздуха'],
    ['The wire is always hot and glowing', 'Жицата винаги е гореща и свети'],
  ], ['Each electron pushes the next, and that push moves at more than half the speed of light.', 'Всеки електрон тласка следващия, а този тласък се движи с над половината от скоростта на светлината.']),
  tf('nudge-same', 'nudge', ['The electron that pops out at the far end isn’t the one you pushed in.', 'Електронът, който изскача от другия край, не е този, който си вкарал.'], ['The electron that pops out at the far end is the one you pushed in.', 'Електронът, който изскача от другия край, е същият, който си вкарал.'], ['Every electron in the wire only shifts a little; the push is what travels.', 'Всеки електрон в жицата се мести съвсем малко; пътува тласъкът.']),
  mc('snail-speed', 'snail', ['How fast do electrons drift along a breadboard wire that feeds one LED?', 'Колко бързо напредват електроните в жица на макетна платка, която захранва един светодиод?'], ['About 1.5 centimetres an hour', 'Около 1,5 сантиметра на час'], [
    ['About 1.5 metres a second', 'Около 1,5 метра в секунда'],
    ['About 300 kilometres an hour', 'Около 300 километра в час'],
    ['Almost at the speed of light', 'Почти със скоростта на светлината'],
    ['Exactly as fast as sound', 'Точно колкото звука'],
  ], ['They zigzag wildly, but move forward far more slowly than a snail. Only the push is fast.', 'Те се мятат диво, но напредват много по-бавно от охлюв. Бърз е само тласъкът.']),
  mc('snail-strong', 'snail', ['If electrons crawl so slowly, how can a current be strong?', 'Щом електроните пълзят толкова бавно, как може токът да е силен?'], ['There are enormously many of them', 'Те са невероятно много'], [
    ['Each one is very heavy', 'Всеки от тях е много тежък'],
    ['They speed up inside the lamp', 'Ускоряват се в лампата'],
    ['They grow bigger as they move', 'Стават по-големи, докато се движат'],
    ['Protons move along with them', 'Заедно с тях се движат и протони'],
  ], ['A wide, slow river moves more water than a fast little stream.', 'Широката бавна река носи повече вода от бързото малко поточе.']),

  // ---------- The lemon battery ----------
  mc('pump-need', 'keep-going', ['What does it take to keep a current flowing?', 'Какво е нужно, за да не спира токът?'], ['Something that keeps moving electrons back', 'Нещо, което непрекъснато връща електроните'], [
    ['A wire that is longer than ten centimetres', 'Жица, която е по-дълга от десет сантиметра'],
    ['Two metal balls that are exactly equal', 'Две метални топки, които са точно еднакви'],
    ['A constant supply of brand-new electrons', 'Постоянен приток на съвсем нови електрони'],
    ['A wire without any plastic around it', 'Жица без никаква пластмаса около нея'],
  ], ['A battery is a pump: it takes electrons from the plus side and pushes them onto the minus side.', 'Батерията е помпа: взема електрони от плюса и ги бута към минуса.']),
  mc('lemon-parts', 'lemon', ['What do you push into a lemon to make a battery?', 'Какво забиваш в лимона, за да направиш батерия?'], ['A zinc-coated nail and a copper coin', 'Поцинкован пирон и медна монета'], [
    ['Two copper coins of the same size', 'Две еднакви медни монети'],
    ['Two zinc-coated nails side by side', 'Два поцинковани пирона един до друг'],
    ['A plastic straw and a copper coin', 'Пластмасова сламка и медна монета'],
    ['A wooden stick and a glass rod', 'Дървена клечка и стъклена пръчка'],
  ], ['It takes two different metals. With two equal ones neither side pushes harder, so nothing flows.', 'Нужни са два различни метала. С два еднакви никоя страна не тласка по-силно и нищо не тече.']),
  tf('lemon-touch', 'lemon', ['Inside the lemon, the nail and the coin must not touch.', 'В лимона пиронът и монетата не бива да се допират.'], ['Inside the lemon, the nail and the coin must touch each other.', 'В лимона пиронът и монетата трябва да се допират.'], ['If they touch, electrons cross right there and hardly any go through your wire.', 'Ако се допрат, електроните минават направо там и по жицата ти не тръгва почти нищо.']),
  mc('zinc-minus', 'zinc-gives', ['Which part of a lemon battery is the minus end?', 'Коя част от лимоновата батерия е минусът?'], ['The zinc-coated nail', 'Поцинкованият пирон'], [
    ['The copper coin', 'Медната монета'],
    ['The lemon peel', 'Кората на лимона'],
    ['The middle of the wire', 'Средата на жицата'],
    ['The lemon juice', 'Лимоновият сок'],
  ], ['Zinc atoms leave as positive ions and their electrons stay behind, so the nail becomes crowded.', 'Цинковите атоми си тръгват като положителни йони, а електроните им остават, затова на пирона става тясно.']),
  mc('zinc-two', 'zinc-gives', ['A zinc atom leaves the nail and floats into the juice. What does it leave behind?', 'Цинков атом напуска пирона и отплува в сока. Какво оставя след себе си?'], ['Two electrons', 'Два електрона'], [
    ['Two protons', 'Два протона'],
    ['One neutron', 'Един неутрон'],
    ['A copper ion', 'Меден йон'],
    ['Nothing at all', 'Съвсем нищо'],
  ], ['The atom becomes an ion with charge +2, and its two electrons go into the wire.', 'Атомът става йон със заряд +2, а двата му електрона тръгват по жицата.']),
  mc('juice-carry', 'juice', ['What carries charge through the lemon juice?', 'Какво пренася заряда през лимоновия сок?'], ['Ions', 'Йони'], [
    ['Free electrons', 'Свободни електрони'],
    ['Copper atoms', 'Медни атоми'],
    ['Light', 'Светлина'],
    ['Neutrons', 'Неутрони'],
  ], ['Electrons travel outside through the wire; ions travel inside through the juice.', 'Отвън по жицата пътуват електрони, а вътре през сока пътуват йони.']),
  mc('juice-bubbles', 'juice', ['Tiny bubbles form on the copper coin in the lemon. What are they?', 'По медната монета в лимона се появяват мехурчета. Какво са те?'], ['Hydrogen gas', 'Водород'], [
    ['Boiling juice', 'Врящ сок'],
    ['Electrons', 'Електрони'],
    ['Zinc vapour', 'Цинкови пари'],
    ['Plain air', 'Обикновен въздух'],
  ], ['Hydrogen ions in the juice take electrons from the coin and turn into gas.', 'Водородните йони от сока си взимат електрони от монетата и се превръщат в газ.']),
  mc('fuel-what', 'zinc-fuel', ['Where does the energy of a lemon battery come from?', 'Откъде идва енергията на лимоновата батерия?'], ['From the zinc that dissolves', 'От цинка, който се разтваря'], [
    ['From the sugar in the lemon', 'От захарта в лимона'],
    ['From sunlight stored in the peel', 'От слънчевата светлина в кората'],
    ['From the copper coin', 'От медната монета'],
    ['From the warmth of your hands', 'От топлината на ръцете ти'],
  ], ['The nail is slowly eaten away. The lemon only provides the juice.', 'Пиронът бавно се разяжда. Лимонът дава само сока.']),
  tf('fuel-eat', 'zinc-fuel', ['You shouldn’t eat a lemon that was used as a battery.', 'Лимон, използван като батерия, не бива да се яде.'], ['A lemon that was used as a battery is still good to eat.', 'Лимон, използван като батерия, спокойно може да се изяде.'], ['Zinc from the nail has dissolved into the juice.', 'В сока се е разтворил цинк от пирона.']),
  mc('potato-boil', 'potato', ['How can you get more power out of a potato battery?', 'Как да получиш повече мощност от картофена батерия?'], ['Boil the potato first', 'Първо свари картофа'], [
    ['Freeze the potato first', 'Първо замрази картофа'],
    ['Let the potato dry out', 'Остави картофа да изсъхне'],
    ['Use two equal nails', 'Използвай два еднакви пирона'],
    ['Paint the potato yellow', 'Боядисай картофа в жълто'],
  ], ['Boiling breaks down its insides, so ions pass more easily: up to ten times more power.', 'Варенето разрушава вътрешността му и йоните минават по-лесно: до десет пъти повече мощност.']),
  mc('potato-volts', 'potato', ['What decides the voltage of a fruit or vegetable battery?', 'От какво зависи напрежението на батерия от плод или зеленчук?'], ['Which two metals you use', 'От това кои два метала използваш'], [
    ['How big the vegetable is', 'От това колко голям е зеленчукът'],
    ['What colour the wire has', 'От това какъв цвят е жицата'],
    ['How sweet the fruit is', 'От това колко сладък е плодът'],
    ['How long the wire is', 'От това колко дълга е жицата'],
  ], ['Zinc and copper push with about 0.9 volts in a lemon, a potato or vinegar.', 'Цинкът и медта тласкат с около 0,9 волта и в лимон, и в картоф, и в оцет.']),
  mc('volta-secret', 'volta-again', ['What do Volta’s battery and a lemon battery have in common?', 'Какво е общото между батерията на Волта и лимоновата?'], ['Two different metals and something wet', 'Два различни метала и нещо мокро'], [
    ['Two pieces of amber and some wool', 'Две парчета кехлибар и малко вълна'],
    ['One metal wrapped in dry cardboard', 'Един метал, увит в сух картон'],
    ['A glass jar filled with electrons', 'Стъклен буркан, пълен с електрони'],
    ['A magnet and a very long wire', 'Магнит и много дълга жица'],
  ], ['Volta used zinc, copper and cardboard soaked in salt water. The lemon’s juice does the same job.', 'Волта използвал цинк, мед и картон, напоен със солена вода. Сокът на лимона върши същата работа.']),
  mc('one-weak', 'one-lemon', ['One lemon can’t charge a phone. What does it lack most?', 'Един лимон не може да зареди телефон. Какво му липсва най-много?'], ['Current', 'Ток'], [
    ['Colour', 'Цвят'],
    ['Weight', 'Тегло'],
    ['Protons', 'Протони'],
    ['Sweetness', 'Сладост'],
  ], ['Its push of 0.9 volts isn’t bad, but the current is less than a milliamp.', 'Тласъкът му от 0,9 волта не е лош, но токът е под един милиампер.']),
  mc('one-both', 'one-lemon', ['Voltage tells you how hard electrons are pushed. What does current tell you?', 'Напрежението казва колко силно са тласкани електроните. Какво казва токът?'], ['How many pass each second', 'Колко минават всяка секунда'], [
    ['How heavy each of them is', 'Колко тежи всеки от тях'],
    ['How long the wire is', 'Колко дълга е жицата'],
    ['How many the atom has', 'Колко има в атома'],
    ['How hot the battery is', 'Колко гореща е батерията'],
  ], ['Voltage is the push; current is the amount that flows. You need both.', 'Напрежението е тласъкът, а токът е количеството, което тече. Трябват ти и двете.']),
  mc('row-how', 'lemon-row', ['How do you join lemons so that their pushes add up?', 'Как да свържеш лимоните, така че тласъците им да се събират?'], ['The coin of one to the nail of the next', 'Монетата на единия с пирона на следващия'], [
    ['All the coins together, all the nails apart', 'Всички монети заедно, а пироните отделно'],
    ['The coin of each one to its own nail', 'Монетата на всеки с неговия собствен пирон'],
    ['No wires: just put them close together', 'Без жици: само ги сложи един до друг'],
    ['The nail of one to the nail of the next', 'Пирона на единия с пирона на следващия'],
  ], ['Plus to minus, one after another: each lemon adds about 0.9 volts.', 'Плюс към минус, един след друг: всеки лимон добавя около 0,9 волта.']),

  // ---------- To the breadboard ----------
  mc('cut-where', 'cut', ['You cut the wire after the lamp, not before it. What happens?', 'Прерязваш жицата след лампата, а не преди нея. Какво става?'], ['The lamp goes out at once', 'Лампата угасва веднага'], [
    ['The lamp stays on as before', 'Лампата свети както преди'],
    ['The lamp shines twice as bright', 'Лампата свети два пъти по-силно'],
    ['The lamp fades over an hour', 'Лампата гасне в продължение на час'],
    ['The electrons spill on the floor', 'Електроните се разливат по пода'],
  ], ['It doesn’t matter where you cut: if one electron can’t move, none of them can.', 'Няма значение къде режеш: ако един електрон не може да мръдне, не могат и останалите.']),
  mc('cut-switch', 'cut', ['What does a switch really do?', 'Какво всъщност прави ключът?'], ['It breaks and joins the path', 'Прекъсва и свързва пътя'], [
    ['It makes new electrons', 'Създава нови електрони'],
    ['It turns plus into minus', 'Превръща плюса в минус'],
    ['It stores light for later', 'Пази светлина за по-късно'],
    ['It cools the wire down', 'Охлажда жицата'],
  ], ['A closed circuit is a complete path; an open one is broken. A switch changes one into the other.', 'Затворената верига е цял път, а отворената е прекъсната. Ключът превръща едната в другата.']),
  mc('short-what', 'short', ['What is a short circuit?', 'Какво е късо съединение?'], ['A path with nothing to slow the electrons', 'Път, по който нищо не бави електроните'], [
    ['A circuit made with a very short lamp', 'Верига с много къса лампа'],
    ['A wire that was cut in two different places', 'Жица, прерязана на две различни места'],
    ['A battery that has run completely flat', 'Напълно изтощена батерия'],
    ['A circuit that works for a short time only', 'Верига, която работи само за кратко'],
  ], ['Far too many electrons rush through, and the wire and the battery get dangerously hot.', 'Минават твърде много електрони и жицата и батерията се нагорещяват опасно.']),
  tf('short-ok', 'short', ['Joining the two ends of a battery with just a wire is dangerous.', 'Опасно е да свържеш двата края на батерия само с жица.'], ['Joining the two ends of a battery with just a wire is a safe way to test it.', 'Безопасен начин да провериш батерия е да свържеш двата ѝ края само с жица.'], ['It is a short circuit: it can burn you or start a fire.', 'Това е късо съединение: може да те изгори или да предизвика пожар.']),
  mc('jumper-row', 'jumper', ['Two wires are pushed into the same row of five holes on a breadboard. Are they connected?', 'Две жици са забодени в един и същи ред от пет дупчици на макетната платка. Свързани ли са?'], ['Yes, by a metal clip underneath', 'Да, чрез метална щипка отдолу'], [
    ['No, they would have to touch', 'Не, трябва да се допират'],
    ['Only if they are the same colour', 'Само ако са с еднакъв цвят'],
    ['Only when the battery is flat', 'Само когато батерията е изтощена'],
    ['No, plastic keeps them apart', 'Не, пластмасата ги разделя'],
  ], ['Each row of five holes has a hidden metal clip that joins them.', 'Под всеки ред от пет дупчици има скрита метална щипка, която ги свързва.']),
  mc('jumper-one', 'jumper', ['In the 8-bit computer, what does a wire at 5 volts mean?', 'Какво означава жица на 5 волта в 8-битовия компютър?'], ['A 1', 'Единица (1)'], [
    ['A 0', 'Нула (0)'],
    ['A 5', 'Петица (5)'],
    ['An error', 'Грешка'],
    ['Eight bits', 'Осем бита'],
  ], ['5 volts means 1, and 0 volts means 0.', '5 волта означават 1, а 0 волта означават 0.']),
  mc('narrow-heat', 'narrow', ['What happens when electrons are forced through a thin wire of the wrong metal?', 'Какво става, когато електроните се провират през тънка жица от неподходящ метал?'], ['They bump into atoms and heat it', 'Блъскат се в атомите и я нагряват'], [
    ['They turn around and go back', 'Обръщат се и се връщат'],
    ['They become lighter and faster', 'Стават по-леки и по-бързи'],
    ['They freeze the wire solid', 'Замразяват жицата'],
    ['They change into protons', 'Превръщат се в протони'],
  ], ['That heat is what makes a light bulb glow and a toaster toast.', 'Заради тази топлина крушката свети, а тостерът пече.']),

  ...pictures({
    sea: ['Free electrons roaming through copper', 'Свободни електрони, които бродят из медта'],
    'stuck-home': ['Electrons that stay with their atoms', 'Електрони, които не напускат атомите си'],
    coat: ['A wire seen from its cut end', 'Жица, гледана в разрез'],
    lemon: ['A battery made from a lemon', 'Батерия, направена от лимон'],
    juice: ['Ions moving through juice', 'Йони, които се движат през сок'],
    'gray-wire': ['Silk compared with metal wire', 'Сравнение между коприна и метална жица'],
    even: ['Water levels becoming equal', 'Нива на водата, които се изравняват'],
    short: ['A battery in a short circuit', 'Батерия в късо съединение'],
    jumper: ['Jumper wires on a breadboard', 'Проводници върху макетна платка'],
    'lemon-row': ['Lemons lighting an LED', 'Лимони, които палят светодиод'],
  }),
];
