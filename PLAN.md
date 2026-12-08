# Electricity → Computers: Project Plan (draft for agreement)

## Goal

A website that answers, as concretely as possible:

1. **What electricity actually is.** Not just formulas: what is physically happening.
2. **How humanity discovered and tamed it.** A history from amber to the microchip.
3. **How it reaches your home.** From power plant to wall socket to the computer's power supply.
4. **How it powers a computer.** Every breadboard component (resistors, capacitors, diodes, transistors, ICs, clocks) up to a working 8-bit breadboard computer.

Each lesson has interactive diagrams, a quiz, and a way to ask questions.

---

## Learning path (curriculum)

History is told inside each module, at the point where the idea comes up (for example, Volta's battery appears in the voltage lesson), and also has its own **interactive timeline** page.

### Module 1: What is electricity?
- Atoms, electrons, protons; what "charge" means
- Static electricity and electric fields (interactive: drag charges, see field lines and forces)
- Conductors, insulators, semiconductors: why copper conducts and glass doesn't
- **Voltage** (potential energy per charge), **current** (charge flow), **resistance**
- Misconceptions explained: electrons drift slowly (mm/s), yet the lamp turns on instantly. Energy travels in the fields around the wire, not "inside" the electrons
- History: Thales and amber, Gilbert (1600), Leyden jar, Franklin, Coulomb

### Module 2: Circuits and the laws that govern them
- Closed loops, sources and loads, conventional current vs electron flow
- Ohm's law and power (P = V·I), with an interactive sliders playground
- Series and parallel circuits, Kirchhoff's laws, the voltage divider
- Measuring: how a multimeter works and how to use one
- History: Galvani, Volta's pile (1800), Ohm (1827)

### Module 3: Magnetism, induction, AC and DC
- Electromagnetism: current makes magnetism, and changing magnetism makes current
- Motors and generators (animated)
- AC vs DC, sine waves, frequency, RMS
- Inductors and transformers
- History: Ørsted, Ampère, Faraday, Maxwell, Edison vs Tesla/Westinghouse ("War of the Currents")

### Module 4: From power plant to your wall socket
- Generation: coal/gas/nuclear/hydro (all spin a generator), solar (no spinning), wind
- Why transmit at high voltage (interactive: losses vs voltage)
- Three-phase power, substations, distribution transformers
- Grid frequency (50 Hz in Europe, 60 Hz in the US) and balancing supply with demand in real time
- Home wiring: live, neutral and earth; breakers; RCD/GFCI; why you get shocked
- History: Pearl Street Station (1882), Niagara Falls (1896), building national grids

### Module 5: Inside the computer's power supply
- Rectifiers (diodes), smoothing capacitors, switch-mode power supplies
- Voltage regulators: how 230 V AC becomes a steady 5 V / 3.3 V / 1 V DC
- This module connects the wall socket to the breadboard

### Module 6: Breadboard components, one at a time
Each component gets: what it physically is, how it works inside, its schematic symbol, an interactive breadboard view, typical uses, and common mistakes.
- The breadboard itself (which holes are connected), jumper wires, power rails
- **Resistors**: color-code decoder, current limiting, pull-up/pull-down resistors
- **Capacitors**: charging and discharging (interactive RC curve), decoupling, timing
- **Diodes and LEDs**: one-way valves, forward voltage, why an LED needs a resistor
- **Transistors** (BJT and MOSFET): an electrically controlled switch or amplifier, the key invention
- **Switches and buttons**: bounce and debouncing
- **The 555 timer and crystal oscillators**: making a clock
- **Integrated circuits**: what is inside a 74xx-series chip, and how to read a datasheet

### Module 7: From transistors to logic
- Binary numbers and Boolean algebra (and a short history: Boole, Shannon)
- Logic gates built from transistors (interactive: flip inputs and watch the transistors switch)
- Combinational logic: adders, multiplexers, decoders
- Sequential logic and memory: SR latch, D flip-flop, registers, counters
- The clock: why computers need a heartbeat
- History: relays, vacuum tubes (ENIAC), the transistor (1947), the integrated circuit (1958)

### Module 8: Building an 8-bit breadboard computer
A "Simple-As-Possible" (SAP) style architecture, built module by module:
- Clock → registers → ALU → RAM → program counter → output display → control logic (microcode) → the bus
- **Full interactive CPU simulator**: step clock cycle by clock cycle and see every control signal, LED and bus value
- Write and run your own small programs (add numbers, count, Fibonacci)
- Optional: a parts list, in case you want to build it physically

### Module 9: From breadboard to modern chip
- How the same ideas scale to billions of transistors: CMOS, photolithography, Moore's law
- Why chips get hot, and what clock speed and power consumption have to do with each other
- History: Intel 4004 (1971) to today

---

## Features

| Feature | Description |
|---|---|
| Interactive diagrams | Animated SVG/canvas: charge flow, fields, waveforms, circuits with sliders and switches |
| Logic sandbox | Drag and connect gates, toggle inputs, watch outputs |
| CPU simulator | The Module 8 breadboard computer, step by step |
| Quizzes | Short check after each lesson plus a module test; explanations for every answer, not just right/wrong |
| Progress tracking | Saved in the browser (localStorage); shows completed lessons and quiz scores |
| Glossary | Hover any technical term for a definition |
| History timeline | Interactive, filterable, linked to lessons |
| Ask questions | See "Open decisions" below |

---

## Tech stack (proposal)

- **Astro + MDX**: lessons are written as Markdown, with interactive components dropped in where needed. Fast, static, built for content-heavy sites.
- **Preact or Svelte** for the interactive components; SVG and Canvas for diagrams.
- **GitHub Pages** via GitHub Actions for free hosting. No server needed.

---

## Build phases

1. **Foundation**: site skeleton, navigation, lesson layout, quiz engine, glossary, progress tracking, Q&A panel, deployment. Plus **Module 1** as a full reference lesson, so you can judge the style before the rest is built.
2. Modules 2–3 and the history timeline
3. Modules 4–5 (grid and power supply)
4. Module 6 (components)
5. Module 7 and the logic sandbox
6. Module 8 and the CPU simulator
7. Module 9, a final exam, and polish

After each phase you review it and we adjust.

---

## Open decisions

1. **Asking questions.** A static site can't run an AI on its own. Options:
   - **A.** An "Ask" panel on every page that calls the Claude API directly from your browser using **your own API key** (stored only in your browser, never in the repo). It knows which lesson you are on. Small per-question cost on your Anthropic account.
   - **B.** No AI in the site. You ask me in Claude Code sessions, and good questions and answers get added to the lesson as FAQ notes.
   - **C.** Both (recommended).
2. **Language**: English only, or bilingual (e.g. English plus Bulgarian)?
3. **Math depth**: intuition-first with light algebra (recommended), or include derivations (calculus for capacitors, Maxwell's equations)?
4. **Hands-on**: do you plan to build physical circuits or the breadboard computer? If yes, I'll add parts lists and "try it on a real breadboard" sections.
5. **Hosting**: GitHub Pages needs a public repo, or a paid GitHub plan for a private one. Is public OK, or do you prefer to just run it locally?
