# Sparks to Silicon: notes for working on this project

An interactive course website: what electricity is, its history, how it reaches homes, and how it powers
a breadboard computer (the Ben Eater 8-bit computer). English, with a full Bulgarian translation.
The owner is building the Ben Eater computer and teaches kids to build it.

- Live site: https://dimasta.github.io/electricity_tutirial/ (deployed by `.github/workflows/deploy.yml` on push to `main`)
- Work directly on `main`.
- Plan and status: `PLAN.md`. Questions asked in Claude Code sessions: `QUESTIONS.md`.

## Format (since 2026-12-25)

The course is a **social-media-style card feed**, not text lessons. A home page lists modules; each module is a
vertical, full-screen, snap-scrolling feed. Every card has:
- one picture: a real image from a trusted open-licence library (Wellcome Collection, NASA, Wikimedia Commons),
  credited on the back of the card, or, in "drawn" modules, a hand-built animated diagram,
- **one sentence** under the image: the single most important fact,
- a deeper paragraph on the back, shown when the card is **double-tapped** (it flips).

No other controls for now: no buttons, quizzes or panels. Keep sentences short and vivid; keep the back to one
paragraph. Facts must be checked. Modules so far: Prologue (photos) and Module 2, Electrons on the move (diagrams). The old text-lesson version (Module 1,
widgets, quizzes, glossary, timeline, Ask panel) is in git history at commit 4373625 if it is needed again.

## Stack

Astro 7 + Preact islands, static output, base path `/electricity_tutirial`.

```
npm run dev          # local dev server
npm run build        # static build into dist/
npx astro check      # type-check
npm run images -- --find "query"  # list Wikimedia Commons candidates for a search
npm run images       # download the files chosen in scripts/images.json
```

## Layout

- `src/data/modules.ts`: the modules on the picker page, and `cardsFor(module, lang)`.
- `src/data/prologue.ts`: Prologue cards in English (`id`, `emoji`, `year?`, `front`, `back`).
  `src/data/prologue.bg.ts`: Bulgarian text under the same ids.
- `src/data/electrons.ts` / `electrons.bg.ts`: Module 2 cards. `drawn: true` in `modules.ts` makes a module use diagrams.
- `src/components/diagrams/Diagrams.tsx`: one animated SVG diagram per card id (viewBox 400×460), built from shared
  parts (`Atom`, `Q` charge, `Tx` label, `Arrow`, `Block`, `Transfer`). Animation is SMIL only, so diagrams also move
  without JavaScript (the picker cover); the feed pauses diagrams away from the current card. Colours: electrons blue
  with −, protons red with +, neutrons grey. Diagram labels are in the `T` table in both languages.
- `src/components/Feed.tsx`: the feed (scroll snapping, double-tap flip, progress saved in localStorage
  `sts-feed-<module>`).
- `src/pages/[lang]/index.astro`: module picker. `src/pages/[lang]/[module]/index.astro`: the feed.
- `src/i18n/ui.ts`: UI strings in both languages. `src/styles/app.css`: all styles.
- Images: `scripts/images.json` maps a card id to `wellcome:<iiif id>`, `nasa:<nasa_id>`, `File:<Commons title>` or
  `search:<Commons query>`, or a list of these tried in order;
  `npm run images` saves 1080 px JPEGs to `public/images/<module>/<id>.jpg` and credits (title, author, licence,
  source page) to `src/data/<module>-images.json`. Look at every image before using it, and only use open licences.
  A card without an image shows its emoji. Wikimedia rate-limits (HTTP 429) the cloud sessions' shared address,
  so Wellcome (api./iiif.wellcomecollection.org) and NASA (images-api./images-assets.nasa.gov) are used there.
  Node's fetch needs `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt` in cloud sessions.

## Writing cards

- Bulgarian: natural Bulgarian, correct technical terms (напрежение, ток, съпротивление, макетна платка,
  кондензатор…), decimal comma, „кавички“.
- The owner is building the Ben Eater 8-bit computer and teaches kids to build it: later modules should lead there.
