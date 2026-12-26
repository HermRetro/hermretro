# areas: the studio-wide features

**Holds:** one folder per feature that pages and the shell both use, each reached only through its `index.js`
door, which exports what others use and nothing more:

- `games/`: a game on the shelf: the `Cartridge`, its states and labels (`model.js`), its cover and title screen
  (`game-image.js`), the prompts about it (`game-prompts.js`), the shelf the player reads (`games-shelf.js`) and the
  reads let go when a game is removed (`removed-games.js`).
- `models/`: the model browser, starred models, provider logos, the catalog, options, defaults, choices and the
  start plan, for Build, Benchmark, setup and the Settings menu.
- `player/`: the one studio player kept across pages (`stage.js`, `query.js`, `use-studio-emulator.js`), opened on a
  game from anywhere (`open-emulator.js`), the player's prefs, captures and the Build player's visit.
- `chromatic/`: the user's own Chromatic in the emulator's place, live and recorded (below).
- `update/`: updating hermretro from the page (the header chip, the update dialog and its steps,
  the release notes, the state pages read as `shell.pluginUpdate`, and the lock pages check while it runs).
- `setup/`: the studio's installation and maintenance (below) and the Chromatic's setup (`device-setup.jsx`).

**Tabs, events, slots:** none; an area is used, not shown on its own.

**Boundaries** (`tools/bundle/lint-rules.mjs`): anything outside an area imports it only as
`#areas/<area>/index.js` (`node tools/bundle/lint-page.mjs --fix` rewrites an import the door already exports);
inside one, files import each other directly. An area imports `#sdk`, `#shared/`, `#core/`, its own files and
other areas' doors, never a page or the shell: `setup` uses `models`, `player` and `update`; `player` uses `games` and
`chromatic`.
An area only the shell uses stays in `app/` (`options/`, `reset/`).

**Tests:** `tests/page/areas/update/page-update.test.mjs` (the update chip, busy guards, reload and retry),
`tests/page/areas/models/build-model-player-unit.test.mjs` (the model catalog), `tests/page/areas/setup/` (setup), `tests/page/areas/player/` (the player), `tests/page/areas/chromatic/` (the Chromatic), `tests/page/app/registry.test.mjs` (the player's visit); the page tests cover
the rest through the bundle.

## setup: the studio's installation

On a new installation the studio shell opens the welcome screen from here. The first-run RPC owns consent, installation progress and verification across Desktop restarts.

- `first-run/route.js` finds the current installation through passive reads. `first-run/use-first-run.js` attaches to its installation, waits for its studio route and performs verification.
- `first-run/screen.js` shows the install manifest, live progress and provider choices. After the provider decision, `studio-page.js` opens the local New Game draft with `first-run/install-status.js` in the navigation bar. Emulator opens the bundled cartridge through `first-run/demo.js`. Verification enables the connected composer immediately or leaves the demo running until the user returns to Build.
- `first-run/providers.jsx` discovers models on the studio route through Hermes and saves an optional local preference.
- `first-run/image.js` embeds Hermes’s image toolset settings for the studio.
- `first-run/settings.js` provides profile, tool, provider and image generation maintenance and the optional Chromatic setup in plugin settings.
- `repair-banner.js` opens plugin settings when a game step needs repair.
- `install/use-install.js` reconciles the install's admission for callers checking whether update or repair can run. `device-setup.jsx` reviews the optional ModRetro download and hardware opt-in for Options, plugin settings and games.

## chromatic: the Chromatic in the emulator's place

To the computer a Chromatic is a camera and a microphone. The page opens both itself, after its own dialog, and the
backend only stores what it records ([Recording the Chromatic](../../.agents/skills/hermretro-dev-architecture/references/installed-games.md#recording-the-chromatic)).
The page looks for devices only when someone opens the connection dialog.

- `connect-dialog.jsx` asks before every connection. `devices.js` finds the Chromatics by the names they give
  themselves, opens one exactly as it is (320x288, never scaled) and says what to do when it does not open.
  The microphone must match the device group or a unique player number. A shortened Mac name also works with
  a single pair. If the sound belongs to another player or the match is ambiguous, the page opens only the camera.
- `chromatic-button.jsx` gives the install notice its Record action (`recordAction`). It opens the connection dialog
  wherever the game's emulator is visible. Otherwise it brings up the emulator and waits up to 30 seconds for its
  button. The request expires if the studio connection changes or the game is replaced.
- `session.js` holds the one Chromatic a window shows, whichever page is open. It lets go of it two minutes after its
  view was last on screen, when hardware tools are turned off, the game is removed or the studio connection changes.
  The dialog and saves check the instance that `device_recording` returned for this game. A recording goes on out
  of view, marked on the Emulator's tab, and is saved after an hour.
- `feed.js` keeps the picture and the sound. Until its own questions are answered a Mac sends black pictures and
  silence, so there the camera is opened again until a picture comes, then the sound, and that once more when the
  window is next in front and it was silent so far. To start the first replay in sync on a Mac, wait for the
  first audio packet, even a silent one, or at most half a second.
- `picture.js` and its worker give back the game's own 160x144 pixels, four times their size as the emulator's
  recordings have them. The worker is `worker.js` and `decoder.js` as text: nothing in them may reach their module.
- `recordings.js` runs one encoder (`encoder.js`) at a time. It keeps a rolling 30 seconds by video time
  or sends a clip to the backend piece by piece (`clip.js`). `replay.js` reads complete MP4 fragments across
  deliveries and keeps the key frame before the cutoff. Saves and microphone retries share that history.
  Complete fragments stored on disk survive a crash or a
  change of studio connection. A failed rolling buffer leaves Record and Screenshot available, and Stop still
  saves the clip. A late failure belongs to the clip that sent the piece.
