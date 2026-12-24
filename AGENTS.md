# glitchnobody.com

Portfolio site of Siddhant Vij (GlitchNobody). TanStack Start + React 19, Tailwind v4,
PixiJS 3D (`@pixi/3d` on `pixi.js` v8, WebGL) for the hero, deployed to Cloudflare Workers.

## Commands

- `npm run dev` — dev server on http://localhost:3000
- `npm run build` — production build (client + Worker)
- `npx tsc --noEmit` — type check (`noUnusedLocals` is on)
- `npm run deploy` — build and `wrangler deploy`

After adding a dependency, restart the dev server (Vite re-optimises deps).

## Layout

- `src/routes/__root.tsx` — document shell: SEO/OG meta, favicons, theme init script, 404 page
- `src/routes/index.tsx` — the page: notch header, scroll story, card, profile card beside the project rows
- `src/components/work/ProjectRow.tsx` — one project on the home page: heading, "Read more", and an endless 3D row of its cover and the
  cards in `HomeCards.tsx` (theme-aware SVGs made only for the home page, with case-study screenshots between them);
  order comes from `src/work/projects.ts`
- `src/components/work/Bend.tsx` — cuts each home card into slices so `ProjectRow.tsx` can curve it; a card's face is
  rendered once per slice, so keep faces light and free of links or state
- `src/components/work/Archive.tsx` + `src/work/archive.ts` — older work linking to Behance, with covers in `public/archive/`;
  `src/components/Footer.tsx` — contact call to action and socials (home page only)
- `src/components/hero/scene.ts` — the PixiJS 3D scene: terrain, grass, trees, desk and
  monitors, cables, in-scene heading, scroll camera, cat and TV screens. Custom looks are
  GLSL shader bits on `FlatMaterial` (no WGSL halves, so the app is pinned to WebGL)
- `src/components/hero/intro.ts` — intro timeline, the shared GLSL helpers, the colour-wipe
  bit every material carries, and the wireframe material
- `src/components/hero/cables.ts` — wires between floating parts (shaped in the vertex shader)
- `src/components/hero/HeroScene.tsx` — loader count and handoff to the scene
- `src/components/theme.ts` — light/dark toggle (site-wide View Transition sweep)
- `src/components/ContactDialog.tsx` + `contact.ts` — the "New message" composer ported from siddhantvij.com; anything
  with `data-open="contact"` opens it. It posts to `src/routes/api/contact.ts`, which mails through Resend (needs the
  `RESEND_API_KEY` secret; `CONTACT_TO`/`CONTACT_FROM` are vars in `wrangler.jsonc`). `api/country.ts` picks the phone code
- `public/robots.txt`, `public/sitemap.xml`, `public/og.png` — SEO; the sitemap lists `/` only
- `public/hero/scene.glb` — the model, exported from `blender/hero.blend` and compressed with
  `npx @gltf-transform/cli meshopt`
- `archive/` — retired code, not built or type-checked (excluded in `tsconfig.json`).
  `archive/tempx/` is the social-video recording page and its recorder; see its README

## Rules

- pixi.js must stay out of the SSR/Worker bundle: it is only reached through the dynamic
  `import('./scene')` in `HeroScene.tsx`. Don't import `scene.ts`, `intro.ts`, `cables.ts`,
  `pixi.js` or `@pixi/3d` from route or shared files.
- Light is the default theme; dark is `data-theme="dark"` on `<html>`, stored in
  `localStorage.theme`. There is no system/auto mode.
- Theme colours are CSS variables in `src/styles.css`; scene colours are `tc(day, night)`
  pairs in `scene.ts`, written to `material.data` by `bind()`.
- Respect `prefers-reduced-motion`: no intro animation, no scroll story, instant theme switch.
- The intro plays once per page load. Once the heading comes in (or on a back/forward load, set by the
  inline script in `__root.tsx`, or once a case study is shown, set by `CaseStudy.tsx`) `<html>` gets `data-intro="skip"`: later home visits hide the loader,
  keep the header open, keep the restored scroll, and the scene starts as the wireframe and wipes in over
  `RETURN_WIPE` (`HeroScene.tsx`) while `index.tsx` eases the camera to the scroll pose over the same time.
  Site links must be router `<Link>`s, or the page reloads and the intro replays.
- Outlines are inverted hulls (a child mesh per outlined part); in dev, StrictMode mounts the
  hero twice, so each scene draws on its own canvas (two pixi apps can't share a context).
- Node names in the GLB are part of the contract (`Float_*` float on scroll, `Ground_*` and
  `Desk` stay, `Cypress1/2` are cloned as trees; `port` extras are cable anchors, read from
  the GLB's JSON by `scene.ts` because the loader drops node extras).
