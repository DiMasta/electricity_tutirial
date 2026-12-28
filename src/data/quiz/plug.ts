// Quiz bank for Module 4, From power plant to plug. Every text is [English, Bulgarian].
import { int, loc, mc, options, pick, pictures, same, tf, timeline, type L, type Source } from './types';

const num = (x: number): L => [x.toLocaleString('en-US'), x < 10000 ? `${x}`.replace('.', ',') : `${x}`.replace(/\B(?=(\d{3})+$)/g, '\u00a0')];

/** Volts times amps, with everyday numbers. */
const power: Source = {
  id: 'gen-watts',
  card: 'watts',
  kind: 'generated',
  make: () => {
    const v = pick([5, 9, 12, 20]);
    const a = int(2, 6);
    const w = (x: number): L => [`${x} watts`, `${x} вата`];
    const wrong = [...new Set([v + a, v, v * (a + 2), v * a * 10])].filter((x) => x !== v * a).map(w);
    return {
      id: 'gen-watts',
      card: 'watts',
      q: loc([`An appliance works at ${v} volts and draws ${a} amps. What is its power?`, `Уред работи на ${v} волта и черпи ${a} ампера. Каква е мощността му?`]),
      options: options(w(v * a), wrong),
      why: loc([`Push × amount: ${v} × ${a} = ${v * a} watts.`, `Тласък × количество: ${v} × ${a} = ${v * a} вата.`]),
    };
  },
};

/** Heat grows with the square of the current. */
const loss: Source = {
  id: 'gen-loss',
  card: 'wire-loss',
  kind: 'generated',
  make: () => {
    const n = pick([2, 3, 4, 5]);
    const times = (x: number): L => [`${x} times more`, `${x} пъти повече`];
    return {
      id: 'gen-loss',
      card: 'wire-loss',
      q: loc([`The current in a wire becomes ${n} times bigger. How much more heat does the wire lose?`, `Токът в една жица става ${n} пъти по-голям. Колко повече топлина губи жицата?`]),
      options: options(times(n * n), [times(n === 2 ? 3 : n), times(n * n * 2), ['Just as much as before', 'Точно колкото преди']]),
      why: loc([`The heat grows with the square of the current: ${n} × ${n} = ${n * n}.`, `Топлината расте с квадрата на тока: ${n} × ${n} = ${n * n}.`]),
    };
  },
};

/** Turns ratio of a transformer. */
const turns: Source = {
  id: 'gen-turns',
  card: 'transformer',
  kind: 'generated',
  make: () => {
    const k = pick([2, 5, 10]);
    const up = Math.random() < 0.5;
    const v = pick([100, 200, 500]);
    const volts = (x: number): L => [`${num(x)[0]} volts`, `${num(x)[1]} волта`];
    const right = up ? v * k : v / k;
    return {
      id: 'gen-turns',
      card: 'transformer',
      q: loc([
        `A transformer gets ${v} volts. Its second coil has ${k} times ${up ? 'more' : 'fewer'} turns than the first. What comes out?`,
        `Трансформатор получава ${v} волта. Втората му бобина има ${k} пъти ${up ? 'повече' : 'по-малко'} навивки от първата. Какво излиза?`,
      ]),
      options: options(volts(right), [volts(up ? v / k : v * k), volts(v), volts(v + k)]),
      why: loc([`The voltage changes as the turns do: ${v} ${up ? '×' : '÷'} ${k} = ${num(right)[0]} volts.`, `Напрежението се променя като навивките: ${v} ${up ? '×' : ':'} ${k} = ${num(right)[1]} волта.`]),
    };
  },
};

