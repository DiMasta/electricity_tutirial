// Module 3: the copper wire. Why metal lets electrons through, how copper was chosen and is made, what a wire does between charged things,
// and how a lemon keeps the flow going. Diagrams with the same names are in src/components/diagrams/wire.tsx.
// English text lives here; Bulgarian text lives in wire.bg.ts under the same ids.
import type { Card } from './prologue';

export const wireCards: Card[] = [
  // ---------- Why copper ----------
  {
    id: 'road',
    emoji: '🧵',
    front: 'A copper wire is a road built for electrons.',
    back: 'In the last module electrons hopped from wool to amber, jumped through the air as sparks and were pushed around a loop by a battery. Hopping and jumping are clumsy ways to travel. A wire gives electrons a smooth path from one place to another. Every electrical thing you own, from a torch to a computer, is full of these roads.',
  },
  {
    id: 'copper-atom',
    emoji: '🟤',
    front: 'A copper atom has 29 electrons, and the outermost one is hardly held at all.',
    back: 'Copper’s electrons sit in layers of 2, 8, 18 and 1. That last one is alone on the outside, far from the nucleus and shielded by the 28 electrons beneath it. In a single atom it still belongs to its nucleus. But pack copper atoms side by side, and it takes no effort at all for it to wander off to the neighbours.',
  },
  {
    id: 'sea',
    emoji: '🌊',
    front: 'In a piece of copper, those loose electrons belong to nobody: they roam through the whole metal like a sea.',
    back: 'Every copper atom gives about one electron to the crowd and stays behind as a positive ion, fixed in its place. The free electrons fly around between the ions in all directions. The metal as a whole is still neutral: there is one roaming minus for every plus. This shared sea is also what makes copper shiny, bendable and quick to warm up in your hand.',
  },
  {
    id: 'stuck-home',
    emoji: '🏠',
    front: 'In amber and plastic, every electron stays home with its own atoms, so charge can’t travel.',
    back: 'Here the outer electrons are locked into the bonds that hold the atoms together, and it takes a lot of energy to pull one free. You can still rub extra electrons onto the surface, but they stay exactly where they landed. That is why rubbed amber holds its charge for a while: the electrons have no road to leave by.',
  },
  {
    id: 'conductors',
    emoji: '🚦',
    front: 'Materials that let electrons through are called conductors; materials that block them are called insulators.',
    back: 'The difference is gigantic: copper conducts more than a billion billion times better than plastic. Few things in nature differ by so much. All metals conduct. Salty water conducts too, and so does your body, which is why you can get a shock. Between the two groups are a few materials that can be switched from one to the other: semiconductors, such as silicon, which chips are made of.',
  },
  {
    id: 'gray-wire',
    emoji: '🪡',
    year: '1729',
    front: 'Stephen Gray discovered this by accident, when his silk threads snapped and he used metal wire instead.',
    back: 'Gray and his friend Granville Wheler were sending electricity along a long string hung on thin silk threads. Under the weight the silk broke, so they hung the string on brass wire that was just as thin. Suddenly nothing reached the far end: the electricity was escaping through the brass. So thickness didn’t matter, the material did. John Desaguliers later gave the two kinds their names: conductors and insulators.',
  },
  {
    id: 'davy',
    emoji: '🏁',
    year: '1821',
    front: 'Humphry Davy raced electricity through wires of different metals: silver came first, copper right behind it.',
    back: 'After Gray, everyone knew that metals conduct. But which one is best? With Volta’s battery there was at last a steady current to test them with. Davy compared wires of silver, copper, gold, iron and other metals, and found big differences: iron did far worse than copper. He also saw that a longer wire carries less, and that a hot wire conducts worse than a cold one. That is how copper became the metal for wires.',
  },
  {
    id: 'podium',
    emoji: '🥈',
    front: 'Copper is only the second-best conductor: silver beats it, but silver costs far too much for wires.',
    back: 'Silver conducts about 6% better than copper and costs many times more. Gold comes third, and it is used where corrosion would be a problem, such as thin coatings on plugs and connectors, because it never tarnishes. Aluminium is fourth, but so light and cheap that the big power lines between pylons are made of it. For nearly everything else, copper wins.',
  },
  {
    id: 'telegraph',
    emoji: '📨',
    year: '1844',
    front: 'Copper wire got its first big job in the telegraph: in 1844 it carried a message 60 kilometres in an instant.',
    back: 'Samuel Morse first tried to bury the wire between Washington and Baltimore, but the buried line failed. So he hung copper wire on wooden poles, and on 24 May 1844 sent “What hath God wrought” in dots and dashes. There was one problem: soft copper stretches and sags under its own weight. Many later lines used iron instead, which is stronger but conducts about six times worse. In 1877 a way was found to make copper wire hard, and it took over again.',
  },
  {
    id: 'purity',
    emoji: '🔬',
    year: '1857',
    front: 'While a cable was being laid under the Atlantic, William Thomson found that a pinch of dirt can ruin copper.',
    back: 'Some pieces of the cable’s copper wire conducted far worse than others, though they all looked the same. Thomson, later known as Lord Kelvin, traced it to tiny amounts of other metals left over from the ore: they could cost 30 or 40 per cent of the current. Foreign atoms are like stones on a smooth road, and electrons bump into them. Since then, copper for wires has to be extremely pure.',
  },

  // ---------- From rock to wire ----------
  {
    id: 'nugget',
    emoji: '🪨',
    front: 'The first copper was simply picked up from the ground, about 10,000 years ago, and hammered into beads.',
    back: 'Copper is one of the few metals that can be found as pure metal in nature, in reddish lumps. People in what is now Turkey noticed that these “stones” didn’t break when they were hit: they bent. So they hammered them into beads, hooks and needles. Copper bends so well for the same reason that it conducts: its shared sea of electrons holds the atoms together even when they slide past each other.',
  },
  {
    id: 'green-stone',
    emoji: '🔥',
    front: 'About 7,000 years ago, people in the Balkans found out how to turn green stone into copper with fire.',
    back: 'The green stone is malachite: copper bound to oxygen and carbon. In a very hot charcoal fire the carbon pulls the oxygen away, and shiny drops of copper run out. The oldest known traces of this were found at Belovode in Serbia. One of Europe’s oldest copper mines is in Bulgaria: Ai Bunar near Stara Zagora, where miners dug out green ore with deer antlers more than 6,000 years ago.',
  },
  {
    id: 'ore',
    emoji: '⚖️',
    front: 'Today a whole tonne of rock from a copper mine gives only about 5 kilograms of copper.',
    back: 'The easy lumps are long gone. Copper now comes from ore: ordinary-looking rock with tiny grains of copper minerals inside, about half a per cent on average. It is still worth the trouble. Those 5 kilograms are enough for about 1.7 kilometres of breadboard wire, which is far more than your 8-bit computer needs.',
  },
  {
    id: 'mine',
    emoji: '🚛',
    front: 'That is why copper mines are among the biggest holes people have ever dug.',
    back: 'The Bingham Canyon mine in the USA is about 1.2 kilometres deep and 4 kilometres wide. Explosives break the rock, and trucks as big as houses carry some 300 tonnes at a time up the terraces. One such load holds about one and a half tonnes of copper. Bulgaria is a copper country too: the Medet mine near Panagyurishte was once the largest open copper mine in Europe, and the Asarel mine next to it is still working.',
  },
  {
    id: 'bubbles',
    emoji: '🛁',
    front: 'The rock is ground to powder and given a bubble bath: the copper grains float up on the bubbles, and the stone sinks.',
    back: 'This trick is called flotation. The powder is mixed with water and a little of a special oily substance that sticks only to the copper minerals and makes them hate water. When air is blown in, they cling to the bubbles and ride up into the foam, while the wet grains of stone stay behind. The foam is skimmed off and dried. Now the powder is about a quarter copper instead of half a per cent.',
  },
  {
    id: 'furnace',
    emoji: '🌋',
    front: 'A furnace at about 1,250 °C melts the powder, burns off the sulphur and leaves copper that is about 99% pure.',
    back: 'In most ores copper is bound to iron and sulphur. In the furnace, sulphur burns away as a gas, which is caught and made into sulphuric acid, and iron floats on top as a glassy slag that can be poured off. The heavy liquid copper is cast into thick plates. 99% sounds excellent, but remember Thomson: for a good wire, that last 1% is far too much dirt.',
  },
  {
    id: 'refine',
    emoji: '✨',
    front: 'The last bit of dirt is removed by electricity itself: copper ions swim from a dirty plate to a clean one.',
    back: 'Both plates hang in a bath of acid and are connected to a power supply. On the plus plate copper atoms leave two electrons behind and dissolve as ions. They cross the bath to the minus plate, get two electrons back and settle there as copper that is 99.99% pure. The dirt stays behind, and part of that dirt is gold and silver, which sink to the bottom as valuable mud. So electricity makes the copper that carries electricity.',
  },
  {
    id: 'draw',
    emoji: '🪢',
    front: 'A finger-thick copper rod is pulled through smaller and smaller holes until it is a thin wire.',
    back: 'Pure copper is cast and rolled into a rod 8 millimetres thick. Then it is pulled, cold, through a row of very hard dies, each hole a little narrower than the last. No copper is lost: it only gets thinner and longer. One metre of rod becomes about 156 metres of breadboard wire. The pulling makes the copper hard and springy, which is what telegraph lines needed. For soft wire that bends easily, it is warmed up again.',
  },
  {
    id: 'coat',
    emoji: '🧥',
    front: 'A wire wears a plastic coat: copper carries the electrons, plastic keeps them in.',
    back: 'The coat goes on last: melted plastic is squeezed around the finished wire. If two bare wires touch, electrons take the shortcut and the circuit goes wrong. The coat prevents that, and protects you too. For a breadboard you strip about 7 millimetres off each end, so that bare copper can touch the metal clips inside the holes. The colours of the coat mean nothing to the electrons, but they help you: most builders use red for plus and black for ground.',
  },

  // ---------- One quick rush ----------
  {
    id: 'amber-wire',
    emoji: '🟠',
    front: 'Join charged amber and wool with a wire, and almost nothing happens: their charge can’t move to reach it.',
    back: 'The wire is a perfect road, but amber and wool are insulators. Only the few electrons right at the spot where the wire touches can leave. All the others are stuck where they are. A road is no use if nobody can get to it. To empty the amber, you would have to touch it with the wire all over.',
  },
  {
    id: 'two-balls',
    emoji: '⚪',
    front: 'So let’s use two metal balls: one with extra electrons, the other missing some.',
    back: 'In metal, electrons can move, so the extra ones don’t stay in one spot. They push each other away until they are spread evenly over the surface, as far apart as they can get. The same goes for the ball with missing electrons: its shortage spreads all over. Now every charge can reach the wire, wherever it touches.',
  },
  {
    id: 'rush',
    emoji: '💨',
    front: 'Touch both balls with a copper wire, and the extra electrons rush across in an instant.',
    back: 'The crowded electrons push each other away and are pulled towards the ball that is short of them. The wire gives them a way, and it is all over in less than a millionth of a second. For that tiny moment there is an electric current in the wire. An electric current is nothing more than charge on the move.',
  },
  {
    id: 'even',
    emoji: '🚰',
    front: 'The flow stops as soon as both sides are even: no difference, no push.',
    back: 'Join two water tanks with a pipe. Water flows from the fuller tank to the emptier one, and stops when the levels are the same. There is still plenty of water, but nothing makes it move. Electrons behave in the same way. The electrical difference that pushes them is called voltage, and it is measured in volts. Without a difference between two points, no current flows.',
  },
  {
    id: 'full-pipe',
    emoji: '🚿',
    front: 'A wire is never empty: it is packed with electrons even when it isn’t connected to anything.',
    back: 'Ten centimetres of breadboard wire contain nearly three thousand billion billion free electrons. They come with the copper; the battery doesn’t have to supply them. Think of a garden hose that is already full of water: when you open the tap, water comes out of the far end at once, without waiting for the water from the tap to get there.',
  },
  {
    id: 'nudge',
    emoji: '👉',
    front: 'Push an electron in at one end, and another pops out at the far end almost at once.',
    back: 'It isn’t the same electron. Each one pushes the next through its electric field, and that push races along the wire at more than half the speed of light: roughly 20 centimetres in a billionth of a second. That is why a lamp lights up the moment you flip the switch, and why signals can cross a breadboard computer millions of times a second.',
  },
  {
    id: 'snail',
    emoji: '🐌',
    front: 'The electrons themselves only crawl along the wire, far slower than a snail.',
    back: 'Each electron zigzags wildly, at over a thousand kilometres a second, but in every direction, so it gets almost nowhere. The battery adds only a gentle drift. In a breadboard wire feeding one LED, that drift is about 1.5 centimetres an hour. The current is still strong because there are so many electrons: a wide, slow river moves more water than a fast little stream.',
  },

  // ---------- Keeping it going: the lemon battery ----------
  {
    id: 'keep-going',
    emoji: '🔁',
    front: 'For a flow that doesn’t stop, something must keep moving electrons back to the start.',
    back: 'The two balls evened out in an instant, and that was the end. To keep the current going, we need a pump that takes electrons from the positive side and pushes them back onto the negative side as fast as they flow away. Rubbing could do it, if you never stopped. Luckily there is a far easier pump, and you may have one in the kitchen.',
  },
  {
    id: 'lemon',
    emoji: '🍋',
    front: 'A lemon, a zinc-coated nail and a copper coin make a real battery.',
    back: 'Push the nail and the coin into the lemon, close together but not touching. Join them with a wire on the outside, and electrons flow through it from the nail to the coin. The nail must be galvanised, which means coated with zinc. The small euro cents work as the coin, because they are plated with copper. It is a safe experiment: the lemon’s voltage is far too low to feel.',
  },
  {
    id: 'zinc-gives',
    emoji: '🔩',
    front: 'Zinc gives up its electrons more easily than copper, so the nail pushes them into the wire.',
    back: 'It is the same tug of war as amber and wool, but with chemistry. In the sour juice, zinc atoms leave the nail one by one and float away as positive ions. Each leaves two electrons behind on the nail. The nail becomes crowded with electrons, so it is the minus end of the battery. The copper coin is the plus end, where the electrons are welcome.',
  },
  {
    id: 'juice',
    emoji: '🫧',
    front: 'Inside the lemon there are no loose electrons: charge is carried through the juice by ions.',
    back: 'Sour juice is full of hydrogen ions: hydrogen atoms that have lost their electron. They drift to the coin, where the electrons from the wire are arriving. There they take back electrons and turn into tiny bubbles of hydrogen gas. So the loop is complete: electrons travel outside through the wire, and ions travel inside through the juice. Block either path and everything stops.',
  },
  {
    id: 'zinc-fuel',
    emoji: '⛽',
    front: 'The energy comes from the zinc, not from the lemon: the nail is slowly eaten away.',
    back: 'The lemon gives you the juice, but the fuel is the metal. Every electron pushed through the wire costs some zinc, which dissolves into the juice. When the zinc or the acid is used up, the battery is flat. The torch batteries in your drawer work on zinc too. Don’t eat the lemon afterwards: it is full of dissolved zinc.',
  },
  {
    id: 'potato',
    emoji: '🥔',
    front: 'A potato works just as well, and a boiled potato works even better.',
    back: 'Anything wet that ions can move through will do: a potato, an apple, vinegar, salty water. In 2010 scientists in Jerusalem found that a boiled potato gives up to ten times more power than a raw one, because boiling breaks down its insides and lets ions pass more easily. The voltage stays about the same, because it depends on the two metals and not on the vegetable.',
  },
  {
    id: 'volta-again',
    emoji: '🏛️',
    year: '1800',
    front: 'It is the very battery Volta invented in 1800, with juice in place of salty cardboard.',
    back: 'Two different metals with something wet between them: that is the whole secret. Volta stacked zinc and copper discs with cardboard soaked in salt water. Galvani’s frog leg worked in the same way: two metals touched it, and the leg was both the wet part and the detector. The batteries we use today have better chemicals, but the idea is still the same.',
  },
  {
    id: 'one-lemon',
    emoji: '🔎',
    front: 'One lemon pushes with about 0.9 volts, but delivers only a tiny trickle of electrons.',
    back: 'A torch battery has 1.5 volts, so the lemon’s push isn’t bad at all. The trouble is the current: usually less than a milliamp, because ions move through the juice slowly. To replace one ordinary phone charger you would need tens of thousands of lemons. Voltage tells you how hard the electrons are pushed; current tells you how many pass each second. You need both.',
  },
  {
    id: 'lemon-row',
    emoji: '💡',
    front: 'Join four or five lemons in a row and their pushes add up, enough to make a red LED glow faintly.',
    back: 'Connect the coin of each lemon to the nail of the next. Each one adds about 0.9 volts: four give around 3.6 volts, and a red LED needs about 1.8 to start glowing. The LED works in only one direction: its long leg goes towards the last coin (plus), and its short leg towards the first nail (minus). Try it in a dark room, because the light is weak.',
  },

  // ---------- To the breadboard ----------
  {
    id: 'cut',
    emoji: '✂️',
    front: 'Cut the wire anywhere, and the flow stops everywhere at once.',
    back: 'Electrons in the wire push each other along like beads on a ring. If one can’t move, none of them can. It makes no difference whether you cut before the lamp or after it. A complete path is called a closed circuit, and a broken one an open circuit. A switch is just a tidy way to cut a wire and join it again.',
  },
  {
    id: 'short',
    emoji: '🔥',
    front: 'Never join the two ends of a battery with just a wire: far too many electrons rush through and it gets hot.',
    back: 'This is called a short circuit. With nothing to slow the electrons down, the wire and the battery can heat up enough to burn you or start a fire. A lemon is too weak to be dangerous, but ordinary batteries are not, and lithium ones are the worst. On your breadboard, check that plus and ground never touch directly. And never experiment with a wall socket: it can kill.',
  },
  {
    id: 'jumper',
    emoji: '🧩',
    front: 'The jumper wires in your 8-bit computer are exactly this: copper roads from one chip to the next.',
    back: 'A breadboard is full of hidden roads too. Under every row of five holes there is a metal clip that joins them, so anything pushed into the same row is connected. The long lines along the edges carry plus and ground. The jumper wires do the rest. When a chip puts 5 volts on a wire, that is a 1; when the wire is at 0 volts, it is a 0.',
  },
  {
    id: 'narrow',
    emoji: '🤔',
    front: 'But what if the wire makes it hard for the electrons to get through?',
    back: 'So far our wire has been a perfect road. A real one always holds the electrons back a little, and a thin wire of the wrong metal holds them back a lot. The electrons bump into atoms, shake them and heat them up. That sounds like a nuisance, but it is one of the most useful things in electronics. It gives us the light bulb, the toaster and the simplest component of all: the resistor.',
  },
];
