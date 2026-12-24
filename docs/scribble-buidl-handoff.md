# Scribble and Buidlerstribe case studies: how the images and videos were made

The Figma screens were static and partly held real names and filler text, so the key screens were rebuilt as plain web
pages with fictional data. The hero videos and some stills are taken from those pages, not from the shipped apps.

- `docs/scribble-showcase/`: `dash.html` (`?v=overview|queries|competitors|radar|picker|board`) and `creators.html`
  (`?v=home|bounty|submit`, phone layout under 500px). Open them straight from disk.
- `docs/buidl-showcase/`: `index.html` (`?v=feed|programs|tribe|manager|investor|ask`).
- `docs/scribble-showcase/diagrams.mjs` draws the workflow, research, results, personas and Buidl.so architecture SVGs,
  light and dark. Run it from the repo root.
- `beats.mjs` in each folder drives the `make-ui-showcase-vid` skill (github.com/glitchnobody/agent-skills). Set `OUT` to a
  Remotion project made as the skill describes; for Scribble set the panel background in `Composition.tsx` to `#000`.
  `submit` and `picker` are close-ups and `collapse` is set inside the beats, so `manifestEntry()` in the skill's `lib.mjs`
  must pass `p.collapse` through.

Straight from Figma: the problem slide, radar, Content Hub, campaign, skeleton and walkthrough (Scribble); feed on all
three sizes, empty, loading, access denied, stats and offerings (Buidl.so).

Changed on purpose: some table columns and sample text were replaced, so the images hold no private details.
