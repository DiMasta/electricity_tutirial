# Sparks to Silicon: project plan

> **Direction change, 2026-12-25.** The course is now a social-media-style feed of image cards (one image,
> one sentence, double-tap to flip for a deeper paragraph), chosen from a module picker. Phase 1 starts over
> with a **Prologue: how we discovered electricity** (27 cards, EN + BG). The modules below remain the content
> roadmap, but each will be told as cards. The old text lessons are in git history (commit 4373625).
>
> Status: The Prologue is complete: 27 cards in English and Bulgarian, each with a checked, credited image
> (Wellcome Collection, NASA, Wikimedia Commons). Module 2, Electrons on the move, is complete: 38 cards with
> hand-built animated diagrams (what electrons are, what charge is, how electrons were discovered, why they move
> between objects). Module 3, The copper wire, is complete: 39 cards with diagrams (why copper conducts, how it was
> chosen for wires, from rock to wire, one quick rush
> between two charged balls, the lemon battery, wires on a breadboard). Module 4, From power plant to plug, is complete: 33 cards with diagrams
> (energy travels while electrons stay, batteries, generators, power plants, the grid, the socket, appliances).
> Every module has a random quiz, and a top bar
> with back, quiz and language switch. Next: the resistor (opened with a light bulb), then LED, capacitor, transistor,
> logic gates and the computer.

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

### Module 8: Building the Ben Eater 8-bit breadboard computer
Follows the Ben Eater kit's architecture (based on SAP-1), one module at a time, chip by chip:
- Clock (three 555 timers: astable, monostable, bistable), A/B registers (74LS173 + 74LS245), ALU (74LS283 + 74LS86),
  RAM and memory address register (74LS189), program counter (74LS161), output display (28C16 EEPROM, 7-segment
  multiplexing), instruction register, flags, control logic and microcode (28C16 EEPROMs), and the bus
- **Full interactive CPU simulator** with the real instruction set (NOP, LDA, ADD, SUB, STA, LDI, JMP, JC, JZ, OUT, HLT):
  step one clock cycle at a time and see every control signal, LED and bus value, exactly as on the breadboard
- Write and run your own programs (counting, adding, multiplying, Fibonacci)
- **Troubleshooting guide** for real builds: floating inputs, power distribution, LED current, clock noise, EEPROM programming
- **Teaching notes** for building it with kids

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

## Tech stack

- **Astro + MDX**: lessons are written as Markdown, with interactive components dropped in where needed.
- **Preact** for the interactive components; SVG and Canvas for diagrams.
- **GitHub Pages** via GitHub Actions, deployed on every push to `main`.

---

## Decisions (agreed)

1. **Questions**: both. An "Ask a question" panel on every page (Claude API with your own key, stored only in your browser, aware of the current lesson, with "Ask about this" for selected text and quiz answers), and in Claude Code sessions. Questions from sessions are logged in `QUESTIONS.md` and folded back into the lessons.
2. **Language**: English, with a full **Bulgarian** version of every page (EN/BG switch in the header). Lessons are translated ahead of time, so the Bulgarian site works without an API key, for example for kids.
3. **Math depth**: intuition first, light algebra.
4. **Hands-on**: you are building the Ben Eater 8-bit computer and teaching kids. Every lesson has an "On your breadboard" note, "Explain it simply" for kids, and folded "Teacher's notes".
5. **Hosting**: public GitHub Pages, from the `main` branch.

## Build phases

1. ✅ **Foundation + Module 1**: site, navigation, EN/BG switching, quiz engine, glossary, history timeline, progress tracking, Ask panel, deployment; Module 1 (5 lessons + test, 5 interactive diagrams) in English and Bulgarian.
2. Modules 2–3 (circuits; magnetism, AC/DC)
3. Modules 4–5 (grid and power supply)
4. Module 6 (components)
5. Module 7 and the logic sandbox
6. Module 8, the CPU simulator and troubleshooting guide
7. Module 9, a final exam, and polish

After each phase you review it and we adjust.
