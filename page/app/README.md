# app: the shell

**Shows:** the frame around every page: the header with one segmented control (`nav.js`), the body of the
page shown (`page-view.js`, with a tab bar for a page that has tabs), the shared player that stays loaded
across pages (from `#areas/player/`), the not-running and repair notices, the footer (`studio-page.js`). The shell builds
the nav, the routing (the remembered page) and the stylesheet from the registry: `page/pages/index.js` lists
the pages, `registry.js` checks each page's descriptor, declares their events and slots and starts them, and
`style.js` composes the stylesheet (`#core/page-style.js` mounts it).
A hidden page falls back to the first visible page with its own visit, selection and player.

**Holds** besides: `background-layer.js` (draws the background a page asks for with `#core/background.js`),
`options/`: the Settings menu the header's Settings button opens
(`.agents/skills/hermretro-dev-page/references/settings.md`). `look.js`: the
background choice (plugin storage `background`: `platformer`, or `blank` for none), which `background-layer.js`
follows for every page. `reset/`: hermretro's page under Settings → Plugins (`settings-page.js`, registered by `page/index.js`): the
factory reset, its dialog and its steps (`reset-steps.js`: the backend's `reset_plan` and `reset`, then the studio chats
or profile through Hermes, then the update). The stop names the parts to come, so the backend refuses a Benchmark whose batch runs before anything stops (the only part checked ahead). Games and Benchmark are kept unless chosen; Benchmark is offered only
where the plan says it holds something (`offeredParts`), and a part not offered is never deleted, by Delete
everything either. `studio-refresh.js`: the header's Check studio connection. The plumbing the shell shares with
the pages is `page/core/`; the studio-wide features are `page/areas/`.

**Feature flags:** `flags.js` lists every flag; the shell shows only the pages and tabs the flags that are on
show (`visiblePages` in `registry.js`, read from the status answer's `flags`).

**Tabs:** none of its own; `page-view.js` draws any page's tabs.

**Events:** declares none (pages own events); `registry.js` wires every page's `listens` in `startPages(ctx)`.

**Slots:** declares none; `Slot` renders any page's slot.

**Boundaries** (`tools/bundle/lint-rules.mjs`): app/ is the shell, known by its folder: no page imports any of it.
It imports `#sdk`, `#shared/`, `#core/`, each area through its door (`#areas/<area>/index.js`), its own files and,
of the pages, only `#pages/index.js`. `options/` and `reset/` are areas only the shell uses, so they stay here.

**Tests:** `tests/page/app/registry.test.mjs` (registry, events, slots, tabs, feature flags, stylesheet order); `tests/page/app/options/page-options*.test.mjs` (the Settings menu, its row kinds and hints, and each tab: [Tests](../../.agents/skills/hermretro-dev-page/references/settings.md#tests); `page-options-rows` reads the sources); `tests/page/app/reset/page-reset.test.mjs` and `tests/page/app/reset/page-reset-flows.test.mjs` (the factory reset: choices, confirm, steps, restart, Benchmark part, route recovery); every other `tests/page/**/page-*.test.mjs` drives the shell through the built bundle.

## Adding a tab

Tabs belong to a page, not to the shell: see "Adding a tab here" in that page's README.md, and
[Adding to the page](../../.agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page).

## Returning to a studio

The shell can draw its navigation from memory. A live, completed first-run response confirms the studio
before `#core/returning.js` reads passive status and game metadata on that route in parallel. The continuation
keeps the current connection, profile and deletion revision. The verified operation covers historical
installation completion. Settings, Refresh, new installations and repair can still request tool checks.
Healthy returning visits check setup, status and the visible library every 150 seconds while visible.
Active installation, error recovery and player updates keep their own schedules.