export const plugQuiz: Source[] = [
  power,
  loss,
  turns,
  timeline([
    { card: 'oersted', year: 1820, label: ['A current turns a compass needle', 'Ток завърта стрелка на компас'] },
    { card: 'faraday', year: 1831, label: ['A moving magnet makes current', 'Движещ се магнит прави ток'] },
    { card: 'currents-war', year: 1882, label: ['Edison’s New York power station', 'Централата на Едисон в Ню Йорк'] },
    { card: 'hydro', year: 1906, label: ['The water power plant for Gabrovo', 'Водната централа за Габрово'] },
    { card: 'steam', year: 1974, label: ['The Kozloduy nuclear plant starts', 'Заработва АЕЦ „Козлодуй“'] },
  ], 5),

  // ---------- Electrons carry, energy travels ----------
  mc('switch-why', 'switch-q', ['Why can’t the electrons in your lamp have just come from the power plant?', 'Защо електроните в лампата ти не може току-що да са дошли от централата?'], ['They move far too slowly', 'Движат се твърде бавно'], [
    ['They are too heavy for the wires', 'Твърде тежки са за жиците'],
    ['The wires there are hollow inside', 'Жиците там са кухи отвътре'],
    ['Power plants don’t have electrons', 'В централите няма електрони'],
    ['They would freeze on the way', 'Биха замръзнали по пътя'],
  ], ['At 1.5 centimetres an hour, 200 kilometres would take them over a thousand years.', 'С 1,5 сантиметра на час за 200 километра биха им трябвали над хиляда години.']),
  mc('chain-links', 'bike-chain', ['If a circuit is like a bicycle chain, what are the links of the chain?', 'Ако електрическата верига е като верига на велосипед, какво са брънките?'], ['The electrons', 'Електроните'], [
    ['The batteries', 'Батериите'],
    ['The volts', 'Волтовете'],
    ['The lamps', 'Лампите'],
    ['The energy', 'Енергията'],
  ], ['The links go round and round, while the energy goes from the pedals (battery) to the wheel (lamp).', 'Брънките обикалят в кръг, а енергията отива от педалите (батерията) към колелото (лампата).']),
  mc('chain-travel', 'bike-chain', ['What really travels from the power plant to your home?', 'Какво всъщност пътува от централата до дома ти?'], ['Energy', 'Енергия'], [
    ['Electrons', 'Електрони'],
    ['Protons', 'Протони'],
    ['Copper', 'Мед'],
    ['Hot air', 'Горещ въздух'],
  ], ['The electrons only pass the push on to their neighbours, like the links of a chain.', 'Електроните само предават тласъка на съседите си, като брънките на верига.']),
  tf('used-same', 'not-used-up', ['As many electrons come out of a lamp as go into it.', 'От лампата излизат толкова електрони, колкото влизат.'], ['A lamp uses up some of the electrons that go into it.', 'Лампата изразходва част от електроните, които влизат в нея.'], ['A lamp takes their energy, not the electrons themselves.', 'Лампата взема енергията им, а не самите електрони.']),
  mc('used-bill', 'not-used-up', ['What do you pay for in your electricity bill?', 'За какво плащаш в сметката си за ток?'], ['The work of moving electrons', 'За работата по движението на електроните'], [
    ['The electrons you have used up', 'За електроните, които си изразходвал'],
    ['The copper worn off the wires', 'За медта, изтрита от жиците'],
    ['The protons sent to your home', 'За протоните, изпратени до дома ти'],
  ], ['The electrons were in your wires all along. You pay for the energy that pushes them.', 'Електроните са си били в жиците ти. Плащаш за енергията, която ги тласка.']),
  mc('watts-what', 'watts', ['Two things decide the power of an appliance: the push and…', 'Мощността на един уред зависи от две неща: тласъка и…'], ['how many electrons flow', 'това колко електрони текат'], [
    ['how long its cable is', 'дължината на кабела му'],
    ['how heavy its plug is', 'теглото на щепсела му'],
    ['what colour its wires are', 'цвета на жиците му'],
    ['how old the appliance is', 'възрастта на уреда'],
  ], ['Volts × amps = watts, like the height of a waterfall and the amount of its water.', 'Волтове × ампери = ватове, както височината на водопада и количеството вода.']),

  // ---------- Batteries ----------
  mc('dc-means', 'dc', ['What does “direct current” (DC) mean?', 'Какво значи „постоянен ток“ (DC)?'], ['Electrons always go the same way', 'Електроните вървят винаги в една посока'], [
    ['Electrons rock forward and back', 'Електроните се люлеят напред-назад'],
    ['Electrons come straight from the plant', 'Електроните идват направо от централата'],
    ['Electrons stand still inside the wire', 'Електроните стоят неподвижно в жицата'],
    ['Electrons jump through the air', 'Електроните прескачат през въздуха'],
  ], ['Batteries give direct current: from minus, round the loop, to plus.', 'Батериите дават постоянен ток: от минуса, по кръга, до плюса.']),
  tf('dc-breadboard', 'dc', ['A breadboard computer runs on direct current.', 'Компютърът на макетна платка работи с постоянен ток.'], ['A breadboard computer runs on alternating current.', 'Компютърът на макетна платка работи с променлив ток.'], ['Chips need a steady push that is always in the same direction.', 'Чиповете имат нужда от равномерен тласък, винаги в една посока.']),
  mc('flat-gone', 'flat', ['What has a flat battery run out of?', 'Какво е свършило в изтощената батерия?'], ['Chemicals that push', 'Химикалите, които тласкат'], [
    ['Electrons that flow', 'Електроните, които текат'],
    ['Protons in its atoms', 'Протоните в атомите ѝ'],
    ['Air in its metal case', 'Въздухът в кутийката ѝ'],
    ['Magnetism in its poles', 'Магнетизмът в полюсите ѝ'],
  ], ['For every electron that leaves at the minus end, another comes in at the plus end. Only the fuel is used up.', 'За всеки електрон, който излиза от минуса, друг влиза в плюса. Свършва само горивото.']),
  mc('charge-back', 'recharge', ['What does a charger do to a phone battery?', 'Какво прави зарядното с батерията на телефона?'], ['Pushes electrons backwards', 'Тласка електроните обратно'], [
    ['Fills it with new electrons', 'Пълни я с нови електрони'],
    ['Pours fresh acid into it', 'Налива в нея прясна киселина'],
    ['Warms it up until it works', 'Топли я, докато проработи'],
    ['Takes the old protons out', 'Изважда старите протони'],
  ], ['The current runs the other way and turns the chemicals back into fuel.', 'Токът тече в обратната посока и превръща химикалите отново в гориво.']),
  mc('aa-boil', 'aa-mountain', ['About how many AA batteries would it take to boil a litre of water?', 'Приблизително колко батерии АА трябват, за да заври литър вода?'], ['About 30', 'Около 30'], [
    ['Just 1', 'Само 1'],
    ['About 3', 'Около 3'],
    ['About 3,000', 'Около 3000'],
    ['A million', 'Един милион'],
  ], ['One AA holds about 3 watt-hours, and boiling a litre takes about 100.', 'Една АА съхранява около 3 ватчаса, а за да заври литър вода, трябват около 100.']),

  // ---------- Magnets ----------
  mc('oersted-saw', 'oersted', ['What did Ørsted see when he switched on a current near a compass?', 'Какво видял Оерстед, когато пуснал ток край компас?'], ['The needle turned', 'Стрелката се завъртяла'], [
    ['The needle melted', 'Стрелката се стопила'],
    ['The glass cracked', 'Стъклото се спукало'],
    ['Sparks flew out of it', 'От него изскочили искри'],
    ['The wire turned green', 'Жицата позеленяла'],
  ], ['Moving electrons turn a wire into a magnet.', 'Движещите се електрони превръщат жицата в магнит.']),
  mc('faraday-how', 'faraday', ['How did Faraday get a current from a magnet and a coil?', 'Как Фарадей получил ток от магнит и бобина?'], ['He moved the magnet', 'Движел магнита'], [
    ['He heated the magnet', 'Нагрял магнита'],
    ['He painted the coil', 'Боядисал бобината'],
    ['He broke the magnet', 'Счупил магнита'],
    ['He wet the coil', 'Намокрил бобината'],
  ], ['A magnet lying still does nothing. Only a moving one pushes the electrons.', 'Неподвижният магнит не прави нищо. Само движещият се тласка електроните.']),
  tf('faraday-still', 'faraday', ['A magnet lying still in a coil makes no current.', 'Магнит, който лежи неподвижно в бобина, не създава ток.'], ['A magnet lying still in a coil makes current for ever.', 'Магнит, който лежи неподвижно в бобина, създава ток вечно.'], ['Only movement can push the electrons. That is why power plants spin their magnets.', 'Само движението тласка електроните. Затова централите въртят магнитите си.']),
  mc('gen-what', 'generator', ['What is a generator?', 'Какво е генератор?'], ['A magnet spinning next to coils', 'Магнит, който се върти до бобини'], [
    ['A tank full of spare electrons', 'Резервоар, пълен с електрони'],
    ['A very large lemon battery', 'Много голяма лимонова батерия'],
    ['A wire heated by a strong fire', 'Жица, нагрята от силен огън'],
    ['A box that stores lightning', 'Кутия, която съхранява мълнии'],
  ], ['Each end of the magnet pushes the electrons in the coil as it sweeps past.', 'Всеки край на магнита тласка електроните в бобината, докато минава покрай нея.']),
  mc('ac-times', 'ac', ['How often do the electrons in a European socket rock forward and back?', 'Колко често се люлеят напред-назад електроните в европейския контакт?'], ['50 times a second', '50 пъти в секунда'], [
    ['Once a second', 'Веднъж в секунда'],
    ['50 times an hour', '50 пъти в час'],
    ['230 times a second', '230 пъти в секунда'],
    ['A million times a second', 'Милион пъти в секунда'],
  ], ['That is 50 hertz. The 230 is the number of volts.', 'Това са 50 херца. 230 е броят на волтовете.']),
  mc('ac-name', 'ac', ['What do we call current that changes direction all the time?', 'Как се нарича токът, който непрекъснато сменя посоката си?'], ['Alternating current', 'Променлив ток'], [
    ['Direct current', 'Постоянен ток'],
    ['Short circuit', 'Късо съединение'],
    ['Static electricity', 'Статично електричество'],
    ['Open circuit', 'Отворена верига'],
  ], ['Its short name is AC. The two ends of the spinning magnet push in turn.', 'Съкращението му е AC. Двата края на въртящия се магнит тласкат поред.']),
  mc('wiggle-far', 'wiggle', ['How far does an electron in the wire to an LED lamp move with each swing?', 'Колко далеч стига един електрон в жицата към LED лампата при всяко люлеене?'], ['Past about 100 atoms', 'Покрай около 100 атома'], [
    ['To the switch and back again', 'До ключа и обратно'],
    ['Once round the whole house', 'Веднъж около цялата къща'],
    ['All the way to the plant', 'Чак до централата'],
    ['About as far as one step', 'Приблизително една крачка'],
  ], ['It is thousands of times less than the width of a hair.', 'Това е хиляди пъти по-малко от дебелината на косъм.']),
  mc('saw-why', 'saw', ['A saw only moves back and forth. What does that show us about alternating current?', 'Трионът само се движи напред-назад. Какво ни показва това за променливия ток?'], ['Rocking can carry energy too', 'И люлеенето може да пренася енергия'], [
    ['Electrons have sharp teeth', 'Електроните имат остри зъби'],
    ['Current can only cut wood', 'Токът може само да реже дърво'],
    ['Wires wear out very quickly', 'Жиците се износват много бързо'],
    ['Energy also goes back again', 'Енергията също се връща обратно'],
  ], ['The blade goes nowhere, but the energy goes one way: from the arms to the wood.', 'Острието не отива никъде, но енергията върви в една посока: от ръцете към дървото.']),

  // ---------- Power plants ----------
  mc('turbine-same', 'turbine', ['What do coal, nuclear, water and wind power plants have in common?', 'Какво е общото между централите на въглища, ядрените, водните и вятърните?'], ['They all spin a magnet', 'Всички въртят магнит'], [
    ['They all burn something', 'Всички горят нещо'],
    ['They all boil water', 'Всички кипват вода'],
    ['They all need a river', 'На всички им трябва река'],
    ['They all store electrons', 'Всички складират електрони'],
  ], ['The differences are in what turns the wheel: steam, water, wind or hot gas.', 'Разликата е в това какво върти колелото: пара, вода, вятър или горещ газ.']),
  mc('steam-nuclear', 'steam', ['What turns the turbine in a nuclear power plant?', 'Какво върти турбината в ядрената централа?'], ['Steam from boiling water', 'Пара от кипяща вода'], [
    ['Uranium atoms hitting it', 'Уранови атоми, които я удрят'],
    ['A large electric motor', 'Голям електромотор'],
    ['Wind from the towers', 'Вятър от кулите'],
    ['Electrons from uranium', 'Електрони от урана'],
  ], ['Splitting uranium only gives the heat. After that it is a giant kettle.', 'Разцепването на урана дава само топлината. Нататък е гигантски чайник.']),
  mc('hydro-sun', 'hydro', ['Where does the energy of falling water come from in the end?', 'Откъде всъщност идва енергията на падащата вода?'], ['From the Sun', 'От Слънцето'], [
    ['From the Moon', 'От Луната'],
    ['From the fish', 'От рибите'],
    ['From the dam wall', 'От язовирната стена'],
    ['From the turbine', 'От турбината'],
  ], ['The Sun lifts water into the clouds, and it falls as rain high in the mountains.', 'Слънцето вдига водата в облаците и тя пада като дъжд високо в планините.']),
  mc('solar-diff', 'solar', ['Why are solar panels different from other power plants?', 'По какво слънчевите панели се различават от другите централи?'], ['Nothing in them spins', 'В тях нищо не се върти'], [
    ['They need no light', 'Не им трябва светлина'],
    ['They boil the most water', 'Кипват най-много вода'],
    ['They work only at night', 'Работят само нощем'],
    ['They use giant magnets', 'Използват гигантски магнити'],
  ], ['Light itself knocks electrons loose in the silicon and gives direct current.', 'Самата светлина избива електрони в силиция и дава постоянен ток.']),
  tf('now-store', 'right-now', ['Electricity has to be made at the very moment it is used.', 'Електричеството трябва да се произвежда точно когато се използва.'], ['Power lines store enough electricity for several days.', 'Електропроводите съхраняват ток за няколко дни.'], ['The wires store none. Spare energy has to be kept in batteries or in water pumped uphill.', 'Жиците не съхраняват нищо. Излишната енергия се пази в батерии или като вода, изпомпана нагоре.']),
  mc('now-chaira', 'right-now', ['What is the Chaira plant in the Rila mountains for?', 'За какво служи ПАВЕЦ „Чаира“ в Рила?'], ['Saving energy by pumping water uphill', 'Пази енергия, като изпомпва вода нагоре'], [
    ['Splitting uranium to heat the water', 'Разцепва уран, за да топли вода'],
    ['Cooling the pylons in hot summers', 'Охлажда стълбовете през лятото'],
    ['Turning sunlight into fresh water', 'Превръща слънчевата светлина във вода'],
  ], ['When power is needed, the water falls again and spins the generators.', 'Когато потрябва ток, водата пада отново и върти генераторите.']),

  // ---------- The road ----------
  mc('volt-why', 'high-volt', ['Why do big power lines use such high voltage?', 'Защо големите електропроводи работят с толкова високо напрежение?'], ['Less energy is lost as heat', 'Губи се по-малко енергия като топлина'], [
    ['Birds stay away from them', 'Птиците стоят далеч от тях'],
    ['Electrons get there sooner', 'Електроните пристигат по-скоро'],
    ['High voltage is safer to touch', 'Високото напрежение е по-безопасно'],
    ['The wires can be painted', 'Жиците могат да се боядисат'],
  ], ['With a stronger push you need less current for the same power, and less current makes less heat.', 'При по-силен тласък за същата мощност трябва по-малко ток, а той прави по-малко топлина.']),
  mc('volt-ten', 'high-volt', ['The voltage is raised 10 times and the power stays the same. What happens to the current?', 'Напрежението се вдига 10 пъти, а мощността е същата. Какво става с тока?'], ['It becomes 10 times smaller', 'Става 10 пъти по-малък'], [
    ['It becomes 10 times bigger', 'Става 10 пъти по-голям'],
    ['It stays exactly the same', 'Остава точно същият'],
    ['It starts to flow backwards', 'Потича в обратната посока'],
  ], ['Push × amount must stay the same. And the heat in the wires becomes 100 times smaller.', 'Тласък × количество трябва да остане същото. А топлината в жиците става 100 пъти по-малка.']),
  tf('trafo-cross', 'transformer', ['No electrons pass from one coil of a transformer to the other.', 'От едната бобина на трансформатора към другата не минават електрони.'], ['Electrons jump from one coil of a transformer to the other.', 'Електроните прескачат от едната бобина на трансформатора в другата.'], ['The coils don’t touch. Only the changing magnet in the core joins them.', 'Бобините не се допират. Свързва ги само променящият се магнит в сърцевината.']),
  mc('war-won', 'currents-war', ['Why did alternating current win the “war of the currents”?', 'Защо променливият ток спечелил „войната на токовете“?'], ['Transformers could send it far', 'Трансформаторите го пращали надалеч'], [
    ['It was much safer to touch', 'Бил много по-безопасен при допир'],
    ['Edison liked it much better', 'Едисон го харесвал повече'],
    ['It needed no wires at all', 'Изобщо не му трябвали жици'],
    ['It made lamps shine blue', 'От него лампите светели в синьо'],
  ], ['Transformers need a push that changes, so they work with AC but not with steady DC.', 'На трансформаторите им трябва променящ се тласък, затова работят с променлив, но не и с постоянен ток.']),
  mc('grid-from', 'grid-map', ['Where does the electricity in your home come from?', 'Откъде идва електричеството у дома ти?'], ['From hundreds of plants together', 'От стотици централи заедно'], [
    ['Only from the nearest plant', 'Само от най-близката централа'],
    ['From a tank under the street', 'От резервоар под улицата'],
    ['Only from plants in your city', 'Само от централите в твоя град'],
    ['From lightning, caught in summer', 'От мълнии, уловени през лятото'],
  ], ['Plants from Portugal to Turkey are joined in one grid and push in the same rhythm.', 'Централи от Португалия до Турция са свързани в една мрежа и тласкат в един ритъм.']),
  mc('step-box', 'step-down', ['What is in the humming metal box or small building near your home?', 'Какво има в бръмчащата метална кутия или малката постройка край дома ти?'], ['A transformer', 'Трансформатор'], [
    ['A generator', 'Генератор'],
    ['A big battery', 'Голяма батерия'],
    ['Spare electrons', 'Резервни електрони'],
    ['A steam engine', 'Парна машина'],
  ], ['It takes the last step: from about 20,000 volts down to the 230 in your socket.', 'Той прави последната стъпка: от около 20 000 волта до 230-те в контакта ти.']),

  // ---------- At home ----------
  mc('breaker-job', 'breaker', ['When does a breaker switch off?', 'Кога изключва предпазителят?'], ['When too much current flows', 'Когато тече твърде много ток'], [
    ['When the lamps are too dim', 'Когато лампите светят слабо'],
    ['When nobody is at home', 'Когато вкъщи няма никого'],
    ['When the bill isn’t paid', 'Когато сметката не е платена'],
    ['When the sun is shining', 'Когато грее слънце'],
  ], ['Otherwise the wires in the wall could get so hot that they catch fire.', 'Иначе жиците в стената могат да се нагреят толкова, че да се запалят.']),
  mc('breaker-rcd', 'breaker', ['How does a residual current device notice that somebody is getting a shock?', 'Как дефектнотоковата защита разбира, че някого го удря ток?'], ['Fewer electrons come back than go out', 'Връщат се по-малко електрони, отколкото излизат'], [
    ['It hears the person shouting for help', 'Чува, че човекът вика за помощ'],
    ['The lamps in the room change colour', 'Лампите в стаята сменят цвета си'],
    ['The socket becomes heavier than before', 'Контактът става по-тежък отпреди'],
  ], ['The missing ones must be leaking somewhere, so it cuts the power in a few hundredths of a second.', 'Липсващите изтичат някъде, затова тя спира тока за няколко стотни от секундата.']),
  tf('socket-safe', 'socket', ['Experiments should be done with batteries or 5 volts, never with a socket.', 'Опити се правят с батерии или 5 волта, никога с контакт.'], ['A socket is a safe place for small experiments.', 'Контактът е безопасно място за малки опити.'], ['230 volts can stop a heart. Only a plug belongs in a socket.', '230 волта могат да спрат сърцето. В контакта влиза само щепсел.']),
  mc('socket-volts', 'socket', ['How many volts are there in a Bulgarian wall socket?', 'Колко волта има в българския контакт?'], same('230'), [same('5'), same('50'), ['1.5', '1,5'], ['20,000', '20 000']], ['230 volts, rocking at 50 hertz. The breadboard computer needs only 5.', '230 волта, които се люлеят с 50 херца. На компютъра на макетна платка му стигат 5.']),

  // ---------- Appliances ----------
  mc('kettle-heat', 'kettle', ['Where does the heat in a kettle come from?', 'Откъде идва топлината в каната за вода?'], ['Electrons bumping into atoms', 'Електрони, които се блъскат в атоми'], [
    ['Electrons that catch fire', 'Електрони, които се запалват'],
    ['Hot water from the plant', 'Топла вода от централата'],
    ['Warm air from the socket', 'Топъл въздух от контакта'],
    ['A small flame underneath', 'Малък пламък отдолу'],
  ], ['Shaking atoms are what we call heat. A toaster, an oven and an old light bulb work the same way.', 'Разтърсените атоми са онова, което наричаме топлина. Така работят и тостерът, и фурната, и старата крушка.']),
  mc('led-light', 'led-lamp', ['How does an LED make light?', 'Как свети светодиодът?'], ['Electrons fall down a tiny step', 'Електроните падат от мъничко стъпало'], [
    ['Its wire gets hot until it glows', 'Жичката му се нажежава'],
    ['A tiny flame burns inside it', 'В него гори мъничък пламък'],
    ['It stores daylight for the night', 'Пази дневна светлина за нощта'],
    ['Its glass is rubbed by electrons', 'Електроните търкат стъклото му'],
  ], ['The difference in energy comes out as light, and the size of the step sets the colour.', 'Разликата в енергията излиза като светлина, а височината на стъпалото определя цвета.']),
  mc('motor-back', 'motor', ['A motor is really…', 'Моторът всъщност е…'], ['a generator running backwards', 'генератор, който работи наобратно'], [
    ['a battery that can be turned', 'батерия, която може да се върти'],
    ['a transformer without any iron', 'трансформатор без желязо'],
    ['a lamp that gives no light', 'лампа, която не свети'],
  ], ['A generator turns spinning into current. A motor turns current into spinning.', 'Генераторът превръща въртенето в ток. Моторът превръща тока във въртене.']),
  mc('adapter-job', 'adapter', ['What does a phone charger do with the electricity from the socket?', 'Какво прави зарядното с електричеството от контакта?'], ['Makes it weaker and one-way', 'Намалява го и го прави еднопосочно'], [
    ['Makes it stronger and faster', 'Прави го по-силно и по-бързо'],
    ['Adds extra electrons to it', 'Добавя към него още електрони'],
    ['Turns it into heat and light', 'Превръща го в топлина и светлина'],
    ['Stores it for the next month', 'Складира го за следващия месец'],
  ], ['From 230 volts back and forth it makes a steady 5 volts in one direction.', 'От 230 волта напред-назад прави равномерни 5 волта в една посока.']),
  mc('adapter-diode', 'adapter', ['Which part lets electrons through in one direction only?', 'Кой елемент пропуска електроните само в едната посока?'], ['The diode', 'Диодът'], [
    ['The transformer', 'Трансформаторът'],
    ['The capacitor', 'Кондензаторът'],
    ['The copper wire', 'Медната жица'],
    ['The breaker', 'Предпазителят'],
  ], ['A diode is a one-way gate. The LEDs on your breadboard are diodes that give light.', 'Диодът е еднопосочна врата. Светодиодите на макетната ти платка са диоди, които светят.']),
  mc('pc-does', 'pc-5v', ['What does a computer do with electrons?', 'Какво прави компютърът с електроните?'], ['It steers them', 'Насочва ги'], [
    ['It burns them', 'Изгаря ги'],
    ['It makes them', 'Създава ги'],
    ['It counts protons', 'Брои протоните им'],
    ['It cools them', 'Охлажда ги'],
  ], ['It opens and closes paths for them, thousands of times a second. None is used up.', 'Отваря и затваря пътища за тях хиляди пъти в секунда. Нито един не се изразходва.']),
  mc('way-stay', 'whole-way', ['Water falls in the mountains and an LED lights up on your desk. Where were its electrons before?', 'В планината пада вода, а на бюрото ти свети светодиод. Къде са били електроните му преди това?'], ['Right there, in your own wires', 'На място, в твоите жици'], [
    ['High up in the reservoir', 'Високо горе в язовира'],
    ['Inside the spinning magnet', 'Във въртящия се магнит'],
    ['On the tallest of the pylons', 'На най-високия стълб'],
    ['In the clouds over the dam', 'В облаците над язовира'],
  ], ['Energy travels, electrons stay home.', 'Енергията пътува, а електроните си стоят у дома.']),

  ...pictures({
    'bike-chain': ['A chain carrying energy', 'Верига, която пренася енергия'],
    faraday: ['A magnet moving in a coil', 'Магнит, който се движи в бобина'],
    oersted: ['A current turning a compass', 'Ток, който завърта компас'],
    ac: ['Alternating current', 'Променлив ток'],
    dc: ['Direct current from a battery', 'Постоянен ток от батерия'],
    hydro: ['A water power plant', 'Водна електроцентрала'],
    solar: ['Light hitting a solar panel', 'Светлина, която удря слънчев панел'],
    transformer: ['A transformer with two coils', 'Трансформатор с две бобини'],
    'step-down': ['Voltage lowered step by step', 'Напрежение, което намалява на стъпки'],
    'led-lamp': ['An electron giving off light', 'Електрон, който излъчва светлина'],
    motor: ['An electric motor', 'Електромотор'],
    adapter: ['The inside of a charger', 'Вътрешността на зарядно'],
  }),
];
