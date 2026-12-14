# areas: the studio-wide features

**Holds:** one folder per feature that pages and the shell both use, each reached only through its `index.js`
door, which exports what others use and nothing more:

- `games/`: a game on the shelf: the `Cartridge`, its states and labels (`model.js`), its cover and title screen
  (`game-image.js`), the prompts about it (`game-prompts.js`), the shelf the player reads (`games-shelf.js`) and the
  reads let go when a game is removed (`removed-games.js`).
- `models/`: the model browser, starred models, provider logos, the catalog, options, defaults, choices and the
  start plan, for Build, Benchmark, setup and the OPTIONS menu.
- `player/`: the one studio player kept across pages (`stage.js`, `query.js`, `use-studio-emulator.js`), the
  player's prefs, captures and the Build player's visit.
- `update/`: updating hermretro from the page (the header chip, the corner card, the update dialog and its steps,
  the release notes, the state pages read as `shell.pluginUpdate`, and the lock pages check while it runs).
- `setup/`: the studio's installation and maintenance (below) and the Chromatic's setup (`device-setup.jsx`).

**Tabs, events, slots:** none; an area is used, not shown on its own.

**Boundaries** (`tools/bundle/lint-rules.mjs`): anything outside an area imports it only as
`#areas/<area>/index.js` (`node tools/bundle/lint-page.mjs --fix` rewrites an import the door already exports);
inside one, files import each other directly. An area imports `#sdk`, `#shared/`, `#core/`, its own files and
other areas' doors, never a page or the shell: `setup` uses `models`, `player` and `update`; `player` uses `games`.
An area only the shell uses stays in `app/` (`options/`, `reset/`).

**Tests:** `tests/page/areas/update/page-update.test.mjs` (the update chip, busy guards, reload and retry),
`tests/page/areas/models/build-model-player-unit.test.mjs` (the model catalog), `tests/page/areas/setup/` (setup), `tests/page/areas/player/` (the player), `tests/page/app/registry.test.mjs` (the player's visit); the page tests cover
the rest through the bundle.

## setup: the studio's installation

On a new installation the studio shell opens the welcome screen from here. The first-run RPC owns consent, installation progress and verification across Desktop restarts.

- `first-run/route.js` finds the current installation through passive reads. `first-run/use-first-run.js` attaches to its installation, waits for its studio route and performs verification.
- `first-run/screen.js` shows the install manifest, live progress and provider choices. After the provider decision, `studio-page.js` opens the local New Game draft with `first-run/install-status.js` in the navigation bar. Emulator opens the bundled cartridge through `first-run/demo.js`. Verification enables the connected composer immediately or leaves the demo running until the user returns to Build.
- `first-run/providers.jsx` discovers models on the studio route through Hermes and saves an optional local preference.
- `first-run/image.js` embeds Hermes’s image toolset settings for the studio.
- `first-run/settings.js` provides profile, tool, provider and image generation maintenance and the optional Chromatic setup in plugin settings.
- `repair-banner.js` opens plugin settings when a game step needs repair.
- `install/install-status.js` reconciles the install's admission for callers checking whether update or repair can run. `device-setup.jsx` reviews the optional ModRetro download and hardware opt-in for Options, plugin settings and games.
