# Kili case study: handoff

State as of 2026-12-04. Everything below is committed on `main`.

## Where things are

- Page: `/work/kili` (`src/routes/work.$project.tsx` → `src/components/work/CaseStudy.tsx`).
- Copy, boxes and images: the `placeholder('kili', 'Kili')` entry in `src/work/projects.ts`. Each box is
  `{ ratio, src, mock, alt, note, caption?, w? }`; `mock` picks the frame in `MediaBox.tsx`
  (`browser | phone | float | cover | art | video | compare`).
- Images and video: `public/work/kili/`.
- Home-grid cover: `src/components/work/ProjectCover.tsx` (`cover.kind === 'kili'`), the glyph background
  `src/components/work/MoneyGlyphs.tsx` (ported from `design176/kililanding` `MoneyNoiseBackground.tsx`), styles under
  `/* the Kili cover */` at the end of `src/styles.css`. Colours and tagline are the `cover` field on the Kili entry.

## Boxes (numbers as shown on the page in dev)

| Box | Section | File |
|---|---|---|
| 1 | Intro, logo | `logo.svg` (trykili.ai favicon) |
| 2 | Intro, hero | `showcase.mp4` + `showcase-poster.webp` (`mock: 'video'`, autoplay, muted, loop, no controls) |
| 3, 4 | Problem | `adv-overview.webp`, `dev-earnings.webp` (app shots) |
| 5, 6 | Approach | `ia-developer.webp`, `ia-advertiser.webp` + `-dark` variants (box `dark` field; drawn by `docs/kili-showcase/ia.mjs`) |
| 7 | Component library | `components-board.webp` (moodboard of real components, see Re-shooting) |
| 8 | UI style | `palette.svg` (dark tokens, hex only; viewBox cropped to the swatches) |
| 9–11 | Screens | `adv-campaigns.webp` (Cards tab), `adv-new.webp` (full screen, `browser-l` frame), `phone-earnings.webp` |
| 12 | Learnings | `concept.webp` (the user's VS Code + Claude Code concept image; top padding extended to match the sides by tiling its glyph pattern) |

## Rules that came from feedback

- Every product shot and the video show the app in **dark mode** (`localStorage.theme = 'dark'`).
- **Never show the demo's pink settings FAB** (gear, bottom right). Hide it with
  `[class*="SettingsPanel-module"]{display:none!important}` before any capture.
- Don't use the demo's Emails route. The demo URL is not public, so it stays off the page.
- Video: real product UI only, cursor only for real clicks, never click Next, Add, Save or Launch.

## Sources

- Landing: https://www.trykili.ai/ (repo `design176/kililanding`)
- App, design UI branch, no login: https://kili-app-demo-test-not-public.vercel.app/advertiser/overview
  (routes: advertiser overview, campaigns, campaigns/new, billing, settings; developer overview, surfaces, earnings,
  settings; `/design`, `/design/ia`, `/design/components/<name>`, `/design/changelog`)

## Re-shooting

- Component moodboard: `docs/kili-showcase/collage/`. From a folder with `playwright-core`: `node grab.mjs <component
  pages...>` (every example on a /design/components page, into `parts/`), `node extras.mjs` (open select, trend and
  breakdown cards), `node date.mjs` (open calendar), `node btns.mjs` (buttons over the page bg; a transparent capture
  loses their gloss), then `node collage.mjs out.png` and `cwebp -q 88 -exact -resize 2400 0`. Tiles are dark on a
  transparent canvas, so the case-study box colour shows between them.

- IA cards: `docs/kili-showcase/ia.mjs` (content from the demo's `/design/ia`, typed into the script; Iconify hugeicons,
  Kili dark tokens). Needs `playwright-core` and Chrome: `node ia.mjs <outDir>`, then `cwebp -q 90` into `public/work/kili/`.

- Stills: `docs/kili-showcase/stills.mjs` (1440x900 at 2x, dark, FAB hidden). Needs `playwright-core` and Chrome:
  `node stills.mjs <outDir> [name ...]`, then crop to webp into `public/work/kili/`.
- Video: made with the `make-ui-showcase-vid` skill (`glitchnobody/agent-skills`, private: clone with `gh`).
  The beats are in `docs/kili-showcase/beats.mjs` (7 beats, 2400 frames). The capture folder and Remotion project are
  NOT in this repo (they were in `~/projects/work/kili/showcase` on the first PC); rebuild them by following the skill's
  Step 4, copy `beats.mjs` next to them, then `node capture/capture.mjs beats.mjs` and
  `npx remotion render Showcase ../showcase.mp4 --codec=h264 --crf=16 --muted`.
  One change to the skill template: in `video/src/Composition.tsx` the panel background is `#000` (dark panels).

## Open points

- The cover's window was moved right so the "Earned" chip no longer covers its red dot; not re-screenshotted since.
- Copy on the page is still the first draft from the earlier Q&A.
