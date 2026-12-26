// Module 2: electrons and charge. Every card is illustrated by a hand-built animated diagram
// (src/components/diagrams/Diagrams.tsx) with the same name as the card id.
// English text lives here; Bulgarian text lives in electrons.bg.ts under the same ids.
import type { Card } from './prologue';

export const electronCards: Card[] = [
  // ---------- What electrons are ----------
  {
    id: 'zoom',
    emoji: '🔍',
    front: 'Everything you touch, from amber and wool to your own hand, is made of atoms far too small to see.',
    back: 'Lay atoms side by side and a couple of million would fit across the full stop at the end of this sentence. A single grain of sand holds about ten quintillion of them (a 1 followed by 19 zeros). To understand electricity, we have to zoom in, all the way down to the atom.',
  },
  {
    id: 'atom',
    emoji: '⚛️',
    front: 'Every atom has a tiny nucleus of protons and neutrons, with electrons whizzing around it.',
    back: 'Protons carry positive charge, electrons carry negative charge, and neutrons carry none (what charge actually is comes in a moment). The nucleus holds more than 99.9% of the atom’s mass. Electrons don’t really circle like planets: they form a fuzzy cloud around the nucleus. Drawing them on rings is a handy simplification that these diagrams use.',
  },
  {
    id: 'stadium',
    emoji: '🏟️',
    front: 'If an atom were as big as a football stadium, its nucleus would be about the size of a pea.',
    back: 'The nucleus is 10,000 to 100,000 times smaller across than the whole atom, so an atom is almost entirely empty space, patrolled by its electrons. Then why can’t your hand pass through a table? Because the electrons in your hand and in the table push each other away with enormous force.',
  },
  // ---------- What charge is ----------
  {
    id: 'charge-test',
    emoji: '🧪',
    front: 'You can’t see charge, only what it does: charged things push and pull each other, and uncharged things don’t.',
    back: 'Hold a charged piece of amber near three particles. A proton is pulled in, an electron is pushed away, and a neutron doesn’t react at all. That is really all the word “charge” means: a label for how a thing responds to electric pushes and pulls. The word itself comes from loading, as you would load a cart or a cannon, because early experimenters imagined they were filling objects up with electricity.',
  },
  {
    id: 'charge-id',
    emoji: '🪪',
    front: 'Charge is a built-in property of a particle, just like its mass: it never wears off and never runs out.',
    back: 'Charge isn’t a liquid inside the electron or a coating on the outside. It is part of what an electron is: every electron in the universe has exactly the same charge, all the time. So when an object “gets charged”, no particle has changed; particles that already have charge have simply moved in or out. And a battery that “runs out of charge” has not lost its electrons. It has run out of the chemical push that moves them.',
  },
  {
    id: 'charge-gravity',
    emoji: '🍎',
    front: 'Mass is what makes things feel gravity; charge is what makes things feel the electric force.',
    back: 'You are used to mass: it is the reason an apple falls. We know it by what it does, and charge works the same way for a second force, the electric force. There are two big differences. Gravity only ever pulls, but the electric force can pull or push, because charge comes in two kinds. And the electric force is vastly stronger: a small rubbed balloon can hang from the ceiling, beating the gravity of the entire Earth.',
  },
  {
    id: 'two-charges',
    emoji: '➕',
    front: 'Protons carry positive charge (+) and electrons negative charge (−), exactly equal in size.',
    back: 'Every proton carries exactly the same amount of charge as every electron, only opposite: about 0.00000000000000000016 coulombs. That perfect match is what lets atoms be neutral. “Positive” and “negative” are just names, like north and south on a magnet: neither is better, they are simply opposites.',
  },
  {
    id: 'forces',
    emoji: '🧲',
    front: 'Opposite charges attract each other; like charges push each other away.',
    back: 'This one rule explains almost everything about static electricity. A proton and an electron pull together; two electrons, or two protons, push apart. The closer they are, the stronger the force: halve the distance and it becomes four times stronger, as Charles-Augustin de Coulomb measured in 1785.',
  },
  {
    id: 'field',
    emoji: '🌐',
    front: 'A charge fills the space around it with an electric field, and that is how it pushes and pulls without touching.',
    back: 'Think of the smell around a hot pizza: strong close by, weaker further away, and only something with a nose notices it. The electric field is a bit like that. It surrounds every charge, fades with distance, and only other charges feel it. The arrows show which way a positive charge would be pushed: away from a plus, towards a minus. When you connect a battery to a breadboard, it is an electric field inside the wires that sets the electrons moving.',
  },
  {
    id: 'neutral',
    emoji: '⚖️',
    front: 'A normal atom has as many electrons as protons, so the charges cancel out: it is neutral.',
    back: 'A lithium atom has 3 protons and 3 electrons: +3 and −3 make 0. Neutral doesn’t mean there is no charge inside; it means the plus and minus balance exactly, so from outside the atom has no overall pull. Almost all matter around you is neutral, which is why you don’t feel electric forces all the time.',
  },
  {
    id: 'charge-count',
    emoji: '🔢',
    front: 'An object’s charge is just a count: its protons minus its electrons.',
    back: 'Ten protons and ten electrons give 0. Ten protons and twelve electrons give −2. You can’t have half an electron, so charge always changes in whole steps. The steps are so tiny that we count them in bulk, the way you buy rice by the kilo and not by the grain: one coulomb is about 6.2 billion billion electrons. A single LED on your breadboard, running at 20 milliamps, lets through about 125 million billion electrons every second.',
  },
  {
    id: 'charge-why',
    emoji: '❓',
    front: 'Why do particles have charge at all? Nobody knows: it is one of nature’s basic ingredients.',
    back: 'Ask why amber is charged, and the answer is: extra electrons. Ask why an electron is charged, and there are no smaller parts to point at: as far as anyone can tell, an electron isn’t made of anything else. A proton is. It contains three quarks with charges of +⅔, +⅔ and −⅓, which add up to exactly +1. Quantum theory describes very precisely how charges act on each other, but not why charge exists. To build a computer, knowing what charge does is enough.',
  },
  {
    id: 'mass',
    emoji: '🪶',
    front: 'An electron is about 1,836 times lighter than a proton, so electrons are the ones that move.',
    back: 'Protons are locked inside the nucleus by the strong nuclear force, and they are heavy. Electrons sit on the outside and are light, so they are the charges that get pushed, pulled and passed between objects. In static electricity, and in the wires of a breadboard computer, it is always the electrons that travel.',
  },

  // ---------- How the electron was discovered ----------
  {
    id: 'crookes',
    emoji: '💡',
    year: '1858–1879',
    front: 'In the 1800s, scientists saw mysterious rays streaming through glass tubes with the air pumped out.',
    back: 'Julius Plücker saw a strange green glow in 1858. Johann Hittorf showed in 1869 that the rays travel in straight lines and cast shadows. Eugen Goldstein named them “cathode rays” in 1876, because they came from the negative electrode, the cathode. William Crookes built better tubes and showed that a magnet could bend the rays. But what were they: a kind of light, or a stream of particles?',
  },
  {
    id: 'stoney',
    emoji: '🏷️',
    year: '1891',
    front: 'George Johnstone Stoney named the smallest piece of electric charge the “electron”, after the Greek word for amber.',
    back: 'Stoney, an Irish physicist, argued in 1874 that electric charge must come in tiny identical pieces, and in 1891 he called that piece the electron, from ēlektron, “amber”. He named it before anyone had caught it as a particle. So the story that began with rubbed amber gave its name to the very particle that explains it.',
  },
  {
    id: 'thomson',
    emoji: '🔬',
    year: '1897',
    front: 'J. J. Thomson proved that cathode rays are tiny negative particles: he had found the electron.',
    back: 'In Cambridge, Thomson bent the rays with electrified metal plates and with magnets. They always swerved towards the positive plate, so they had to be negatively charged. From how much they bent, he worked out that they were well over a thousand times lighter than a hydrogen atom, the lightest thing known. He called them “corpuscles”; everyone else soon called them electrons. He won the Nobel Prize in 1906.',
  },
  {
    id: 'plum',
    emoji: '🍮',
    year: '1904',
    front: 'Thomson pictured the atom as a “plum pudding”: electrons dotted through a ball of positive charge.',
    back: 'If atoms contain negative electrons but are neutral overall, the positive charge has to be somewhere. Thomson’s guess was a soft, evenly spread ball of positive “pudding” with electrons stuck in it like plums. It was a sensible idea, and completely wrong, as an experiment with gold foil would soon show.',
  },
  {
    id: 'millikan',
    emoji: '💧',
    year: '1909',
    front: 'Robert Millikan measured the charge of a single electron by floating tiny oil drops between charged plates.',
    back: 'Millikan and his student Harvey Fletcher sprayed a mist of oil drops between two metal plates and watched them through a microscope. By adjusting the voltage, they could hold a charged drop perfectly still, balancing electricity against gravity. Every drop’s charge turned out to be a whole number of one tiny amount: 1.6 × 10⁻¹⁹ coulombs, the charge of one electron. Charge comes in packets, just as Stoney had said.',
  },
  {
    id: 'rutherford',
    emoji: '🥇',
    year: '1909–1911',
    front: 'Ernest Rutherford discovered that an atom’s positive charge is packed into a tiny, dense nucleus.',
    back: 'His assistants Hans Geiger and Ernest Marsden fired alpha particles at gold foil thinner than paper. Most flew straight through, but about 1 in 8,000 bounced back. Rutherford said it was as if you fired a cannon shell at tissue paper and it came back and hit you. Only a tiny, concentrated nucleus could do that. The plum pudding was dead, and the modern atom, with electrons around a nucleus, was born.',
  },

  // ---------- Why electrons move between objects ----------
  {
    id: 'outer',
    emoji: '🪐',
    front: 'Inner electrons are held tightly, but the outermost ones are held loosely and can be pulled away.',
    back: 'Electrons close to the nucleus feel its pull strongly. Those in the outer layer are farther away and partly shielded by the inner electrons, so a small nudge can knock them loose: a touch, rubbing, heat or light. Metals are full of such loose electrons, which is why they conduct electricity so well.',
  },
  {
    id: 'ion-neg',
    emoji: '➖',
    front: 'An atom that gains an extra electron has more minus than plus: it becomes a negative ion.',
    back: 'A chlorine atom, for example, eagerly grabs one extra electron: 17 protons and 18 electrons make an overall charge of −1. It is still chlorine, because the number of protons decides which element an atom is; only the electrons changed. An atom with unequal numbers of protons and electrons is called an ion.',
  },
  {
    id: 'ion-pos',
    emoji: '➕',
    front: 'An atom that loses an electron becomes a positive ion: it isn’t gaining a plus, it’s missing a minus.',
    back: 'Sodium gives up its single outer electron easily: 11 protons and 10 electrons make +1. Notice that nothing positive was added. The positive charge appears because negative charge left. This is the key to static electricity: objects become charged only by electrons moving.',
  },
  {
    id: 'object',
    emoji: '🧱',
    front: 'A charged object is simply one with a few too many electrons, or a few too few.',
    back: 'Extra electrons make an object negative; missing electrons make it positive. The protons never move: they stay locked in their nuclei. So charging anything always means moving electrons onto it or off it.',
  },
  {
    id: 'imbalance',
    emoji: '🎈',
    front: 'It takes surprisingly few: a rubbed balloon has less than one extra electron per hundred billion atoms.',
    back: 'That tiny imbalance is enough to make a balloon stick to a wall or lift your hair, because electric forces are enormously strong. Between a proton and an electron, the electric pull is about a thousand trillion trillion trillion times stronger than the pull of gravity. Even a minute imbalance has a big effect.',
  },
  {
    id: 'contact',
    emoji: '🤝',
    front: 'When two different materials touch, electrons can hop from one surface to the other.',
    back: 'Where the surfaces meet, atoms of both materials come extremely close, and some outer electrons jump across. Scientists call this contact electrification, or the triboelectric effect, from the Greek tribein, “to rub”. It happens whenever different materials touch, but usually the effect is too small to notice.',
  },
  {
    id: 'grip',
    emoji: '🪢',
    front: 'Every material holds its electrons with a different grip, and the stronger grip wins.',
    back: 'Amber holds electrons more tightly than wool. When the two touch, the wool’s loosely held electrons are pulled across to the amber. It is a tug of war at every point of contact, and the amber wins.',
  },
  {
    id: 'rubbing',
    emoji: '🧽',
    front: 'Rubbing doesn’t create electricity: it makes millions more contact points, so more electrons cross.',
    back: 'Surfaces that look smooth are rough at tiny scales, so two objects really touch at only a few spots. Rubbing brings fresh spots into contact again and again, and each contact moves a few more electrons. That is why Thales had to rub his amber, and why a balloon rubbed for longer sticks better.',
  },
  {
    id: 'series',
    emoji: '🪜',
    front: 'Scientists rank materials from electron-givers to electron-grabbers in the triboelectric series.',
    back: 'Rub two materials together and the one higher on the list becomes positive, the lower one negative. The farther apart they are, the more charge moves. Glass and hair give electrons away easily; amber, rubber and plastics grab them. The exact order shifts with humidity, dirt and surface texture, so different lists disagree a little.',
  },
  {
    id: 'amber-wool',
    emoji: '🟠',
    front: 'Rub amber with wool: electrons move onto the amber, so the amber turns negative and the wool positive.',
    back: 'This is what Thales saw 2,600 years ago, explained at last. The wool loses some electrons and is left with more protons than electrons, so it is positive. The amber gains them and becomes negative. The negative amber can now pull on straw and feathers.',
  },
  {
    id: 'ledger',
    emoji: '🧮',
    front: 'Charge is never made or destroyed: the amber gains exactly the electrons the wool lost.',
    back: 'Add up the charges before rubbing: zero. Add them up afterwards: the wool’s plus and the amber’s minus still make zero. This is the law of conservation of charge, one of the most precisely tested laws in physics. Electricity is never created, only moved around, and that is true inside a breadboard computer too.',
  },
  {
    id: 'glass-silk',
    emoji: '🥂',
    front: 'Rub glass with silk and it goes the other way: the glass loses electrons and becomes positive.',
    back: 'Glass sits above silk in the triboelectric series, so the silk pulls electrons off the glass. This is why Charles du Fay found two kinds of electricity in 1733: “glass electricity” is a shortage of electrons, “amber electricity” is an excess. Two rubbed glass rods repel each other, but a rubbed glass rod and a rubbed amber rod attract.',
  },
  {
    id: 'franklin',
    emoji: '🪶',
    year: '1747',
    front: 'Benjamin Franklin named the two kinds of charge positive and negative, 150 years before the electron was found.',
    back: 'Franklin imagined a single electric “fluid”: an object with extra fluid was positive, one with too little was negative. He guessed that rubbed glass gains the fluid. In fact glass loses electrons, so Franklin’s “extra fluid” is really missing electrons. That is why the electron ended up negative, and why circuit diagrams draw “conventional current” flowing the opposite way to the electrons.',
  },
  {
    id: 'polarize',
    emoji: '📄',
    front: 'A charged object can even attract neutral things: it pushes their electrons towards the far side.',
    back: 'Bring negative amber near a scrap of paper. The paper’s electrons can’t leave, but inside each atom they shift slightly away from the amber. The near side of the paper becomes a little positive and the far side a little negative. The near side is closer, so its pull wins, and the paper jumps to the amber. A balloon sticks to a wall the same way.',
  },
  {
    id: 'spark',
    emoji: '⚡',
    front: 'When extra electrons find a path, they leap across the gap all at once: that is a spark.',
    back: 'Walk across a carpet in dry weather and your body collects extra electrons. Reach for a metal doorknob and, just before you touch it, they jump through the air, slamming into air molecules and making them glow and crackle. Lightning is the same thing on a giant scale.',
  },
  {
    id: 'ground',
    emoji: '🌍',
    front: 'Connect a charged object to the Earth and the extra electrons drain away until it is neutral.',
    back: 'The Earth is so huge that it can soak up or supply any number of electrons without noticing. Engineers call a connection to it “ground” or “earth”. On a breadboard computer, the 0-volt line is also called ground: the reference that every voltage is measured from.',
  },
  {
    id: 'humidity',
    emoji: '💦',
    front: 'Water in the air steals charge away, which is why static tricks work best on dry winter days.',
    back: 'Water molecules are slightly charged at each end and cling to surfaces in a thin film that lets electrons leak away. In humid summer air a balloon loses its charge quickly; in dry, heated winter air you get shocks from every door handle. It is also why early experimenters, from Thales to Gilbert, found static so unreliable.',
  },
  {
    id: 'esd',
    emoji: '🔌',
    front: 'You only feel a static spark above about 3,000 volts, but a much smaller one can damage a computer chip.',
    back: 'Walking on a carpet can charge you to tens of thousands of volts. The tiny transistors inside a chip can be harmed by sparks of a few hundred volts, far too small to feel. That is why chips come in anti-static bags, and why, before you push 74LS chips into a breadboard, you should touch something metal to discharge yourself.',
  },
  {
    id: 'pump',
    emoji: '🔋',
    front: 'A battery is an electron pump: it keeps pushing electrons around a loop, and that flow powers everything.',
    back: 'Static electricity is electrons moved once and then stuck. A battery keeps them moving: chemical reactions push electrons out of one terminal, through a wire, and back into the other, again and again. That steady flow is electric current, and it runs every chip on a breadboard computer. The next module starts with the road it flows along: the copper wire.',
  },
];
