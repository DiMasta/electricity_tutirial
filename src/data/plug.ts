// Module 4: from power plant to plug. How moving electrons become working appliances: batteries, generators,
// power plants, the grid, the socket and what happens inside appliances.
// Diagrams with the same names are in src/components/diagrams/plug.tsx; Bulgarian text is in plug.bg.ts.
import type { Card } from './prologue';

export const plugCards: Card[] = [
  // ---------- Electrons carry, energy travels ----------
  {
    id: 'switch-q',
    emoji: '💡',
    front: 'You flip a switch and the lamp lights up: did electrons just race to you from a power plant?',
    back: 'It’s a natural guess, but no. We know from the last module that electrons crawl along a wire far slower than a snail. At 1.5 centimetres an hour, 200 kilometres would take them more than a thousand years. And yet the lamp lights at once. So something else must be travelling through the wires. Finding out what it is will explain batteries, power plants and every appliance in your home.',
  },
  {
    id: 'bike-chain',
    emoji: '🚲',
    front: 'Electricity works like a bicycle chain: the chain goes round, but it’s the energy that gets from pedals to wheel.',
    back: 'When you push the pedals, the wheel turns at once, though no link of the chain has to travel there first. The whole chain moves together. In a circuit, electrons are the links, the battery or power plant is the pedals, and the lamp is the wheel. That’s why the lamp doesn’t wait for new electrons. The ones already in its wire simply start to move.',
  },
  {
    id: 'not-used-up',
    emoji: '♻️',
    front: 'A lamp doesn’t use up electrons: exactly as many come out as go in.',
    back: 'Electrons can’t be burned or eaten. What the lamp takes from them is energy: the push they got from the battery or the power plant. They go in with a strong push and come out with hardly any, and then they need to be pushed again. So when you pay your electricity bill, you don’t buy electrons. You pay for the work of moving them.',
  },
  {
    id: 'watts',
    emoji: '✖️',
    front: 'How much work electricity does depends on two things: how hard the electrons are pushed and how many are moving.',
    back: 'Multiply the push (volts) by the amount that flows (amps) and you get power, in watts. A phone charger: 5 volts × 2 amps = 10 watts. A kettle: 230 volts × 9 amps is about 2,000 watts. That is the number printed on every appliance. A waterfall works the same way: its power depends on how high the water falls and how much of it there is.',
  },

  // ---------- Batteries ----------
  {
    id: 'dc',
    emoji: '🔋',
    front: 'A battery pushes electrons round the loop always in the same direction: this is direct current, or DC.',
    back: 'You know this from the lemon: chemistry crowds electrons onto the minus end and pulls them in at the plus end. As long as the loop is closed, they walk round and round, from minus through the lamp to plus. Torches, phones, toys, electric cars and your breadboard computer all run on direct current. DC simply means “always the same way”.',
  },
  {
    id: 'flat',
    emoji: '🪫',
    front: 'A flat battery hasn’t run out of electrons: it has run out of the chemicals that push them.',
    back: 'A flat battery has just as many electrons as a new one. But its zinc, or whatever its fuel is, has been used up, so nothing drives them any more. It is like a cyclist who is too tired to pedal: the chain is still all there. That’s also why a battery is never “charged with electrons”. For every one that leaves at the minus end, another comes in at the plus end.',
  },
  {
    id: 'recharge',
    emoji: '🔌',
    front: 'Charging your phone means pushing the electrons backwards, until the chemicals are as good as new.',
    back: 'In a rechargeable battery the chemistry can run both ways. While you use the phone, the chemicals push electrons through it. The charger pushes harder, in the opposite direction, and that turns the chemicals back into fuel. In ordinary batteries this doesn’t work properly, and they can leak or burst if you try. So only charge batteries that say “rechargeable”.',
  },
  {
    id: 'aa-mountain',
    emoji: '⛰️',
    front: 'It would take about 30 AA batteries to boil one litre of water, so a home needs something much bigger.',
    back: 'One AA battery stores about 3 watt-hours of energy. Boiling a litre of water takes about 100. A home that uses 10 kilowatt-hours a day would go through more than 3,000 AA batteries, every single day. Batteries are great for things you carry. To run cookers, washing machines and whole cities, we need a way to push electrons without using up chemicals.',
  },

  // ---------- A magnet that pushes electrons ----------
  {
    id: 'oersted',
    emoji: '🧭',
    year: '1820',
    front: 'The way was found through a surprise: when Hans Christian Ørsted switched on a current, a compass needle turned.',
    back: 'Until then everyone thought electricity and magnetism had nothing to do with each other. But the needle moved every time current flowed in the wire beside it. Moving electrons turn a wire into a magnet. Wind the wire into a coil and the magnet gets stronger, and it obeys a switch: on, off, on, off. Doorbells, loudspeakers and every electric motor work this way.',
  },
  {
    id: 'faraday',
    emoji: '🧲',
    year: '1831',
    front: 'Then Michael Faraday turned it around: he moved a magnet through a coil of wire, and the electrons moved.',
    back: 'He found that a magnet lying still in the coil does nothing. Only a moving magnet pushes the electrons: one way as it goes in, the other way as it comes out. No acid, no zinc, nothing used up: just movement turned into electric current. This is the most important discovery for your wall socket, because nearly all our electricity is still made in this way.',
  },
  {
    id: 'generator',
    emoji: '🎡',
    front: 'Spin a magnet next to coils of wire, and you have a generator.',
    back: 'Pushing a magnet in and out by hand is tiring. Turning it is easy. Each time one end of the magnet sweeps past, it pushes the electrons in the coil one way; the other end pushes them back. A bicycle dynamo does this with a magnet as small as a thumb. In a big power plant the spinning magnet weighs as much as a whole herd of elephants.',
  },
  {
    id: 'ac',
    emoji: '↔️',
    front: 'That’s why the electrons in your wall don’t flow round: they rock forward and back, 50 times a second.',
    back: 'This is called alternating current, or AC. The magnet’s two ends push in turn, so the electrons change direction all the time. In Europe the rhythm is 50 full swings a second, written 50 hertz. In America it is 60. You don’t notice it because it’s so quick, but you can sometimes hear it: the low hum of a transformer is this very rhythm.',
  },
  {
    id: 'wiggle',
    emoji: '🤏',
    front: 'In the wire to an LED lamp, each electron rocks past only about 100 atoms, so it never gets anywhere.',
    back: 'That is thousands of times less than the width of a hair. Even in the wire to a kettle, it’s only a few thousandths of a millimetre. The electrons that light your lamp this evening have been in that lamp and its wires since they were made. What does arrive from the power plant is the push. It runs along the wires at nearly the speed of light and covers 200 kilometres in about a thousandth of a second.',
  },
  {
    id: 'saw',
    emoji: '🪚',
    front: 'How can rocking on the spot do any work? Think of a saw: it goes nowhere either, yet it cuts the log.',
    back: 'With a two-person saw, one person can do all the pushing and pulling, and the teeth still cut at the other end. The blade only moves back and forth, but the energy goes one way: from the arms to the wood. It’s the same with alternating current. The generator pushes and pulls, the electrons rock, and at the far end the kettle gets hot. The direction doesn’t matter: friction heats both ways.',
  },

  // ---------- Power plants ----------
  {
    id: 'turbine',
    emoji: '🌀',
    front: 'Almost every power plant in the world does one and the same thing: it makes a magnet spin.',
    back: 'The magnet sits on a shaft, and at the other end of the shaft there is a turbine: a wheel with blades, like a fan working in reverse. Something has to blow or flow against those blades. The only real difference between most power plants is what that something is: steam, water, wind or hot gas. The rest is Faraday’s magnet and coil from 1831, only gigantic.',
  },
  {
    id: 'steam',
    emoji: '♨️',
    front: 'Coal, gas and nuclear plants are giant kettles: they boil water, and the steam turns the wheel.',
    back: 'Coal and gas give heat by burning. In a nuclear plant the heat comes from splitting the nuclei of uranium atoms, the tiny peas in the middle of the stadium from Module 2. After that they are all alike: hot steam rushes through a turbine and spins the magnet. The Kozloduy nuclear plant on the Danube has worked since 1974 and made about 40% of Bulgaria’s electricity in 2025 in this way.',
  },
  {
    id: 'hydro',
    emoji: '💧',
    front: 'In a dam, falling water turns the wheel, and in a wind turbine it’s the wind: nothing has to burn.',
    back: 'The higher the water falls and the more of it there is, the stronger the push on the blades. In Gabrovo the factory owner Ivan Hadjiberov finished one of Bulgaria’s first water power plants in 1906, and a few years later it lit part of the town. The water and the wind get their energy from the Sun, which lifts water into the clouds and warms the air.',
  },
  {
    id: 'solar',
    emoji: '☀️',
    front: 'Solar panels are the exception: nothing spins, because light itself knocks the electrons loose.',
    back: 'A solar panel is made of silicon, the same material as computer chips. When light hits it, electrons are knocked free from their atoms, and the panel is built so that they can leave on one side only. So it pushes them always the same way, like a battery: direct current. A box called an inverter then turns it into alternating current, so that it can join the grid.',
  },
  {
    id: 'right-now',
    emoji: '⚖️',
    front: 'The electricity in your lamp is being made at this very moment: the wires themselves can’t store any.',
    back: 'Each time somebody switches on an oven, a power plant somewhere has to push a little harder. If too little is made, all the generators slow down and the rhythm drops below 50 hertz, so engineers watch it day and night. Some spare energy can be saved in big batteries, or by pumping water uphill. The Chaira plant in the Rila mountains was built for that: it lets the water fall again when it’s needed.',
  },

  // ---------- The road ----------
  {
    id: 'wire-loss',
    emoji: '🥵',
    front: 'On a long road energy gets lost: electrons bump along and heat the wires, and twice the current makes four times the heat.',
    back: 'You may have felt a cable get warm when something powerful was plugged in. That is energy that never reaches the appliance. Over hundreds of kilometres it would be a disaster: the birds would have warm feet and the cities would be dark. Thicker wires help, but they are heavy and expensive. The clever answer is to send the same power with far fewer electrons on the move.',
  },
  {
    id: 'high-volt',
    emoji: '⚡',
    front: 'So we push harder and move less: with 10 times the voltage, the wires lose 100 times less.',
    back: 'Power is push times amount. If the push is ten times stronger, you need only a tenth of the current for the same power, and a tenth of the current makes a hundred times less heat. That’s why the lines between big pylons work at up to 400,000 volts. It’s also why they hang so high: at that voltage a spark can jump more than a metre through the air. Never climb a pylon or fly a kite near one.',
  },
  {
    id: 'transformer',
    emoji: '🔄',
    front: 'A transformer changes the push with two coils that never touch, so no electron gets across, only energy.',
    back: 'Current in the first coil turns the iron core into a magnet that flips back and forth. That changing magnet pushes the electrons in the second coil, just as Faraday’s did. If the second coil has ten times more turns, the voltage is ten times higher; with fewer turns it is lower. There are several transformers between a power plant and you. So its electrons couldn’t reach your home even if they wanted to.',
  },
  {
    id: 'currents-war',
    emoji: '🥊',
    year: '1880s',
    front: 'Edison wanted direct current for the cities, but alternating current won, because transformers could send it far.',
    back: 'Edison’s first power station in New York opened in 1882 and could light only about a square mile around it. Transformers need a push that keeps changing, so they don’t work with steady direct current. In 1886 William Stanley used them to light shops over a kilometre away. In 1896 Niagara Falls lit the city of Buffalo, about 40 kilometres away, with alternating current from Westinghouse and Nikola Tesla’s designs.',
  },
  {
    id: 'grid-map',
    emoji: '🗺️',
    front: 'Your electricity doesn’t come from one plant near your city: hundreds of plants from Portugal to Turkey push together.',
    back: 'They are all joined into one network, the grid, which supplies more than 400 million customers. Every big generator in it, in Bulgaria, Germany or Spain, turns in step at 50 hertz, like rowers in one huge boat. If a plant stops, the others push a little harder and your lamp doesn’t even blink. You can’t tell whose push reached you: it is everybody’s at once.',
  },
  {
    id: 'step-down',
    emoji: '🪜',
    front: 'On the way to you the push is made smaller step by step: from 400,000 volts down to 230 in your socket.',
    back: 'Near a city a big substation lowers the voltage to 110,000 volts, another one to about 20,000. The last step is close to home: a small building between the blocks or a metal box on a pole, which hums quietly. Inside is a transformer that makes the 230 volts for your street. The electrons rocking in your walls belong to this last loop, between that box and your home.',
  },

  // ---------- At home ----------
  {
    id: 'breaker',
    emoji: '🛡️',
    front: 'At your front door stands a guard: if too many electrons move at once, the breaker cuts the circuit.',
    back: 'Too many appliances on one line, or a short circuit, could heat the wires in the wall until they burn. The breaker switches off first. A second guard, the residual current device, uses the rule that as many electrons must come back as go out. If some are missing, they may be leaking through a person, and it cuts the power in a few hundredths of a second. It saves lives.',
  },
  {
    id: 'socket',
    emoji: '⚠️',
    front: 'A socket is an open loop waiting for you to close it: plug in an appliance and the electrons can move.',
    back: 'One hole is live: it pushes and pulls, 50 times a second. The other is neutral, the way back. The metal clips are earth, a safe way out if something breaks. An appliance closes the loop between live and neutral. But so does a body, and 230 volts can stop a heart. Never put anything except a plug into a socket. Do all your experiments with batteries or a 5-volt supply.',
  },

  // ---------- Appliances ----------
  {
    id: 'kettle',
    emoji: '♨️',
    front: 'In a kettle, toaster or oven, rocking electrons bump into atoms until the metal glows with heat.',
    back: 'These appliances have a part made of metal that lets electrons through only with difficulty. There they lose their energy by bumping into atoms, and that shaking of the atoms is what we call heat. It’s the simplest way to use electricity: no moving parts, just a crowd in a narrow street. An old light bulb does the same, only its wire gets so hot that it shines white.',
  },
  {
    id: 'led-lamp',
    emoji: '💡',
    front: 'In an LED lamp electrons fall down a tiny step inside a crystal, and each fall can give a flash of light.',
    back: 'A light bulb makes light by getting hot, and wastes over 90% of its energy as heat. An LED takes the short way: the electron drops to a lower energy level and the difference comes out as a tiny packet of light. A bigger step gives blue light, a smaller one red. That’s why a 9-watt LED lamp shines as brightly as an old 60-watt bulb.',
  },
  {
    id: 'motor',
    emoji: '🌪️',
    front: 'A motor is a generator running backwards: electrons move, a coil becomes a magnet, and things start to turn.',
    back: 'This is Ørsted’s discovery at work. Current turns the coils in the motor into magnets, which pull and push another magnet round. Fans, washing machines, fridges, drills, lifts and electric cars all run on it. So at the power plant something turns and makes electrons move, and in your home moving electrons make something turn. The wires in between are like one very long shaft.',
  },
  {
    id: 'adapter',
    emoji: '🔌',
    front: 'Chips can’t live with rocking electrons, so the charger turns 230 volts back and forth into 5 volts one way.',
    back: 'Inside that little block a transformer lowers the voltage. Diodes, which are one-way gates for electrons, let them through in one direction only. A capacitor, a small store of charge, smooths out the bumps. What comes out is a calm, steady 5 volts of direct current, like from a battery. You’ll meet the diode and the capacitor again on your breadboard.',
  },
  {
    id: 'pc-5v',
    emoji: '🖥️',
    front: 'These 5 volts are all your breadboard computer needs: every glowing LED on it is electrons on the move.',
    back: 'The red line on the edge of the breadboard is plus, the blue or black one is ground. Electrons come in from ground, pass through the chips and LEDs and leave through plus, always the same way. The computer doesn’t use them up either. It only decides, thousands of times a second, which paths are open and which are closed. That is all that computing is: steering electrons.',
  },
  {
    id: 'whole-way',
    emoji: '🏁',
    front: 'So water falls in the mountains, and in the same moment a light glows on your desk: energy travels, electrons stay home.',
    back: 'Water spins a magnet, the magnet rocks electrons in a coil, transformers lift the push for the long road and lower it for your street, the charger makes it steady, and an LED turns it into light. In every wire on the way, electrons only passed the push on to their neighbours. Next we look at the first component that puts this flow under your control: the resistor.',
  },
];
