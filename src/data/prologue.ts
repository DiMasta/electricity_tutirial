// The prologue module: how humanity discovered electricity, told as a feed of cards.
// Each card: one image, one sentence (front), a deeper paragraph (back, shown on double-tap).
// English text lives here; Bulgarian text lives in prologue.bg.ts under the same ids.
// Images are downloaded by scripts/fetch-images.mjs into public/images/prologue/<id>.jpg,
// and their credits are written to src/data/prologue-images.json.

export interface CardText {
  year?: string;
  front: string;
  back: string;
}

export interface Card extends CardText {
  id: string;
  emoji: string; // shown until the card has an image
}

export const prologueCards: Card[] = [
  {
    id: 'intro',
    emoji: '⚡',
    front: 'For thousands of years, people saw electricity everywhere and had no idea what it was.',
    back: 'Lightning, fish that could numb a hand, a golden stone that picked up straw: they were all clues to the same hidden force. This is the detective story of how humanity worked it out, one strange clue at a time, over 2,500 years.',
  },
  {
    id: 'lightning-gods',
    emoji: '🌩️',
    year: 'Prehistory',
    front: 'The oldest sign was lightning, and every ancient culture said it was thrown by a god.',
    back: 'The Greeks had Zeus hurling thunderbolts, the Norse had Thor and the Slavs had Perun. Nobody suspected that a lightning bolt and the tiny crackle of rubbed fur were the same thing; that was only proven in 1752. A single bolt carries around 30,000 amperes and heats the air to about 30,000 °C, five times hotter than the surface of the Sun.',
  },
  {
    id: 'nile-catfish',
    emoji: '🐟',
    year: 'c. 2750 BCE',
    front: 'Ancient Egyptians called the electric catfish the “Thunderer of the Nile”.',
    back: 'The Nile electric catfish (Malapterurus electricus) can fire bursts of up to about 350 volts to stun prey and scare off enemies. Egyptians knew and depicted it thousands of years ago, without any idea why it hurt to touch. Its shock comes from an organ made of modified muscle cells, each giving a tiny voltage, all adding up like batteries in a row.',
  },
  {
    id: 'torpedo',
    emoji: '🐠',
    year: 'c. 47 CE',
    front: 'Roman doctors prescribed standing on a live torpedo ray to cure gout and headaches.',
    back: 'Scribonius Largus, physician to Emperor Claudius, told gout patients to stand on a live torpedo ray at the water’s edge until their feet went numb, and pressed the fish to the heads of people with headaches. The ray’s name comes from the Latin torpere, “to go numb”; large ones deliver around 200 volts. It was electrical medicine 1,700 years before anyone knew what electricity was.',
  },
  {
    id: 'st-elmo',
    emoji: '⛵',
    year: 'Antiquity',
    front: 'Sailors saw ghostly blue flames dancing on their masts in storms and called it St Elmo’s fire.',
    back: 'Roman writers already described glowing ship masts and spear tips. In a storm the air is strongly charged, and around sharp points the electric field is strong enough to rip electrons off air molecules, so the air glows without a spark. Sailors took it as a sign of protection from St Erasmus (Elmo), their patron saint. It is the same physics as a neon lamp.',
  },
  {
    id: 'amber',
    emoji: '🟠',
    front: 'Amber is fossilised tree resin, and its Greek name, ēlektron, gave us the word “electricity”.',
    back: 'Amber formed from resin that oozed from ancient trees tens of millions of years ago, sometimes trapping insects forever. The Greeks prized it as a golden gem. Its name lives on in every word that starts with electr-: electron, electric, electronics.',
  },
  {
    id: 'thales',
    emoji: '🏛️',
    year: 'c. 600 BCE',
    front: 'The Greek thinker Thales of Miletus noticed that amber rubbed with fur picks up straw and feathers.',
    back: 'Thales lived in Miletus, a Greek city on the coast of today’s Turkey, and is often called the first philosopher because he looked for natural explanations instead of myths. None of his writings survive; we know about him from later authors such as Aristotle. He believed amber and the lodestone pulled things because they had a kind of soul.',
  },
  {
    id: 'how-it-works',
    emoji: '🎈',
    front: 'Rubbing doesn’t make electricity: it moves tiny electrons from the fur onto the amber.',
    back: 'Every atom has negative electrons around a positive core, normally in perfect balance. When amber and fur rub, electrons jump onto the amber, giving it a negative charge. That charge pushes the electrons in a nearby straw slightly away, so the near side of the straw turns positive and is pulled in. A balloon rubbed on your hair works exactly the same way.',
  },
  {
    id: 'lodestone',
    emoji: '🧲',
    front: 'The ancients lumped amber together with the lodestone, a natural magnet, because both pulled things without touching.',
    back: 'A lodestone is a piece of magnetite, an iron ore that is naturally magnetised, possibly by lightning strikes. Unlike amber it needs no rubbing and attracts only iron. People only separated the two forces in 1600, and in 1820 discovered they are deeply connected: electricity and magnetism are two faces of one force.',
  },
  {
    id: 'china',
    emoji: '🧭',
    year: '1st century CE',
    front: 'In China, the writer Wang Chong recorded that amber picks up mustard seeds, just as a lodestone draws needles.',
    back: 'Chinese scholars studied attraction carefully, especially the lodestone. By the 11th century, Chinese navigators were steering ships with magnetised compass needles, long before Europeans did. The scientist Shen Kuo described the magnetic compass in 1088, and even noticed that it does not point exactly north.',
  },
  {
    id: 'stuck',
    emoji: '📜',
    year: 'For 2,000 years',
    front: 'Then, for almost two thousand years, hardly anything new was learned.',
    back: 'The effect was weak and unreliable: on a damp day a thin film of water on every surface lets charge leak away, so experiments simply failed. Nobody could store electricity, measure it or make more of it. And scholars mostly studied ancient books instead of testing nature with experiments.',
  },
  {
    id: 'baghdad',
    emoji: '🏺',
    year: 'c. 2,000 years ago',
    front: 'The famous “Baghdad battery” was probably never a battery at all.',
    back: 'This clay jar from near Baghdad holds a copper tube and an iron rod, and filled with vinegar it can produce about half a volt. Some claim ancient people used it for electricity. But no wires, no electrical objects and no writings about it have ever been found, and most archaeologists think it was used to store scrolls.',
  },
  {
    id: 'gilbert',
    emoji: '👑',
    year: '1600',
    front: 'William Gilbert, Queen Elizabeth I’s doctor, began studying electricity with real experiments.',
    back: 'Gilbert spent years testing materials and published De Magnete, one of the first science books built on experiments rather than ancient authorities. He found that glass, sulphur, wax and many gems attract like amber, and called them electrica, “amber-like”. He also showed that the Earth itself is a giant magnet, which is why compasses point north.',
  },
  {
    id: 'versorium',
    emoji: '🪡',
    year: '1600',
    front: 'Gilbert invented the first instrument for detecting electric charge: the versorium.',
    back: 'It was simply a light metal needle balanced on a point, like a compass needle that isn’t magnetic. Bring a rubbed piece of amber near and the needle swings round to point at it. You can make one at home in two minutes from a strip of foil and a pin. Rubbed metals never seemed to move it: they do charge, but the charge drains away through your hand.',
  },
  {
    id: 'browne',
    emoji: '✒️',
    year: '1646',
    front: 'Sir Thomas Browne used the English word “electricity” for the first time.',
    back: 'Browne, a doctor from Norwich, wrote a huge book debunking popular myths, Pseudodoxia Epidemica, and built the new word from Gilbert’s Latin electricus. The same book is also the first known use of the English word “computer”, meaning a person who does calculations.',
  },
  {
    id: 'guericke',
    emoji: '🌕',
    year: '1660s',
    front: 'Otto von Guericke built the first electricity machine: a spinning ball of sulphur.',
    back: 'Guericke, mayor of Magdeburg in Germany, cast a ball of sulphur inside a glass flask, broke the glass, mounted the ball on an axle and rubbed it with his hand as it turned. It made far more charge than a piece of amber. He saw it crackle and glow faintly in the dark, and noticed that a feather touched by it was pushed away: the first recorded electric repulsion.',
  },
  {
    id: 'hauksbee',
    emoji: '💡',
    year: 'c. 1706',
    front: 'Francis Hauksbee spun a glass globe with the air pumped out, and it glowed brightly enough to read by.',
    back: 'Hauksbee was the instrument maker of the Royal Society in London, where Isaac Newton was president. Rubbing his spinning globe made the thin air inside glow purple, the same physics as a neon sign. Spinning glass machines like his became the standard way to make electricity for the next hundred years.',
  },
  {
    id: 'gray',
    emoji: '🧵',
    year: '1729',
    front: 'Stephen Gray discovered that electricity can travel along a thread.',
    back: 'Gray sent the “electric virtue” from a rubbed glass tube more than 200 metres along a thread hung on silk. When he hung it on metal wire instead, it stopped working, because the electricity leaked away. He had discovered conductors and insulators. His most famous show: a boy hung from silk ropes and charged up, whose hands then attracted scraps of paper.',
  },
  {
    id: 'dufay',
    emoji: '➕',
    year: '1733',
    front: 'Charles du Fay discovered that there are two kinds of electricity.',
    back: 'Du Fay noticed that objects charged by rubbed glass pushed each other away, but were pulled towards objects charged by rubbed amber. He called the two kinds “vitreous” (glass-like) and “resinous” (amber-like). Today we call them positive and negative, and the rule is simple: opposite charges attract, like charges repel.',
  },
  {
    id: 'leyden',
    emoji: '🫙',
    year: '1745',
    front: 'The Leyden jar stored electricity for the first time, and its shock was terrifying.',
    back: 'Pieter van Musschenbroek of Leiden charged a jar of water held in his hand, touched the wire, and got a shock so violent that he wrote he would not repeat it for the whole kingdom of France. Ewald von Kleist in Germany made the same discovery independently. A jar coated with metal foil inside and out was the first capacitor, a part found in every electronic device today, including your breadboard computer.',
  },
  {
    id: 'nollet',
    emoji: '💂',
    year: '1746',
    front: 'Jean-Antoine Nollet made 180 royal guards leap into the air at the same instant.',
    back: 'In front of King Louis XV, Nollet connected a line of soldiers holding hands to a Leyden jar, and they all jumped at once, showing that electricity travels almost instantly. He later repeated it with about 200 monks joined by iron wires, in a line over a kilometre long. Electric shows became the craze of Europe.',
  },
  {
    id: 'franklin',
    emoji: '🪁',
    year: '1752',
    front: 'Benjamin Franklin proved that lightning is a giant electric spark.',
    back: 'Franklin proposed drawing electricity from storm clouds with a tall pointed rod. Experimenters in France did it first, in May 1752, and Franklin reported charging a Leyden jar from a key on a kite string during a storm. Lightning and the spark from rubbed glass were the same thing. Franklin then invented the lightning rod, and gave us the words “positive”, “negative” and “battery”.',
  },
  {
    id: 'richmann',
    emoji: '⚠️',
    year: '1753',
    front: 'A year later, Georg Richmann was killed by lightning while repeating the experiment.',
    back: 'In St Petersburg, Richmann was measuring electricity from an iron rod on his roof during a thunderstorm when a fist-sized ball of fire was seen to jump from his instrument to his head. He was the first person known to die doing electrical research. It showed the world how dangerous this force is. Never fly a kite near power lines or in a storm.',
  },
  {
    id: 'coulomb',
    emoji: '⚖️',
    year: '1785',
    front: 'Charles-Augustin de Coulomb measured the force between charges using a twisting wire.',
    back: 'His torsion balance was a thin wire holding a light bar inside a glass case. Charged balls pushing on each other twisted the wire by tiny amounts that he could read on a scale. He found that the force falls with the square of the distance: twice as far, four times weaker. Electricity had become an exact, measurable science.',
  },
  {
    id: 'galvani',
    emoji: '🐸',
    year: '1780s',
    front: 'Luigi Galvani made dead frogs’ legs kick by touching them with metal.',
    back: 'Galvani, an anatomy professor in Bologna, found that a frog’s leg twitched when touched by two different metals at once. He believed animals contain a special “animal electricity”. He was half right: our nerves really do send electrical signals. His experiments, known as galvanism, also helped inspire Mary Shelley’s novel Frankenstein.',
  },
  {
    id: 'volta',
    emoji: '🔋',
    year: '1800',
    front: 'Alessandro Volta stacked metal discs and invented the battery: the first steady flow of electricity.',
    back: 'Volta argued that the electricity in Galvani’s frogs came from the two metals, not the frog. To prove it, he piled up discs of zinc and copper separated by cardboard soaked in salt water, and called it an “artificial electric organ”, after the torpedo ray. For the first time electricity flowed continuously instead of in a single spark. The volt is named after him.',
  },
  {
    id: 'end',
    emoji: '🌍',
    front: 'From a rubbed stone to a flowing current: the age of electricity could finally begin.',
    back: 'Within a century of Volta’s battery came the electric motor, the telegraph, the light bulb and power stations. Within two came the transistor and the computer. The next module explains what electricity really is, and how it makes a computer think.',
  },
];
