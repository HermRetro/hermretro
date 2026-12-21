# shared: what every page and the shell use

**Holds:** `storage.js` (the page's storage read and written without throwing), `ui/` (small components: page head, buttons, text and chips in `text.jsx`, links and revealing a path, time and elapsed timers in `time.js`, the app background behind an element, watching an element's size, moving focus with the arrow keys),
`styles/` (the design tokens, the base and narrow-pane rules, and `hermretro-pixel.glyphs`, the headings' pixel font, drawn as text and made into a font by the bundle; `app/style.js` splits critical inline rules from deferred rules built into `art/page.css`), `art/`
(the first-run PNGs embedded as data URLs; `art/providers/index.js` the brand table of the official provider logos the model picker shows, whose files the backend sends from `art/` at the repository root) and `player/` (the frame layer every player surface uses: the bridge, the
protocol with the frame, values from the frame checked before use, the live-player lock).

**Tabs, events, slots:** none. shared/ is the bottom layer: it imports only `#sdk` and `#shared/`, never
`#core/`, `#areas/`, `#app/` or `#pages/` (`tools/bundle/lint-rules.mjs`). Code that needs the backend or a chat
belongs in `core/` (page-wide), an area or the page that uses it.

**Tests:** `tests/page/areas/models/build-model-player-unit.test.mjs` (frame values, protocol, targets), `tests/page/shared/shared-utils.test.mjs` (format, links, storage, time, watch-size, gateway-rpc, pixel-font, sprite-frame); the page tests cover the rest
through the bundle.

## Adding a tab

Tabs belong to a page: see "Adding a tab here" in that page's README.md.
