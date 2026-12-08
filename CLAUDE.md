# Sparks to Silicon: notes for working on this project

An interactive course website: what electricity is, its history, how it reaches homes, and how it powers
a breadboard computer (the Ben Eater 8-bit computer). English, with a full Bulgarian translation.
The owner is building the Ben Eater computer and teaches kids to build it.

- Live site: https://dimasta.github.io/electricity_tutirial/ (deployed by `.github/workflows/deploy.yml` on push to `main`)
- Work directly on `main`.
- Plan and status: `PLAN.md`. Questions asked in Claude Code sessions: `QUESTIONS.md`.

## Stack

Astro 7 + MDX + Preact islands, static output, base path `/electricity_tutirial`.

```
npm run dev      # local dev server
npm run build    # static build into dist/
npx astro check  # type-check
```

## Layout

- `src/data/curriculum.ts`: modules and lesson order (single source of truth for navigation). A module with
  `lessons: []` shows as "Coming soon".
- `src/content/lessons/<lang>/<module>/<lesson>.mdx`: lesson text. `en` is the original; `bg` is the
  translation with the same file name. A missing `bg` file falls back to English with a notice.
- `src/data/glossary.ts`, `src/data/timeline.ts`: bilingual data ({ en, bg }).
- `src/i18n/ui.ts`: all UI strings in both languages.
- `src/components/mdx/`: components available in every MDX file without imports:
  `<Term id="...">`, `<Callout type="history|kid|teacher|misconception|build|warning|key|try" title?>`,
  `<Widget name="..." />`, `<Quiz id="..." questions={[...]} />`.
- `src/components/interactive/`: Preact widgets. Register new ones in `src/components/mdx/Widget.astro`.
  Each takes a `lang` prop and keeps its own small `{ en, bg }` string table.
- `src/components/AskPanel.tsx`: the "Ask a question" tutor. Calls the Claude API from the browser with
  the learner's own key (localStorage). It sends the current page text as context.

## Writing lessons

- Intuition first, then numbers. Every lesson has: a `history` callout, a `kid` explanation, `teacher` notes,
  a `build` note tying it to the Ben Eater computer, at least one interactive widget where it helps, a summary,
  and a quiz (5–8 questions, each with an explanation).
- Check every number and historical claim. Note real-world simplifications in a `misconception` callout.
- Quiz answers are 0-based option indices. Numeric questions: `{ type: 'number', answer, unit, tolerance? }`.
- After writing an English lesson, write the Bulgarian version (natural Bulgarian, correct technical terms:
  напрежение, ток, съпротивление, макетна платка, маса, кондензатор…; decimal comma; „кавички“).
- Add new technical terms to the glossary and new historical events to the timeline (with `lesson` links).
