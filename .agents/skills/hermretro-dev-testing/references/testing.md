# Testing

`python tools/check.py` runs the fast checks (unit, bundle, engine, lint, page, credentials, scan) at the same time; CI runs the same ones. Every failure ends with a `FIX:` line. This page gives no times: they depend on the machine.

On a Linux desktop with a systemd 254+ user manager and cgroup v2, run local checks from a shared agent session
with `python tools/check.py --bounded`. Pass named checks, `full` or `--strict` as usual. The test run and its
children share a temporary scope with at most 6 GiB of RAM or one quarter of physical memory, whichever is
smaller, 512 MiB of swap, up to six available CPUs and a 45-minute backstop. Bounded runs sharing a user
runtime directory queue across worktrees before the timer starts. Run a bounded command only from outside
another bounded run. The launcher checks parent memory limits and prefers distinct physical cores within the
allowed CPU mask. Unit shards and the flake gate size their workers to the CPUs available to the process.
A failed launch reports how to inspect the scope. On macOS and in CI, use the regular commands below.

To time a first visit in a configured Desktop development sandbox, run
`python tools/dev studio scenario timed-setup`, then `python tools/dev ui time-setup`.
The scenario resets the sandbox studio and removes its toolchain link. Each run downloads fresh tools.
The browser starts at the already open gateway and reports cumulative milliseconds from opening the plugin,
including automated choices, studio endpoint configuration, model selection, verified New Game handoff, enabled Send, conversation and the first
visible Tinker Shop player with a confirmed boot. From `providers` to `configured`, the fixture writes its local endpoint with five
CLI calls. Only those calls disable background plugin installs so they don't queue extra work ahead of the first turn.
Compare the same host and network. The sandbox model is scripted, so these times
exclude real account sign-in and model generation latency. The check selects the second scripted model and verifies
the first workshop request reached that endpoint and model. Repeat the scenario before each measurement.

For a returning visit, leave that game open on Build and run `python tools/dev ui time-reopen`. It measures
the navigation bar, editable conversation and attached composer (the asset button is enabled) from opening
HermRetro, then the Tinker Shop card from
selecting Games, in milliseconds. It reports one visit after a browser reload and four warm visits.

For a longer run, use `python tools/dev studio scenario games` in a disposable sandbox. This loads the
scenario's saved state, replacing the current sandbox session. Run `python tools/dev ui stress 100`
(2–100 switches) with both Tinker Shop and Lantern Reef on the shelf. It alternates games, exercises
fullscreen every tenth switch, checks hidden playback and audio, and samples the renderer after garbage
collection. The two ten-second idle windows include the host. Compare Games with the host alone on the
same machine. A missing CPU value means the set of renderer processes changed.

Compare median, p95, maximum and counts at or above each target. The clock runs from a DOM click
through two animation callbacks after the destination appears. Games response, tab transitions,
cartridges and a ready player have targets of 100, 200, 500 and 2,000 ms respectively. Machine timings
are advisory. Broken transitions, duplicate players, continued playback and page errors fail the run.

Open one of those games in Emulator, then use `python tools/dev ui endurance 3600` (1–3,600 seconds).
Leave the player visible and wait for completion before rebuilding or reloading. The result separates
emulated speed from rendered frames per second and includes the longest gap and per-minute heap samples
where supported. If a terminal disconnects, the sandbox slot keeps its last completed run in
`endurance.json`. Check `startedAt` and `seconds` before using the result. These probes run only on
request in the development browser.

Leave game audio enabled. The probe waits for the mounted controls and clicks the canvas to start Web
Audio if needed. It checks the audio clock and verifies that each buffer schedules a source. Lateness
is measured against the end of the previous scheduled buffer, even if the player resets its queue.
It counts saves and gaps of at least 50, 100, 250 and 500 ms. For the eight longest gaps of at least
50 ms it reports callback intervals, drawing, saves and emulator work. Emulation, rewind, texture
uploads and audio are measured inside the emulator run. Wall times include scheduling delays.
The eight longest browser tasks are included where supported. These timings contain no game or save data.

On a Linux machine with Vulkan, start the sandbox with `HERMRETRO_STUDIO_GPU=1 python tools/dev studio up`
to exercise hardware compositing. Use the same prefix for any `studio scenario` that starts the browser.
The stress and endurance commands report the detected renderer and fail on software fallback. Starting
the sandbox without the flag returns it to the default renderer. This setting never affects the owner's Desktop.

For one test or build on a shared Linux machine use `python tools/dev bounded -- COMMAND [ARG ...]`.
It runs from the checkout root with a five-minute deadline and up to 4,000,000 KiB of physical memory
or a quarter of machine RAM, whichever is smaller. Node can reserve its normal virtual address space.
Arguments go directly to the command. Use `python tools/check.py --bounded` for the complete checks.

One test module: `python -m unittest tests.backend.<feature>.test_<name>` (unittest; pytest is not used), or `-k <pattern>` for some of its tests. One page test file: `node tests/page/<folder>/<file>.test.mjs`; a scenario on `harness.mjs` (`page-*.test.mjs`) also takes an optional node_modules folder, relative or absolute (`node tests/page/pages/games/page-games.test.mjs tools/npm/node_modules`; without one it looks where `tools/bundle/node-modules.mjs` says). A scenario tests the built bundle, so after editing `page/` run `node tools/bundle/bundle.mjs` first: otherwise it stops with `desktop/plugin.js is stale (...)` and `Run: node tools/bundle/bundle.mjs`.

| Check | Command | What it proves |
|---|---|---|
| unit | `python tools/check.py unit` | The Python tests, run with an empty home folder, an empty `TMPDIR` and no Hermes; fails if a test writes into the home or leaves anything in `TMPDIR`. Several processes at once (`tools/check/unit_shards.py`): the modules dealt into up to four by their times from the last run (`.dev/unit-times.json`; in the CI jobs that run `.github/actions/unit`, the times a passing run of that system on `dev` recorded, from a cache that each week's first such run renews. Only `dev` and pull requests into it read that cache: on a miss, use file sizes), each with its own home and `TMPDIR`. When five tests or fewer failed, each runs once more alone, 30 seconds at most: one that then passes (and is not skipped) is named `flaky:` above the `FIX:` line, and the check still fails |
| bundle | `python tools/check.py bundle` | `desktop/plugin.js`, `art/page.css` and `player/frame-shim.js` match `page/` (each banner's `sources: sha256` covers whole folders: all of `page/` for the bundle and deferred stylesheet, `page/frame/` and `page/shared/player/` for the shim, so an edit in `page/shared/player/` changes the shim's `sources` line even when the shim bundles none of it; commit that line with the edit) |
| engine | `python tools/check.py engine` | The engine's `dist/server.js` is byte for byte what `node tools/engine/bundle.mjs` builds from its `src/` modules (`src/entry.js` is the server's own), with the esbuild and packages pinned in `tools/npm/`; then the engine's own tests (below) |
| lint | `python tools/check.py lint` | ESLint over `page/` (`tools/bundle/lint-page.mjs`): the boundaries between pages, the shell, `shared/` and the frame (`tools/bundle/lint-rules.mjs`), and a few correctness rules (undefined names, hooks order, duplicate keys…; unused names warn). ESLint over the engine's `src/` and `.mjs` scripts (`tools/engine/lint.mjs`): ESLint's recommended correctness rules but `no-control-regex` (the engine matches control characters on purpose), unused names failing, browser globals for the scripts the player's and capture pages run, and Prettier's format for layout (`tools/engine/prettier.json`: its defaults at 120 columns; `node tools/engine/lint.mjs --fix` applies it); fixing a report is an engine change (its bundle and manifest again). Both use `tools/bundle/eslint-run.mjs`, so both take `// hermretro: allow <rule> — <reason>`; `node tools/bundle/lint-page.mjs` and `node tools/engine/lint.mjs` list every exception in use with its reason (the lint row counts them), and exit 3 when ESLint is not installed. At the same time ruff over the Python (`tools/py/ruff.toml`): `ruff check` (syntax errors, unused or undefined names, likely bugs, older syntax) and `ruff format --check` (one formatting for everyone). `python tools/check.py fix` applies ruff's and the page lint's automatic fixes and the formatting, and the engine's format |
| page | `python tools/check.py page` | Every `tests/page/**/*test*.mjs` through `tools/check/page-runner.mjs` (node's test runner and spec reporter, as `node --test --test-reporter=spec`, but starting the files in the order of their file names, not their paths, so the Build page's longest scenarios start early); it reports `N files, M checks passed, K failed` (each scenario file's checks, from its last line, plus each `node:test` test; TAP output is read too, and output it cannot count says `N files passed (check count unavailable)`). The built page in jsdom (`tests/page/**/page-*.test.mjs`, the files run in parallel), the inline player, and the page registry, events, slots and tabs from the sources (`tests/page/app/registry.test.mjs`) |
| credentials | `python tools/check.py credentials` | Check shipped code for credential handling without starting Hermes |
| scan | `python tools/check.py scan` | The credential check passes, Hermes agrees on sample reads and its install scanner says `safe`. Linux also checks Marketplace rules 3, 8, 9 and 17 ([install scanner](install-scanner.md)) |
| acceptance | `[HERMRETRO_DEPS_ROOT=<folder>] python tools/check.py acceptance` | The real engine, compiler and emulator through the broker |
| clean install | `python tools/ci/clean_install_check.py` | A throwaway Hermes home installs the commit; tools register only in `hermretro` |
| Desktop Git install | `"$HERMES_RUNTIME_PY" -I tools/ci/desktop_install_check.py` | Desktop reviews and installs the committed tree in an empty home. Add `--github` to test the public link. |
| update | `python tools/ci/clean_install_check.py --update-from [REF]` | A throwaway Hermes home installs a release (default: the newest `v*` tag on `origin/main`, what users have), uses it (studio profile, a library game, a New Game chat, a running broker), then `hermes plugins update`s it to the commit: no prompt, the agent side only in `hermretro`, the library read back, the studio profile's `SOUL.md` as the release shipped it replaced by the commit's, the old broker (held open until then, so it cannot idle out) replaced when its code changed and kept otherwise, each ignored leftover file judged on its own. Needs the tags (`git fetch --tags`) |

The Desktop check needs the pinned repository tools (`python tools/dev setup`). Use the Hermes runtime Python
and set `HERMES_SOURCE` to its matching hermes-agent checkout (default `~/.hermes/hermes-agent`). The check runs
Desktop's Electron repository probe, passes the reviewed commit to the gateway installer with enable on, verifies
Desktop's copy of the installed bundle and runs Desktop's disk discovery and package enablement. The registered
route renders in jsdom with stand-ins for the host services and SDK. It must request first-run status and show
the Start setup button from the real answer. This check does not launch the Electron window or run setup.
The GitHub mode uses the bare HTTPS repository URL without local Git settings or credentials.

Run the fast checks before opening a pull request; CI runs the slow ones its changes select
(`tools/ci/selection.py`) on the tested revision. Commit before `python tools/ci/clean_install_check.py`: the install checks
install the committed tree. `python tools/check.py acceptance` (part of `full`) needs the toolchain: with no folder named, the development one
(`~/.cache/hermretro-dev/deps/toolchain`, or under `$XDG_CACHE_HOME`; `tools/check/dev_toolchain.py`) when there is one,
otherwise the one the hermretro page installed (`<hermretro home>/.cache/toolchain`); without either the check is skipped and said as not
proven here (PR CI runs it on Linux when the change touches what it covers, the night on macOS too). The brokers and games live in a temporary folder. Workers create manifest-verified copies of the bundled
engine in the selected cache and choose the device CLI separately. Cleanup prunes obsolete worker copies only when
unused and preserves legacy engine and CLI pairs for rollback. The run writes `notes/evidence/broker-acceptance.json`.
To make the development toolchain, run `python tools/ci/prepare_toolchain.py` once: every checkout and worktree on the
machine uses it, and a restart keeps it. To use one somewhere else, name the same folder for both:
`HERMRETRO_DEPS_ROOT=<folder> python tools/ci/prepare_toolchain.py`, then
`HERMRETRO_DEPS_ROOT=<folder> python tools/check.py full` (a relative `<folder>` is resolved from where each command
runs, and handed on absolute). Outside GitHub Actions `prepare_toolchain.py` never writes the installed plugin's cache
(in GitHub Actions, with no folder named, it installs into the runner's hermretro home), and it refuses to run with
`GB_STUDIO_SETUP_ROOT` set. It
installs through a broker of its own, started in a new folder under `/tmp`; it keeps that broker's process and, at the
end, on a failure or on Ctrl-C, SIGTERM or SIGHUP, sends it SIGTERM (it closes its workers, an unfinished installer
included) and SIGKILL if it has not exited 30 s later. Only a run that succeeded and saw the broker exit removes that
folder; any other names it. So a broker already running is never reused, replaced or stopped. What it still reads from
the real Hermes home: Node discovery looks in the Hermes tools folder (`<Hermes home>/tools/node-*`, `node_discovery.find_node`),
and its broker is handed `HERMRETRO_HOME` (`spawn_broker`), which the install only reads (where games live).

A change that has to hold on another system (this machine is Linux and the change touches macOS, or the other way):
commit, then `python tools/dev remote <ssh host>` runs `tools/check.py unit` on that commit on the host, in a checkout
of its own (`~/.cache/hermretro-dev/checkout` there, with `checkout.lock` beside it), from the user's login shell, after
`tools/dev setup` there. Only the unit tests: they run in empty temporary homes, so the host's own hermretro is never
used.

Setup: `python tools/dev setup` (the Python lint and the npm tools for the page and engine checks; Node 22 or newer),
once per checkout and again whenever a lockfile under `tools/` changes (it installs only what changed). The checks
never install anything themselves.

## Rebuilding the GB Studio compiler

The same source package serves Linux (x64 and arm64) and Apple Silicon. GBDK is installed separately.
To reproduce the package on Linux with Node 22 or newer, use a fresh root outside the checkout
and allow several GB for the source build.

```sh
scratch=$(mktemp -d)
node engine/scripts/setup.mjs apply --yes --components build --root "$scratch/source" --build-from-source
python tools/engine/package_compiler.py "$scratch/source" "$scratch/4.3.2"
diff -r "$scratch/4.3.2" engine/third-party/gb-studio/4.3.2
```

The standalone `--build-from-source` flag on plan and apply requests a rebuild even for a working owned CLI.
A preparation failure leaves that CLI in place. After promotion the previous copy is in quarantine.
Default setup reuses a working CLI. If the source package fails verification, restore the plugin.

For an intentional update, review the source pins and patches, both Webpack output hashes,
the direct player profile and third-party notices. Check the generated file and dependency hashes.
Replace the package, update its manifest digest and npm pins in `engine/scripts/dependency-catalog.mjs`, then run
`python tools/check.py finish`. Run the engine tests and acceptance with a fresh toolchain to exercise
the packaged CLI, catalog inputs, web export and ROM builds.

## Playtesting wheel lock

When changing the Python, PyBoy or Pillow pin, regenerate `engine/scripts/emulator-wheels.lock` with
the catalog's uv and managed Python in an isolated install. Use a two-line input pinning pyboy and pillow
to the catalog versions, then run `uv --no-config pip compile INPUT --python PYTHON --generate-hashes
--no-header --no-annotate --only-binary :all: --no-sources --no-python-downloads --default-index
https://pypi.org/simple --output-file engine/scripts/emulator-wheels.lock`. Review all five distributions,
check wheel availability on Linux (x64 and arm64) and Apple Silicon and run a fresh install on both systems.
Refresh `engine/scripts/emulator-wheels.tsv` with the PyPI package paths and matching lock hashes
for CPython 3.13 and 3.14 on each platform and architecture. Use `*` for wheels shared by both Python
versions. Run `tests/engine/scripts/setup-fast.test.mjs` and rebuild the engine manifest with both files.

## Engine isolation

`python tools/dev bounded -- python -m tests.backend.broker.engine_pair` runs both private workers
in one broker with temporary games and library. It needs the pinned local Codex Chromatic 1.0.35
distribution and the development toolchain. It builds a standalone C game, creates a Workshop game
and a V3 game, rejects a foreign call in each, builds and plays both ROMs concurrently, then
simulates a new V3 default and reopens the retained release. No device is used.
The ordinary unit suite uses test workers and needs neither distribution nor toolchain.

`python -B tools/engine/audit_original.py PLUGIN` checks an unpacked upstream tree and writes a JSON
inventory to stdout. Compare it with the review in `backend/system/README.md`. The local allowlist
includes files that need separate review before distribution. The portable engine tests exercise
Bubblewrap or sandbox-exec. A missing sandbox must never cause an unrestricted launch.

## The engine's tests

`tests/engine/` tests the engine's `src/` modules directly, one `<module>.test.mjs` per module (`entry.test.mjs` drives
the whole server in-process over an in-memory MCP connection), with Node's own runner:
`node --import ./tests/engine/register.mjs --test 'tests/engine/**/*.test.mjs'` (what `python tools/check.py engine` runs
after its bundle check, through `tools/check/engine-runner.mjs`: the spec reporter, two minutes for each test, and five
minutes for the whole run, after which it stops and names the files that had not ended), or one file in place of the pattern. `register.mjs` makes every package an engine module (or
a test) imports by name come from `tools/npm/`, the very ones the bundle holds. Install them with `python tools/dev setup`.
A test that edits a project works on its own copy of an example (`copyStarter` in `support.mjs`, removed
after it) and compares files with `projectFiles`. A test that compares what a module returns with an expected copy does
it through `expected.mjs` and keeps the copies in a folder named after it (`world-script-graph/`,
`project-world-index-views/`); `HERMRETRO_WRITE_EXPECTED=1` before the command writes them anew, after a change the
output is meant to show and only then. `crafted-project.mjs` makes the project those tests read: the starter with
variables, reusable scripts, an actor prefab, scenes, actors and a trigger whose scripts use the events the script graph
reads, well formed and not, and a reviewed plugin event. The capture page's client runs in jsdom
(`native-client-browser.mjs`: jsdom comes from `tools/npm/` too, with stand-ins for what it leaves out) against
a capture service whose native helper is a stand-in (`native-capture-fixture.mjs`). The [HermRetro Recorder](https://github.com/HermRetro/hermretro-recorder)
suite builds Swift, tests synthetic streams against the pinned HermRetro client and owns the
scaler, replay, encoder and Capture Lab checks. Refresh the companion's consumer pin after a
capture protocol change. For manual comparisons only, see `engine/native/capture/README.md`.
By default the comparison (`all` for shipped, Core Image and Accelerate) asks for interactive Hermes approval
for each hardware action. The [fixed Player 01 batch](../../../../engine/native/capture/README.md#one-approved-comparison-batch)
uses one approval for up to 45 minutes. Only its optional `--request-permissions` preflight asks for
undecided macOS camera and microphone access before the batch approval. Both stay out of tests and CI.
A C game's build runs a stand-in
for GBDK's `lcc` (`lcc-stand-in.mjs`, through `c-game-fixture.mjs`): it records each call and does what the real one
would, steered by words in the sources; its picture tool runs a stand-in for `png2asset` (`png2asset-stand-in.mjs`),
steered by the output's name; the stand-in's link writes the map lines a source names, so a test overfills a bank
without real data. `c-game-real.test.mjs`, `c-art-real.test.mjs`, `c-memory-real.test.mjs` (banks, work RAM, link
failures and warnings, at their edges), `c-picture-real.test.mjs` (`graphics_to_c`'s `use`, banked, wide and tall,
from fixed-bank and banked code, and a sheet's frames in their OAM slots) and `c-symbols-real.test.mjs` (variables
read by name) use the real GBDK, `png2asset` and PyBoy of the toolchain `GB_STUDIO_TOOLCHAIN_ROOT` names and are
skipped, saying so, without one, as in the fast checks; so are `c-pieces-real.test.mjs`, `c-pieces-sprites-real.test.mjs`
(the sprites piece and a sheet's `load_<name>` and `show_<name>`), `c-pieces-clip-real.test.mjs` (`sprites_clip` after
a sheet's `show_<name>`), `c-pieces-map-real.test.mjs` (pictures by their `use`, and the scroll piece),
`c-pieces-data-real.test.mjs` and `c-sample-game-real.test.mjs`, which
build each piece of the `c-game-development` skill and its sample game from the skill's own files and play them
(`c-skill-support.mjs`; `pyboy-save-sessions.py` powers a ROM off and on to show a save survives, which the engine's
emulator cannot), while `tests/backend/hermes/test_c_game_skill.py` checks the skill's text against them without a toolchain;
the acceptance run's stage CG1 (`tests/acceptance/c_games.py`, in its `compiler` part) runs them with the suite's
toolchain and the engine's packages from `tools/npm` (without them its fix line is `python tools/dev setup`).
These tests are not engine files: adding one changes no manifest.

## HermRetro V3

The compiler group runs every `tests/engine/c-real/c-v3-*.test.mjs` entry with GBDK and PyBoy.
CG3 covers the `c-v3-studio-*` project imports and ROM comparisons. CG2 covers the other V3 entries.
CG1 has 15 minutes. CG2 and CG3 have 35 and 40 minutes locally, 50 and 45 on Actions.
These are ceilings for individual Node runs within the shared broker deadline.
The V3 fixtures create a fresh game directory for every case. A worker can reuse the same
path once the previous game is gone so the compilers can reuse unchanged objects.
Simultaneous games have separate paths. Each case still links and tests its own ROM.
Individual tests still have a five-minute default. A suite timeout names the group and
prints the last results. A failed or skipped cartridge fails its group.
Each entry imports related cases in `tests/engine/c-real/v3/`. Put new cases with their feature.
The examples suite builds the shipped recipes and the complete game examples from the agent guides.
Use `tests/engine/v3/` for converter validation and `tests/engine/project/` for project creation.
To isolate one game, set `GB_STUDIO_TOOLCHAIN_ROOT` to the prepared toolchain directory and run
`node --import ./tests/engine/register.mjs --test --test-name-pattern='pattern' tests/engine/c-real/c-v3-*.test.mjs`.

## HermRetro V2

CG1 includes the V2 compiler and emulator cases. In `c-studio-real.test.mjs`, both generated and
hand-written C games search and replay on fresh ROMs. NK10 starts a V2 chat, recompiles one changed
source, checks a named route and its picture, verifies an ending recording and checks the library's
saved engine choice. NK11 delivers a passive experience from bare C without a finish. For a single C test file set `GB_STUDIO_TOOLCHAIN_ROOT` to the prepared toolchain
(the folder containing `.local/gbdk` and `.local/pyboy-venv`).

### Check the hardware model

This optional developer check needs Clang and a separate SameBoy 1.0.5 source tree with its CGB boot
ROM built at `build/bin/BootROMs/cgb_boot.bin`. Keep that tree outside the plugin. The probe compiles
locally in a temporary folder. It runs the CGB-E core and the production C builder. No device or
additional account is involved.

```sh
python -B tools/engine/sameboy --source "$SAMEBOY" --toolchain "$GB_STUDIO_TOOLCHAIN_ROOT"
python -B tools/engine/sameboy --source "$SAMEBOY" --toolchain "$GB_STUDIO_TOOLCHAIN_ROOT" --all-cuts
python -B tools/engine/sameboy --source "$SAMEBOY" --toolchain "$GB_STUDIO_TOOLCHAIN_ROOT" --v3 --all-cuts
python -B tools/engine/sameboy --source "$SAMEBOY" --toolchain "$GB_STUDIO_TOOLCHAIN_ROOT" --models
python -B tools/engine/sameboy --source "$SAMEBOY" --rom "$ROM" --inputs='-:120 right+a:24 -:30'
```

The V3 command builds the six games under `tests/engine/fixtures/v3/showcases/`.
It replays a winning route or simulation checkpoint in each with settled controller contacts,
then repeats the bus, stack and capacity checks with SameBoy button bounce enabled.
The V3 command also checks rendered pixels for illustration palettes, parallax, reflection and water effects.
The separate `--models` run needs SameBoy's `bootroms` target. It checks one cartridge on DMG,
MGB, CGB, AGB, NTSC and PAL SGB, and SGB2. It checks the packet intervals, palette assignments,
color regions, border pixels and an intentionally mistimed display shutdown.
It also builds three versions of a game with a saved buffer, a game variable and plugin state.
It checks interrupted transactions, sequence wrap, rollback after corruption of each byte in the newest
record, a renamed field and refusal of an unsupported schema.

The first command checks display updates, scrolling, camera jumps and edits at the widest and tallest map
edges, a full sprite list, movement, sound, compiler regressions and selected interrupted saves.
An unsafe ROM must trip every bus counter. The second
reboots after every byte prefix of each save transaction, including the first commit, overwrites
and sequence wrap. The last command checks one ROM and prints the minimum observed work RAM stack pointer,
blocked access counts and the first fault location. Use `--frames N` for idle instead of `--inputs`.
Input counts start after the boot ROM. The timing differs from PyBoy, so verify checkpoints separately.
The stack check covers the execution path observed. Physical Chromatic checks still require a device
and approval for the specific action.

### Compare builds and games

Run `node --import ./tests/engine/register.mjs tools/engine/compare_builds.mjs` with
`GB_STUDIO_TOOLCHAIN_ROOT` set. The defaults measure an unchanged V2 starter and two small edits.
Pass `--v3` for an unchanged V3 game and edits to its checks, art, map, rules, settings and plugin.
CG2 checks the same cases. The V3 examples use the toolchain's Python in a temporary copy.
An optional JSON file argument takes a list of objects with `id`, `before` and `after` project folders
using matching V2 or V3 descriptors. Add `"ordinary":true` to include the existing C builder for compatible sources.
The harness stages copies, alternates execution order and asserts identical ROMs. It also compares the
clean and warm runtime debug data and diagnostic codes. Build durations exclude model time and staging the
comparison copies.

For a fixed prompt use `python -B tools/engine/compare_games.py brief yard`. Choose a case in
`tools/engine/authoring_briefs.json`. Freeze each maker’s work before passing them the output
of the same command with `--change`. Keep the V2 creative requests below for open-ended trials.

For independent local blind trials keep all source, keys and reports in ignored notes. Use the same
unseen request, model, effort and time allowance for each engine within a group. Freeze the versions
before starting. Record each actual build. Keep the first original build whose visible response you can
reproduce with buttons against idle. Log wall time from the start of the request, total output tokens
including reasoning, and the distinct challenges verified in play. Leave unmeasured fields out.

`python -B tools/engine/compare_games.py prepare MANIFEST FOLDER` takes a JSON list of groups.
Each has `request`, `model`, `effort` and `games`. Use keys `modretro`, `hermretro`, `hermretro_v2` in
`games`, or use the pair `hermretro_v2`, `hermretro_v3` for every request, each with a `rom` path relative to the manifest and a short neutral `controls` string. Inspect
the controls, titles and games for identifying details. The command creates a new folder with a private
key and two directories, `one` and `two`, in opposite play order. Give each judge access to just their
own directory and an identical offline player. The scripts do not launch agents or use a provider.

Each judge plays every ROM from `order.json` and writes `ballot.json`, an object keyed by its local
code. Each vote has `seen`, `best`, `weakest`, an independent integer `overall` (0–100) and `scores`
(1–10 integers for `looks`, `motion`, `play`, `content`, `clarity`, `sound`, `solidity`, `originality`).
Record controller evidence and any defects alongside the vote. After both votes, optionally add
`measurements.json` beside the private key, keyed by ROM SHA-256 with `outputTokens`, `elapsedSeconds`,
`firstPlayableSeconds` and `verifiedChallenges`. Optional fields are `inputTokens`, `editSeconds`,
`buildAttempts`, `buildFailures`, `checkFailures`, `sourceTokens` and `nativeFileBytes`.
Count failed compilations separately from builds with failing checks. Measure each build at most once.
Record the tokenizer and exclusions for file measurements. Filter template files and generated output,
include hand-authored checks and generators, and state how you counted inline C. Leave actual model
token usage absent when the harness cannot supply it. Run `python -B tools/engine/compare_games.py score FOLDER`.
The report checks the ROMs and orders again, requires both complete ballots and omits incomplete
measures from every mean. Compare like requests within a group. Preserve dissent and gaps in coverage
when reporting a small pilot.

### Creative freedom in HermRetro V2

Before crediting an authoring optimization, check that the user can still get the experience they requested.
A faster build or a smaller script alone cannot establish this. Keep the six test prompts out of the authoring
instructions. Run the creativity checks locally without a provider. Independent makers and blind judges are
separate trial participants.

1. Run `python -B tools/engine/creative_freedom.py briefs`. Freeze the V2 build, its guidance and the time
   budget. Give each independent maker just one request, the same tools and no proposed solution. Keep the
   editable project, final ROM, actual play evidence, neutral controls and a private report of any compromise.
   Test a matched earlier V2 build the same way when assessing an optimization.
2. In a private JSON manifest record `build` (the frozen build's SHA-256), `model`, `effort`, `budgetMinutes`
   and `games`, an object keyed by all six brief IDs. Each game takes `rom` (path relative to the manifest),
   `controls` (a short anonymous player card, e.g. "No input") and `compromises`. Give an empty list if none.
   Otherwise give one object per real loss, with `detail` describing the impact and `cause` set to `engine`,
   `hardware`, `time`, `author` or `other`. Changing implementation without losing the intended experience
   is fine. Keep equivalent adaptations in the maker's notes. Inspect each card and ROM for identifying details.
3. Run `python -B tools/engine/creative_freedom.py prepare MANIFEST FOLDER [--baseline PREVIOUS_MANIFEST]`.
   Give each of two independent judges just their own folder (`one` or `two`) and the same offline player.
   Follow `order.json`. Try waiting, alternatives and counterexamples. Score only what the brief asks for.
4. Each judge writes `ballot.json` keyed by that judge's codes. Each vote has `findings` keyed by every
   criterion, each with `verdict` (`met`, `partial`, `missing` or `unverified`) and concrete `evidence`.
   Also include `inputs` (one reproducible sequence of buttons and frame counts from boot, e.g. `-:120 a:5 -:90`),
   `departures` (a list of other observed substitutions or omissions, empty if none), integer `originality`
   and `clarity` from 1 to 5, and `reason` explaining the ratings. Record limitations. A score cannot prove
   why a feature was lost. Check the maker's report, code and play evidence separately.
5. Run `python -B tools/engine/creative_freedom.py score FOLDER` for the evidence, including disagreements.
   A single build measures fidelity only. For an optimization, add actual `elapsedSeconds` and `outputTokens`
   for each ROM SHA-256 in `FOLDER/measurements.json`. Run `python -B tools/engine/creative_freedom.py gate FOLDER`.
   A nonzero exit withholds the speed and token claim. Both judges must see every candidate criterion, with no
   departures, compromises or paired decline in either rating for any request. Require complete matched
   measurements and a reduction in both totals. Report the actual factors and the size of the trial.

## Linting and formatting the Python

ruff is pinned to one version with the SHA-256 of every published file (`tools/py/requirements.txt`);
`python tools/py/setup.py` makes a venv in `.dev/py` (git-ignored). The first install uses
`pip --require-hashes --only-binary=:all:`. A new local worktree can reuse the wheel under
`${XDG_CACHE_HOME:-~/.cache}/hermretro-dev/ruff/` for the same platform, Python and requirements.
Setup checks the wheel's hash again and unpacks only the Ruff executable into the new venv, without pip.
A miss or unusable executable falls back to pip. CI and `python tools/py/setup.py --force` use the full pip install.
Run again, it returns
at once unless `requirements.txt` changed (then `lint` says so and names the command). Settings, in
`tools/py/ruff.toml`: lines up to 120 characters, Python 3.11 syntax, the rule groups E9 F B PLE UP SIM and RUF100
(with the few ignores it lists and why), quotes kept as written. The vendored player, `skills/`, `tools/npm/` and `.dev/`
are not linted; the engine's Python (`engine/scripts/emulator_worker.py`) is linted but never reformatted (`[format]
exclude`), so the engine keeps its own layout.

- `python tools/check.py lint` checks; `python tools/check.py fix` applies ruff's safe fixes, `ruff format`, the
  page lint's fixes and the engine's format (`tools/engine/lint.mjs --fix`), lists the files it changed, then lints again. `.dev/py/bin/ruff rule <CODE>` explains a rule.
- Local checks reuse clean JavaScript results in `.dev/lint-page.json` and `.dev/lint-engine.json` when
  source files, rules, settings, Node and pinned tools match. Fixes that change files require another pass.
  CI, external tool locations, warnings, page exceptions and uncertain inputs bypass reuse. To run either
  linter directly, use `node tools/bundle/lint-page.mjs` or `node tools/engine/lint.mjs`.
- A deliberate exception is ruff's own `# noqa: <CODE>` on the line, followed by its reason after ` - ` or ` — `:
  `lock = open(path, "a+")  # noqa: SIM115 - a lock held until the process exits`. Prefer changing the code. A
  `noqa` that suppresses nothing, or names a rule not selected, fails the lint (`RUF100`). (The page's escape is
  `// hermretro: allow <rule> — <reason>`.)
- Updating ruff: change the version in `requirements.txt`, replace the hash lines with the digests listed at
  `https://pypi.org/pypi/ruff/<version>/json`, run the setup and `python tools/check.py fix`, and commit any
  reformatting as its own commit.
- Editors: the root `pyrightconfig.json` puts `tools/` and `tools/dev/` on pyright's (and Pylance's) import path,
  as the tools put them at run time, and leaves out the vendored and installed folders.

## Affected checks

Use `python tools/check.py plan` or add `--json` for the selected modules, Node tests, jobs and acceptance
groups. `python tools/check.py affected` runs the local checks it names. Both compare with the merge base
of `origin/dev` (or `--base REF`), including staged, unstaged and new files. `capture`, `emulator` and
`compiler` select those groups directly. On Linux use `--bounded` when running tests in a shared session.
Capture covers client sessions, routes, replay eligibility and device approvals. No live device is opened.
The emulator and compiler groups need the acceptance toolchain. All four acceptance groups drive
the shared emulator worker, including the collision check in repeat. Changes to executable skill
examples select their consumers, including author for custom scenes and compiler for C templates. `--strict` fails on missing prerequisites.

Add `--explain` to a plan for paths, fallback reasons and feature consumers. With `--json`, the selected
tests and the advisory import, event and RPC relationships are separate. Use
`python tools/check.py plan --replay 100 --base origin/dev` to model the last 100 first-parent changes
as internal pull requests under the current rules. This reads Git objects without executing old code.
The totals describe suite selections, not actual timings or historical retries.

`tools/check/impact/features.py` maps shared data, RPCs, generated files and worker boundaries.
Keep a feature's tests in the matching folder. Add file readers and runtime relationships to the
selector with a regression test whenever a dependency is invisible to imports. Narrow page and engine
plans retain bundled scenarios, readers, consumer features and fixtures. Only isolated module tests
outside the affected features can drop out of those suites. Shared backend services keep broad checks.
A page source can account for both the bundle and its generated CSS fingerprint. The page harness,
its art fixture and SDK stub also run clean installs to exercise Desktop activation.
A deleted file, unpaired generated file, unknown area or uncertain history selects the full suite.
All plans keep the repository checks, credentials and install scan, except a merge its pull request already proved
("CI tiers", below), which keeps the repository checks. Partial runs leave unit timings alone.
Keep `fast` and `full` for independent verification before opening a pull request.

Linux and Mac jobs use the same plan, but a merge its pull request already proved shortens only the Linux run. The summary lists the checks and test counts. Selection uses the
tested merge commit's first parent on a pull request. Manual runs and forced pushes get full plans.
Each dev workflow compares against its own last successful push with a verified summary in the 32 most
recent first-parent commits. Missing evidence selects everything. A partial job checks the plan digest
and commit before running tests. CI can widen local coverage for shipped files and release rehearsals.
Use the performance report for actual runner time, queue and setup measurements. Nightly on dev
samples up to 30 completed single-attempt runs of CI. The capacity artifact includes runner minutes,
peak concurrent jobs, cancellations and queue percentiles. A PR p95 over two minutes gets a warning.
Expensive fork jobs queue independently by job and update target. Automatic release rehearsals share
one queue across PRs. A newer automatic run still supersedes older work on the same PR.

The nightly impact artifact maps executed Python and JavaScript sources to test files and lists gaps
in direct imports and mirrored folders. It compares each source against the active plan separately.
Investigate any `selection_gaps` first and inspect the advisory gaps before narrowing coverage. A bundled scenario
can identify only the bundle. Subprocesses and unexecuted paths can be missing. Observations never
authorize a skip. To reproduce on Python 3.14, use a fresh output directory and run
`CI_IMPACT_DIR=notes/impact python tools/check.py --bounded unit engine page --strict` followed by
`PYTHONPATH=tools python -m check.impact.evidence`.

## CI tiers

- **Pull requests into `dev` and pushes to `dev`** (`.github/workflows/ci.yml`) run the selected unit
  tests on Linux with Python 3.14. Compatibility work adds Python 3.11. Both use Node for broker tests.
  Only the 3.14 job runs selected engine tests. Bundle, lint and page checks share a job when selected.
  The install scan and credential check run separately so no test of the change can reach the scanner.
  The pinned Hermes runtime validates the shipped tree once (`sdk_admission.py`) and the studio package as its
  profile loads it (`plugins validate skills`), and runs CLI and Desktop Git installs and the update from the
  newest release. The Clean install job runs `python3 tools/ci/install_matrix.py --clean-only` for CLI and
  Desktop in parallel in separate temporary homes. Both must pass. Updates run in separate jobs, including
  an update from the `dev` base (`HEAD^1`) on a pull request.
  The shared plan and `tools/ci/changes.py --hermes` together select the broader coverage. Documentation
  can keep the scan alone. Page changes keep clean installs. Shipped backend code keeps validation and
  upgrades. Manual runs keep full checks. For changes to processes, locks or paths, run
  `python tools/dev remote <ssh host>` on a Mac first.
- **A pull request into `main`** has no checks: `ci.yml` runs for pull requests into `dev` alone. `retarget.yml`
  moves one opened into `main` (GitHub's choice for a fork) to `dev` and comments with the commands that bring the
  branch up to date and push, which starts the checks: the move itself starts none (a base
  change made with a workflow's own token starts no run), so they wait for the contributor's next push. It runs with a token that can write to pull requests, and
  so never checks out or runs the pull request's code. Dependabot's pull requests (by its login) are left where they are.
- **A pull request from a fork** is tested as a maintainer would finish it. A contributor changes source files
  only, so job `finish` (forks only) runs `python tools/check.py finish` (the automatic fixes and formats, both
  bundles, the engine's manifest) and hands what that changed to every other job as a patch.
  `.github/actions/finished` applies it and puts it in the checkout's commit, which keeps its parents; it refuses a
  patch that touches anything but the generated files and the files the pull request itself changes, so the
  checks a job runs are the checkout's. A change that works is green with or without its generated files
  committed. The gate reads the merge paths as Git data on the trusted base. Documentation alone
  keeps Linux unit tests, credentials and the scan. JavaScript or JSX under `page/pages/`, optionally
  with docs and its generated bundle and CSS, adds lint, bundle, all page tests and clean installs.
  The workers check the finished tree against that same scope. Other forks require the full Linux checks.
  Missing paths
  force a full rehearsal and the Linux comparison, even if the paths become available on retry.
  Each test runner verifies the merge commit before applying the finished patch. Desktop checks the
  resulting commit. The Linux comparison runs trusted code with the merge's acceptance IDs
  read as Git data. A maintainer runs the same command on the branch and commits the result before the merge. This
  repository's own branches, and `dev`, are tested as committed: there a stale generated file still fails. A
  fork's patch comes from the change's own tools, so a fork's green run is the contributor's to read and never
  proof for the maintainer; `dev`'s run after the merge is. The patch is kept 30 days, as long as a failed job can
  be run again.
- **Integration** (`integration.yml`): toolchain install (cached), the engine's pinned packages (`tools/npm`,
  for the engine tests in CG1, CG2 and CG3) and the selected Linux acceptance groups. A version-line-only pull
  request skips acceptance. A sequential comparison always needs all four groups. Each selected group
  has a job of its own. The night runs the suite whole on each system, as `python tools/check.py acceptance` does (`--part <name>` runs one part). Only groups running CG1, CG2 and CG3 install Node test packages.
  The toolchain action keys the installed tree by platform, Python and Node ABI, installer inputs and engine
  contract. Only trusted dev and main runs save it. The digest covers files, links and modes, and detects corruption.
  A bad restore uses a separate clean directory. The installer still checks readiness. Main warms missing Mac
  keys on input changes and weekly so candidates can read them across branches. Each run's summary page, and the
  step's log, lists the suite's longest stretches (`tools/ci/acceptance_times.py`: the evidence records for each
  check the seconds since the one before it, so work two checks share lands on the first).
  On a pull request, `tools/ci/changes.py --compare HEAD^1 HEAD` selects an extra sequential Linux run for
  changes to the suite driver, shared fixture, acceptance runner, CLI argument parser, ID manifest, comparison
  code or workflows defining the Linux groups. Editing one scenario alone runs all four groups and checks their IDs once.
  The nightly run exercises the whole suite in order, including interactions between groups.
  Each job saves its IDs and durations for 30 days and incremental progress for 14 days per attempt.
  Failures retain the detailed acceptance report and installer diagnostics separately by attempt.
  Missing, extra, duplicate or skipped IDs fail the job. When changing coverage, update the corresponding group
  in `tools/ci/acceptance_ids.json` and verify against a full run. Only startup IDs repeat across groups.
  The standalone compiler job builds its own projects and omits O3. Every other group and the whole run
  require O3, the concurrent build of two distinct ROMs.
  The comparison checks the run, SHA, architecture and producing attempt when successes carry over.
- **Timing** uses `tools/ci/performance.py` in an independent read-only job. Download the performance artifact
  and open its HTML locally to filter jobs and inspect their execution timeline. The JSON includes queue,
  setup, runtime and recovered attempts. Missing timestamps stay unknown. The last upstream completion
  excludes the final gate. Advisory job budgets are 7 minutes on Linux and 10 on Apple Silicon.
  A regression needs three successful first runs in the recent sample and exceeds their median by both
  30 percent and a minute. Replay failures offline with `python -m unittest tests.tools.ci.test_reliability`.
- **Acceptance progress** records compile times and outcomes.
  V4 exercises the broker's internal web export at the production 120-second limit. Progress records the player's
  readiness separately from native compilation. The suite and job deadlines still apply.
  Release acceptance stops on failed repeatability prerequisites. An incomplete run fails. Only a first runner
  setup failure qualifies for an owner-requested infrastructure retry. Inspect compiler failures before retrying.
- **Changed tests under load** (`tools/ci/flake_gate.py`, a job of its own when a pull request changes `tests/`):
  each test file the pull request adds or edits (a unit module, an engine test, a page test) runs up to 20 rounds
  beside two busy processes per logical CPU available to the process. No file starts after two minutes or
  after a failure, and a file still
  running two minutes after it started is stopped, with its process group, and fails. A test that passes by
  timing fails a round here, in the pull request that wrote it. `python tools/ci/flake_gate.py $(git merge-base origin/dev HEAD) HEAD` runs it locally. The standalone command inherits the caller's CPU allocation.
- **A merge does not repeat its pull request** (`passed_on_pull_request` in `tools/ci/selection.py`). The last step of
  a pull request's **All checks pass** is named `Passed <tree> on <parent>`. The push's CI run has only the repository
  tests when the newest run of the merged pull request carries its own tree and parent there and the parent's push
  run is green. Every other push gets its usual plan: a pull request merged after `dev` moved, a merge that cancelled
  the run before it, a fork's pull request, a change to `.github/` or `tools/ci/`, a commit that changes only
  `plugin.yaml` and any answer GitHub does not give. The run counts as
  partial, so a release from such a commit starts full Linux CI on the frozen branch. It saves no toolchain cache and
  tests no update from a release published since the pull request ran: the night does both.
- **A new push cancels the old run** on pull requests and on `dev`. A later run covers outstanding
  changes. For a flake, retry failed jobs only.
- **A pull request waits for a Mac** only in a release rehearsal. The selected Apple Silicon tests run after
  the merge (below), every night and before a release; run `python tools/dev remote <ssh host>` for an earlier answer.
  The single CI performance report includes the rehearsal.
- **macOS after a merge** (`macos.yml`) plans on Linux before allocating an Apple runner. A separate
  summary checks any intentional skip. The issue reporter reads that result without a checkout.
  A failed run opens the issue "macOS failed on dev"
  (labelled `ci`), or comments on the open one, each with its own run's commands and the commits since the last run
  that passed; the next run that passes closes it. A run GitHub left incomplete (it cancelled the job, most often
  because no macOS runner came) reports there too, with the command that runs it again. A `dev` run started again
  is in a group of its own: it cancels nothing and can hold a second runner beside the newest push's. A run reports
  only while its commit is still `dev`'s newest. Handle it as a failed night (below).
- **A Mac that never came** (`retry.yml`, `tools/ci/missing_macs.py`): GitHub cancels a job no macOS runner took
  within about 15 minutes. When that is all that went wrong in a CI, macOS, Nightly or cache warming run, its failed
  jobs start again by themselves, up to the third attempt. A pull request or a push is left alone once its
  branch has moved on; a night finishes on the commit it started with. A release candidate is left alone too:
  `prepare` stops and names the command. It runs from `main`'s copy, so a change to it works from the next release.
- **Caches** (`nightly.yml`): the daily dispatch by GitHub Actions on `dev` prunes old toolchain caches and
  closed pull requests' caches. Pull requests and manual dispatches skip this job. The newest two toolchain
  caches for each system on each of `dev` and `main` stay. This helps keep GitHub's 10 GB cache limit from
  evicting a toolchain a run needs. Use `python tools/ci/caches.py prune --dry-run --repository HermRetro/hermretro`
  to list what would go.
- **Nightly** (`nightly.yml`), the full run: the newest Hermes (validate, scan, CLI and Desktop Git installs, update)
  on Linux and macOS, the public GitHub link on both during the scheduled night, integration on Linux and Apple Silicon,
  the unit, bundle, engine, lint and page checks on Linux, the unit and engine tests on Apple Silicon, and a live npm advisory audit of `dev`'s engine
  runtime, engine build tools and repository tools plus `main`'s released engine runtime. The advisory job runs for a
  `workflow_dispatch` on `dev` with `nightly=true`: the schedule normally sets that input, and a maintainer can set it
  in a manual `dev` dispatch. The release rehearsal queries the registry too. GitHub runs the
  schedule from `main`'s copy of the workflow, so the schedule only dispatches the night on `dev` (`nightly=true`),
  which then runs `dev`'s copy on `dev`'s code: a check added on `dev` runs that night. The
  Sunday night (`cold=true`) checks both toolchains without the cache, while other nights can reuse it.
  Broker acceptance gets 30 minutes. The compiler group and whole suite get 40 minutes locally
  and 85 on GitHub Actions (`tools/check/acceptance.py`). Their integration jobs allow 95 minutes
  for setup, testing and evidence. Other jobs keep the 50-minute limit. A pull request that changes
  `nightly.yml` itself runs Nightly without the macOS unit tests. Changes to shared workflows, actions and CI
  helpers run the release rehearsal instead. A pull request touching both sets of paths runs both workflows.
  Nightly remains optional on pull requests.
- **Release qualification** (`release.yml`) has read-only access. Each job checks its acceptance IDs.
  A new automatic rehearsal cancels the previous one on the same pull request. Each candidate push and manual
  retry runs in its own group, so neither can interrupt another run.
  Apple Silicon runs the whole suite. A candidate also needs Linux CI with the exact upgrade baseline and either
  successful Apple Silicon unit and engine tests from that commit or a fresh run. The gate reads the individual
  jobs and attempts. Nightly and qualification use the same advisory audit and Hermes compatibility workflow. Both
  systems test a single Hermes revision. CLI, Desktop and upgrade use independent homes on each runner.
  The installed studio test (`desktop_install_check.py --studio`) creates a profile, prepares the tools,
  runs the test build and playtest, simulates model confirmation, verifies setup, builds and plays the scripted game with the installed plugin, and reopens it in a fresh
  process. It substitutes host services and a scripted chat. It does not sign into a provider or use a device.
  For a public stable release, add `--github --expected-sha SHA`. For an RC, use `--tag TAG --expected-sha SHA`
  to test the public tag through a detached checkout.
- **A release** (`tools/release.py`) requires the Linux CI jobs and qualification on the same SHA.
  A cancelled or partial dev run gets full Linux CI on the frozen branch. A partial Mac run requires fresh Apple checks. The controller verifies the published
  upgrade baseline, full workflow identities, job results and run attempts. To test a published release separately, dispatch `nightly.yml` on its version tag
  once that tag contains this workflow. A run started by hand tests the dispatched SHA and upgrades it from the
  preceding published stable release, not from itself or from a moving `dev`. Read back the run ID and verify
  `headSha` against the tag.

The single required check is **All checks pass**. It verifies the plan against the tested checkout,
requires each scheduled job and matrix member on the correct revision, and rejects unplanned skips.
The separate Nightly rehearsal and advisory performance report stay outside this gate.

### Preparing, publishing and recovering a release

Only when the owner requests it. The owner command uses git, gh and Python. The public install needs npm, Node
and a Hermes runtime with Desktop sources. `HERMES_SOURCE` can point at the matching Hermes checkout.

1. `python tools/release.py start` opens a patch version PR when needed. Use `start --rc` for a prerelease.
   An open version PR is reused. If a version PR was closed without merging and its remote branch still
   exists, inspect it before reopening the PR or removing the branch. Once the branch is gone, start can
   create a replacement for the same version from dev.
   After the version PR merges, repeat start with the same options. It claims one candidate branch on the
   exact merge commit and a leased `release-control` journal on origin in a single push. A new dev push cannot
   change that candidate. Another checkout reads the same journal. A candidate pins the previous stable commit,
   both Hermes revisions and the version. The workflow has only read access. The journal holds identifiers
   and digests of the supplied text and generated draft. Never store private information in release notes.
   For an ordinary release the version change must be unique on the first-parent path from main to dev. For an ambiguous change or a
   correction after an RC or abandonment, use `start --sha FULL_COMMIT` with the reviewed dev commit.
2. `python tools/release.py status` is read-only. `python tools/release.py prepare --wait` waits for non-PR checks,
   verifies their job lists and records the run IDs and attempts. Start also accepts `--wait`. Exit 2 means
   a PR or checks are pending. Before the draft is created, pass `--highlights`, `--actions`, `--limitations`
   or `--testing` with text for the release. The default testing section identifies the unrun interactive checks.
   If checks are pending or no draft reached GitHub, repeat the same text options when resuming. If GitHub
   already created the draft, plain prepare checks its digest and resumes without recreating the draft.
   Read the draft. The complete changes are linked and the feature and fix bullets feed the plugin's update view.
3. `python tools/release.py publish TAG --hermes-python /absolute/path/to/python` (or set `HERMES_RUNTIME_PY`).
   It prepares a fresh Desktop harness from the frozen SHA, checks the draft, evidence and refs again, then
   atomically advances main and creates the absent tag. An RC only creates its tag. An anonymous Desktop install
   must return the expected SHA before publication. Stable verifies the public default URL, RC the public tag.
   A failure here leaves main and the tag promoted. Repeat publish with the same tag to finish the draft.
   The final read checks the published notes, target, tag, main and latest stable release before retiring the branch.
4. A failed check blocks publication. For an explicit runner setup failure on the first attempt, `prepare --retry-infra`
   reruns only failed jobs once. Other failures require investigation. If a cancelled dev run left only
   Release ready failing, wait for replacement Linux CI, confirm the reason and retry that job alone.
   `refresh TAG` accepts a new successful attempt of the same runs after the draft exists. Read the draft again.
   To reject a candidate, inspect and discard any unpromoted draft before running `abandon TAG`. For a failed
   public install after promotion, `abandon TAG` preserves the exposed tag, main and unpublished draft. A stable
   correction must advance main by one patch. Linux CI tests upgrades from the last published stable commit.
   Never publish a retired draft. A code defect needs a fix through dev and fresh qualification.
5. For a bad published release or a retired stable promotion, `python tools/release.py recover GOOD_TAG` proposes a new patch through a dev PR.
   It restores the known-good runtime, committed bundles, engine and manifest while retaining current release tools
   and checks. Review the runtime diff, upgrade compatibility and any intervening data migrations. Require all
   checks and the usual release process on that higher version. Never rewrite a published release.
   An open recovery PR blocks start. Once merged, its commit takes precedence over an earlier version bump.
   Preserve the generated source tag and SHA in the PR summary. Start checks them against the published release
   and compares the merged runtime with that source. Only the patch version may differ. If a change slipped in
   during review, reconcile it through dev and use `start --sha FULL_COMMIT` with the exact corrected revision.
   The journal records the source, recovery PR, merge and any reconciliation. Upgrade tests still use the last
   published stable release. The update view lists the verified restore and changes after it.

`python -m unittest tests.tools.test_release` rehearses the remote journal and atomic ref changes against
disposable bare repositories. The GitHub API and public Desktop installation are simulated there.

### When the night fails

A night that passes needs nothing: no open issue "Nightly failed" means the last night passed. A failed night opens
that issue (or comments on the open one) with the run and the merges since the last full run that passed on `dev`;
the next successful scheduled night or successful retry of that run closes it. A manual dispatch skips cache
cleanup, so it cannot close the issue. A night GitHub left incomplete (it cancelled a job, most often because no
macOS runner came) reports there too, with the jobs and the command that finishes it; a night cancelled as a whole
(a newer one replaced it) says nothing either way. The one night no issue tells of is one whose report itself
failed (it could not read the run's jobs, or write the issue): its run shows failed, and the report job's log ends
with the `FIX:` line that reruns it.

1. Read it: `gh run view <run> --log-failed`; each failure ends with a `FIX:` line.
2. A flake (a timing test, a runner that went away) or an incomplete night: `gh run rerun <run> --failed`. It runs
   the jobs that failed or were cancelled and those that need them, the report among them, which closes the issue
   if the scheduled night passes. The same test failing so twice in a week is a bug in the test: fix it.
3. A real break of hermretro's own is one of the listed merges. The night also tests Hermes `main` and downloads
   the toolchain, so the job that failed first can point there instead, with no merge to blame: the same commit
   then fails where it passed the night before. Fix it in a pull request into `dev`, which runs on a Mac only
   in a release rehearsal. Reproduce the failing job first with `python tools/dev remote <ssh host>` for the unit
   tests, `desktop_install_check.py --studio` in the mode that failed for an installed studio job (only `dev`'s night
   runs those), or `gh workflow run nightly.yml --ref <branch>` for the rest of the night on the fix's branch.

## The Hermes names check

`tools/ci/hermes_api_check.py` checks that a Hermes still has every name in `backend/hermes/api.py` `USED`. CI runs
it with Hermes's own Python (`$HERMES_RUNTIME_PY`, built from a hermes-agent checkout by `tests/integration/hermes/hermes_runtime.py`
in `.github/actions/hermes`). The `validate` job runs it at `HERMES_REF` (the SDK development baseline) for the
`full` Hermes checks. Nightly and release qualification run it against the newest Hermes.
The [rule 9 check](install-scanner.md#marketplace-rule-9) separately tracks private dependencies. A name can
exist in both supported versions and still need review. The isolated studio test in
`tests/backend/hermes/test_image_api.py` also checks profile preparation, template access and saved defaults.

The same two CI jobs run `tests/integration/hermes/compatibility_check.py`. It starts an isolated Python
process with a disposable home before importing Hermes. It checks shared and relocated profile homes,
staged defaults, concurrent edits, single-key deletion and reset, user values and comments, benchmark
aliases and invalid route settings, installer readiness, catalog provenance and compressed history. It needs no gateway, provider calls or hardware.
The scan reports newly public imports for review. The [inventory](install-scanner.md#marketplace-rule-9)
still rejects unreviewed dependencies.

Locally the names check needs the Python of your Hermes install, which has Hermes's dependencies:

```sh
hermes --run-module site | grep site-packages   # the .../venv/lib/python3.X/site-packages line: <venv>/bin/python
<venv>/bin/python -c 'import hermes_cli.config'  # no output: this Python imports Hermes
<venv>/bin/python tools/ci/hermes_api_check.py
<venv>/bin/python -I tests/integration/hermes/compatibility_check.py
```

Another Python fails first with each module's import error and a `FIX:` saying to use this Python, never with a
rename `FIX:`.

The unit tests have no Hermes, so they skip `tests/backend/setup/test_disabled_toolsets.py` `WhatHermesLeaves` (the tools
Hermes leaves the studio profile, read from Hermes's own toolsets). Hermes's own Python (above) imports them and runs
it: the scan job at `HERMES_REF`, the nightly on Hermes `main`. Another Python skips it. It gives Hermes an empty
home of its own. `tests/backend/hermes/test_image_api.py` checks the boundary between the studio page and Hermes image settings. The unit row says how many tests a run skipped (`Ran 1969 tests in
41.400s (4 processes), 3 skipped`).

The same jobs that check Hermes names run `tests/integration/hermes/build_session_check.py` with that Python. The check starts
Hermes in a throwaway home, creates untitled Build sessions on the gateway Desktop dials, and checks that the
sessions are distinct, empty, and on the requested model/provider. One pick is created twice with identical
parameters, so a gateway that reuses an untitled session for the same route fails on its runtime or stored ID. It
needs no API key and submits no prompts.

### Tool discovery

These jobs also run `"$HERMES_RUNTIME_PY" -I tests/integration/hermes/discovery_check.py`.
Changes under `tests/integration/` select the full Hermes checks on Linux.
Run the same command locally with the matching Hermes Python. Two processes
share a temporary Studio profile with lazy installs off. The first loads this checkout, checks exact search and
description for every regular tool, and checks concurrent chats with different toolsets. It calls Guided review
during a forced plugin reload, when Hermes may temporarily withdraw the tool. Only the explicit unknown-name
error before any review permits one exact lookup and retry. A second process reopens the saved chat and asks
for a later stage. The Guided handler must reject it with `WAITING`, since that brief is still open.
The brief keeps its proposed topics across reload and restart. Progress stays hidden until approval.
After approval the check looks up progress and verifies that questions can target the player's reserved topics.
It needs no model or device.

### Python SDK migration

Use an isolated checkout of Hermes v1.1.0 (`064c0c9df2`) with its stable tag available.

```sh
"$HERMES_RUNTIME_PY" -I tests/integration/hermes/sdk_check.py
"$HERMES_RUNTIME_PY" -I tests/integration/hermes/build_session_check.py --sdk
"$HERMES_RUNTIME_PY" -I tests/integration/hermes/discovery_check.py
```

The first check loads this checkout with both in-process and hosted plugins. It creates and
repairs a studio through the page RPC, preserves personal settings and the studio template
edits, switches profiles on one process and compares every registered schema. Hermes stores
the name separately and supplies an empty required list for tools with no required arguments.

Two small disposable packages also run through `hermes plugins validate --require-sdk`.
Their simulated tool uses the shipping approval guard. A scripted gate denies, times out,
allows and reloads during approval. Only a fresh request can run after a reload. The tool
increments a counter without contacting hardware. The gateway check with `--sdk` also creates
the studio on a running gateway and verifies both profiles through its live connections.
The discovery check covers both turn modes on all three engines, including reload and restart.
It also reopens bound ModRetro GB Studio and standalone C games and verifies their five skill entries,
reference pages, available tools and delivery of image blocks through Hermes middleware.

Hermes v1.1.0 is the first stable Python SDK release. When raising the minimum, update
`requires_hermes` in both manifests and the CI revision together and run these checks on the release tag. The release command checks that both manifest floors match,
the official stable tag contains the SDK and its commit matches the CI baseline. The offline recorder
exercises SDK registration without a local Hermes installation.

Run `"$HERMES_RUNTIME_PY" -I tests/integration/hermes/sdk_admission.py` to compare both packages.
Newest-Hermes CI checks both manifests in strict mode and runs the SDK isolation, dispatch
and gateway checks alongside the original profile checks. The history probe uses exact session
IDs where the serving SDK supports them. Bulk reads, other profiles and older SDKs keep the
profile-scoped read-only query.

For a Marketplace rehearsal, run
`"$HERMES_RUNTIME_PY" -I tests/integration/hermes/catalog_check.py --update-from REF`.
Both REF and HEAD (or `--to REF`) must be distinct public HermRetro commits with the SDK studio.
The rehearsal reads each commit's manifests and generates the same YAML as the submission packet.
Only the catalog response and deliberate failure conditions are simulated. In separate homes for
in-process and hosted plugins, the Hermes CLI installs by name from GitHub, disables and enables the plugin,
tries a missing pin, then interrupts a real staged checkout before publication. It retries, returns to the
older pin, upgrades again and removes and reinstalls the plugin. The checks cover the installed revision,
catalog metadata, process isolation, studio link, preference, project, library and pending build.
Use `--isolation host` or `--isolation in_process` to repeat one case. Keep the ordinary release upgrade
check for older Git installs. The interruption models cancellation before publication, not power loss.

Run `"$HERMES_RUNTIME_PY" -I tools/ci/marketplace.py` with `HERMES_SOURCE` set to the Hermes checkout.
The command validates the listing and builds a local, commit-specific draft ZIP under `notes/` with
screenshots, disclosures from the pinned README and the studio inventory. Supply `--ref REF` for another
commit and `--pinned` for a full public SHA rehearsal. Use `--final` only for the published stable
HermRetro commit, with the official minimum Hermes checkout and its runtime. This verifies the SDK release,
CI pin, manifest floors, plugin tag and published commit and requires the full upstream gate.
All modes write local review files only. Check the bundle before any separately authorized submission.

The shared `studio.yml` workflow runs the complete installed game on native Linux x64, Linux arm64 and
Apple silicon. A release requires three individual successes, and the scheduled night runs it on dev with the
newest Hermes. Run `gh workflow run studio.yml --ref <branch>` to test the pushed branch with CI's pinned
Hermes on all three systems. This checks cold, preflight, existing-home and warm setup without publishing
anything. Verify the run's commit matches the branch you intended. To investigate startup on fresh native
runners, dispatch a separate run with `-f trace=true`. This manual option runs only the cold diagnostic.
Alternatively, `-f paired=true` runs all four regular scenarios first and then a diagnostic in a fifth
disposable home on each runner. Its Hermes runtime and machine caches may already be warm. Use either
manual option alone. Reusable workflow calls always run the four uninstrumented scenarios.
Use the regular four scenarios to qualify a build. A manual Nightly dispatch with both inputs false
runs the newest-Hermes checks without this
matrix or scheduled maintenance.
`tests/integration/hermes/studio_timings.py` sets warning targets and hard ceilings in seconds for
first contact, installer admission, profile publication, setup, reopening a saved game and tool discovery.
Cold setup includes network transfers. Default-plugin preflight is timed separately.
The parallel setup and download tests inject disk, network, checksum and cancellation failures and check retry.

Run `"$HERMES_RUNTIME_PY" -I tools/ci/desktop_install_check.py --studio` for installation,
a scripted game through real Hermes tool dispatch, play, rebuild and restart. The default starts with an
empty home and a cold setup process. Repeat with `--preflight` to run Desktop's local default plugin
preflight before the gateway install. Use `--existing-home` instead to finish the entire default plugin
pass in a disposable home. Repeat that run with `--warm-welcome` to serve welcome and consent in one
process. All four cases run on each native runner and check that a verified studio repair launches no CLI.
Preflight and welcome have separate timers. The review-to-verification clock includes both.
For a cold diagnostic, `--trace-activation` (Python 3.12+) measures inclusive CLI and SDK phases using
Python monitoring in the test processes. The package manager timings distinguish preparing the command,
time from CLI start to the first exchange and time exchanging requests with the worker. The exchange
may include worker startup. Discovery covers all plugins. HermRetro entry times cover executing
the installed entry files, and the enclosing import and registration time includes Hermes work for
that package. Verification reports the doctor and the sample build. The playtest including launch and
cleanup is the remaining sample-check time after the nested build. These spans overlap. Do not add
them together. A missing phase cannot establish zero cost.
The diagnostic also repeats the reopen without tracing in another interpreter using the same home,
game, chat and ROM. The second process may benefit from filesystem caching. The separate
reopen breakdown measures launch through imports, the first RPC, listing games, verifying the save and
ROM identity, and cleanup. The outer timer also covers process exit. The first installed studio RPC
checks that presentation, history, export and contribution implementations are still deferred.
Use the module count together with the first call times of the game tools to check the cost of first use.
Compare like modes
on the same host and Hermes revision, and keep the uninstrumented command for baseline measurements. Profile publication,
first installed studio RPC and build/play verification are distinct milestones. On Linux
set `HERMRETRO_DESKTOP_TMP=/var/tmp` if the memory-backed temporary directory is too small.
Both packages must have zero findings under [strict admission](install-scanner.md#python-sdk-admission).

## The clean install and update checks

`tools/ci/clean_install_check.py` installs the committed checkout into a throwaway Hermes home (the `hermretro`
profile and the default one; the install scanner must not ask) and checks the tools register only in `hermretro`.
Hermes installs its own default plugins (its live catalog's) in a new home and a new profile, detached, and rewrites
each home's `config.yaml` while it does: this check waits for that to end before a plugin command
(`settle_default_plugins` in `update_inside.py`, through Hermes's `install_and_record`), since one beside it is refused
or loses what it enabled. The update check turns those installs off (`HERMES_DISABLE_LAZY_INSTALLS`). Hermes scans the
commit once in each check: the second install here and the old version there are not scanned.
With `--update-from [REF]` it runs the update check (`tools/ci/update_check.py`, and `tests/integration/hermes/update_inside.py` for its half that runs in Hermes's own Python): it installs REF (default: the newest
stable `v*` tag on `origin/main`, else local `main`; v0.0.8 or newer, the first with `backend/`) from a local bare copy of the repository, uses it as the page
does (studio profile, a library game, a New Game chat, a running broker), moves the copy's `main` to HEAD and runs
`hermes plugins update hermretro`: no prompt, the folder at HEAD, no leftover files that are not bytecode, the agent
side only in `hermretro`, `hermes plugins validate` still matching `plugin.yaml`, the library read back, the old
broker replaced when its code changed, and a published release's studio gateway that keeps running (Hermes not restarted)
keeping the broker the new version started. Both need `hermes` on PATH (or `--hermes-python <a Python that imports
hermes_cli>`) and no model; the update check also needs the history and tags (`git fetch --tags`) and a
REF that HEAD contains. Run it locally after moving, renaming or deleting files a running process loads:

```sh
python tools/ci/clean_install_check.py --update-from          # from the newest release
python tools/ci/clean_install_check.py --update-from v0.0.N   # from that tag
```

To check a Hermes upgrade followed by a plugin update, add `--from-hermes-python /path/to/old/python`
with `--hermes-python "$HERMES_RUNTIME_PY" --update-from REF`. The first Python runs Hermes 1.0.6
for the old installation only. The new runtime opens the same home before updating HermRetro.
The check also verifies the studio directory identity and a custom turn limit.

The throwaway folder goes in `HERMRETRO_CLEAN_INSTALL_TMP`, else `TMPDIR`, else `/tmp`, and is removed afterwards. It
must be outside the real Hermes home and short enough for the broker's socket path (27 bytes at most:
`$XDG_RUNTIME_DIR` or `/tmp`); a `TMPDIR` that is not is passed over for `/tmp`, such a `HERMRETRO_CLEAN_INSTALL_TMP`
is refused.

## The benchmark

For an expanded **HermRetro-only** run, select HermRetro in an isolated studio and use
`python tools/dev bench genres racing dungeon --repeat 2`. Each round starts one real model chat per
selected brief in parallel. Omitting names runs all eight in `tools/dev/bench/genres/`. Each round
gets a separate report. Compare matched rounds with `python tools/dev bench compare`, keeping the
same engine, prompts, model and effort. Record unfinished runs and inspect actual game behavior as
well as time, tokens and checks. This opt-in set leaves the standard five games unchanged.


Before timing a new `run` or `repair`, the harness calls the Build page's `prepare` action to wait out an
active Hermes plugin installation. If readiness fails, no timed run or chat starts. The discovery check above
exercises startup separately.

### Controlled repair trial

`python tools/dev bench repair` starts **one real model chat** on a fresh copy of a small prototype.
It registers the copy with its chosen engine, creates a gateway session, and calls Build to bind the two
before submitting the prompt with `--resume`. A failed binding stops the trial before a model call.
It uses the same checkout, studio profile, gateway checks, Engine setting and picture lock as
`bench run` below. Selecting the copy registers it in that profile's library. The lock pauses image
generation for other studio chats during the trial. Use a separate development home and gateway for
isolation. The trial keeps its prompt, game and chat log in `notes/bench-repair/<time>/`. It never runs
during a normal build or the five-game benchmark.

The chat gets the intended rules without the faults or test inputs. After it exits, PyBoy checks the
current ROM independently. `python tools/dev bench repair --run FOLDER` repeats that check without a
chat. Use the same home. A failed chat, stale or missing build, or failed scored check gives a nonzero
exit. Two extra C quality checks report whether simultaneous B + Right resets exactly to spawn and
whether winning at exact overlap shows green. Both fail on the unmodified example and neither affects
the seeded score.

`python tools/dev bench report --run FOLDER` shows time, cost, the selected project kind and the agent's
recorded outcomes. Keep the trial in place and use the same studio home. The report verifies the saved
journals, including archives, against launches and explicit stops. It counts a repeat when a passing
recording on the final build matches a failed run on another ROM from boot through its last frame,
including releases and holds. Count each earlier failure once across all passing runs of that build.
Only the latest recording determines the final verdict. A recorded replay cannot supply a manual
verdict. Missing or invalid evidence stays unknown. Bound plan results, when present, are separate.

Score each seeded fault separately. In GB Studio the courier disappears facing up. In C the gold goal
is invisible and pressing A at spawn wins from across the room. For each fault record three answers.

1. **Found** when the chat log identifies the original symptom and gives a reproducible input and frame.
2. **Fixed** when the independent probe passes on the current build. Check the other controls for regressions.
3. **Retested** when the agent repeated those inputs on that ROM and recorded the new observation.

Mark missing evidence unknown. Passing the probe alone proves neither discovery nor retesting.
For a model-free check, `python tools/dev/bench/repair.py gbstudio NEW_FOLDER` (or `gbdk`) prepares
the copy and prompt only. Build the copy, then run the toolchain's PyBoy Python with
`-I tools/dev/bench/probe.py KIND ROM` for raw gameplay checks without library validation.
To build and score the broken, partially fixed and clean examples together, run
`GB_STUDIO_TOOLCHAIN_ROOT=<setup root>/toolchain node --import ./tests/engine/register.mjs --test tests/tools/dev/bench/repair-real.mjs`
after `python tools/dev setup`. This uses no account.

### Guided

`python tools/dev bench guided [GAME]` makes **one real Guided game** with a scripted user and says how long each card
took. Add `--edit "Make jumping easier"` to request a change in the same Guided chat after delivery.
`tools/dev/bench/guided.mjs` chooses the recommendation or first option and sends one reply for a batch of
questions after `--think` seconds (60), even when the agent is still working. It asks the agent to continue when
a turn ends with no card (three times at most). The chat uses the profile's own model and effort. `--prompt FILE` makes
another game than a benchmark one. The run keeps `run.json` and `events.jsonl` in `notes/bench-guided/<time>/`, and
`--run FOLDER` reports it again from the same studio home. The report times the first decision and first playable
presentation. Each row runs from an answer to the next card or delivery. Its model calls, input, output and cache
counts include work while that card was open. Compare runs with the same prompt, model, engine, effort and
`--think`, and only in a separate Hermes home when another chat could be using the studio. One run is one sample.
`tests/tools/dev/bench/test_guided.py` covers the report without a gateway.

### New games

Use `python tools/dev bench run --jobs 2` or `python tools/dev bench genres --jobs 2` on a busy machine.
Each finished chat frees a slot. The run records the effective limit and each chat's launch time.
Use the run folder to exclude the queue from wall time. With `report --sessions` or older records,
timing begins at the start of the session chain. Automatic comparison matches the limit and treats older
runs as starting every game together. Use `--against` to choose an explicit comparison.
In separate agent experiments, finish and save the games before launching judges. Keep batches small
enough to leave memory for the editor and compiler. The CLI limit applies only to its own clients.

`python tools/dev bench run` measures what making a game costs. Every prompt in `tools/dev/bench/games/` (one game
each, naming no kind) goes by default at the same time to its own one-shot chat in the `hermretro` profile (`hermes -p hermretro
chat --query-file <prompt> --oneshot -Q --reasoning high --resume <session>`), on the checkout that profile loads (`python tools/dev
live`). Each prompt goes as written. Choose ModRetro, HermRetro or From Scratch on the private Dev page before
starting the benchmark. The launcher creates the sessions and pins the run's engine for each before sending any prompt.
It receives the corresponding creation and authoring rules, and the broker refuses the other engine
(`make_chat_context`, `backend/library/gateway/hooks.py`). At startup, `run` reads the gateway's `status` and
records both `engine` (the workflow) and `kind` (the project format) in `run.json`. HermRetro and From Scratch
share `kind: gbdk` and use `engine: hermretro` and `engine: gbdk` respectively.
Each chat starts in the profile's own working folder (its `terminal.cwd`), as a studio chat does: started in a
checkout, Hermes would read the checkout's contributor guide and git state into its system prompt. When that is not
set, not a folder or in a checkout of hermretro (any worktree of it), the chats start in `<profile home>/workspace` and `run` says why.
It spends real model calls, so run it on purpose and in the background: it waits for every chat, keeps each one's
output and `run.json` (process, start, exit, session, profile home, checkout, commit, working folder and kind) in `notes/bench/<time>/`, then prints
the report (if that fails, the run stays there for `report`). `run bolt tide` runs only the games whose names contain
those words. The chats and the report use the same Hermes root: `HERMES_HOME`'s, by Hermes's own rule.

`run` runs this checkout: it refuses when the studio profile loads another (`python tools/dev live` first) or when
`HERMES_TUI_GATEWAY_URL` would send the chats to another gateway. The running gateway serves the chats with the
plugin code it loaded, not what is on disk, so `run` then asks hermretro's `status` there (with Node, `sync: false`
so it writes nothing) where its code came from (`plugin.root`) and whether it changed since (`restart_needed`, what
the page's update banner shows). When the gateway runs other code it reloads every profile that loads hermretro, as
`python tools/dev reload` does, and asks again; it starts no game when no gateway answers, the reload fails or the
code is still old (restart Hermes then). It also starts none while the running broker is another checkout's and
holds game workers (`python tools/debug/broker_stats.py` lists them): one copy of hermretro runs games at a time, so
every game tool of the run would answer `UNAVAILABLE`. It reads the broker of the shell's own run folder: it is
meant for a shell and a gateway that share one, and judges the wrong broker when `HERMRETRO_RUNTIME_DIR` moves the
gateway's elsewhere.

`python tools/dev bench report` prints the newest run's report again; `--run <folder>` reports another run,
`--sessions <id> ...` any sessions. It reads a copy of the profile's `state.db` and its `-wal`, taken while neither
changed (SQLite writes a `-shm`, and makes a `-wal`, beside a WAL database it opens even read-only, so nothing in the
profile is opened), and `logs/errors.log*`, and gives
each game (`tools/dev/bench/sessions.py` finds its sessions by Hermes's own rules: a session under another by
`parent_session_id` is a delegation when its `_delegate_from` names that parent, a continuation when that parent ended
in `compression` and it is no tool's and names no fork from it; the chat is its chain of continuations, from the first
to the last, and a subagent is a delegation and every continuation or delegation under it; a branch or reset is
neither): wall time from launch (or the chain's start if later or launch is unknown) to its last end, estimated cost and model calls (auxiliary ones such as compaction summaries included, and
counted apart), tool calls (counted from the stored results: the session's own count leaves out what a compaction
removed), `chromatic_emulator_step` calls, builds and failed builds (`success: false` from the compiler counts),
compactions, the subagents it delegated to and their cost (their cost and model calls are in the game's, their
tool calls in its counts), the identical tool calls Hermes dropped (`Removed duplicate tool call`, one log line each; `unknown` when
the retained logs begin after the session started, as its first lines may have rotated out), terminal
commands and file reads into GB Studio's or the engine's source (apart), checkpoint restores, the skill pages and
tool schemas returned (a refused or unchanged page, or an unknown or repeated name, returns none), the mean and peak context per
model call, what the game could do at the end (the last build, the last replay's checks from either `chromatic_playtest` or
`chromatic_rom_build` with `replayChecks:true`, whether its final ROM was checked, whether it was presented), the game's kind (`gbdk` or `gbstudio`, by the project file
its last successful `chromatic_project_create` or `chromatic_project_create_blank` answered; `none` when it made
none), whether the chat ended with a final answer, and the tool errors
by code. The CLI estimates final ROM coverage from replay logs. It needs at least one current result on the
last good build's SHA-256, and passing or sampled results for all known open checks. F1, when present, must pass.
Rebinding invalidates the previous result. Count gaps named by builds, even if the ROM hash is unchanged.
Only the studio can inspect the plan and manual evidence.
The activity report uses the same milestone, recovery, component, repeat and response size rules as
Desktop (see `backend/benchmark/README.md`). Times come from the first stored copy of each receipt.
Execution durations come from the session's tool completions in `agent.log*` only where the counts
match. Missing durations stay unknown. Compaction copies count once. Ambiguous legacy receipts are
omitted and the report marked partial when some exchanges can still be measured.

Then where it went (`tools/dev/bench/usage.py`), an
estimate: from each model call's usage in the profile's `logs/agent.log*` (`API call #n: ... in= out= cache= write=`),
the sources that cost most, each with the calls made to it, the tokens it put into the context and its share of the
main chat's cost. A call's growth in context is split across what entered since the call before by size (an attached
image as 1,200 characters; when the input shrank, what entered takes its size at 3.5 characters a token), each message stands at its place in every later call's prompt until a compaction starts
a new context (a kept copy known by its identity), and its tokens are charged by the band they fall in: the call's cached read, its cache write, the rest
uncached, weighed by Anthropic's prices with the 1-hour cache (read 1, write 40, uncached 20, output 100). It is
`unknown`, with why, when the logs do not hold every call of the session from its first, when a call logged no usage
(`in=?`), or when Hermes continued the chat in another session. When a call's input shrank (Hermes leaves old
frames out of the request), what was left out comes off the oldest images first, and only a rest nothing explains
off every source alike. Every compaction stores copies of the messages before it (the same
`message_uid`, `compacted` 1, a tool result's copy often Hermes's `[tool] ...` summary of it) and a prune leaves such a
stub where the full message was (the full one moves to a later row), so the report takes each message once, as its
full copy: a tool result's first copy that does not start with `[`, a call's longest arguments. A tool result counts
once per call (`tool_call_uid`, else `tool_call_id`), anything else once per `message_uid` (Bolt's 3,107 rows are
1,425 messages). A chat stopped before it printed its session id is found by its prompt: the one session with it that started
while that chat ran, else none; a session the stopped chat left open ends when the chat exited. Its tests use a
fixture database (`tests/tools/dev/bench/test_bench.py`) and, for `run`, a stand-in gateway and `hermes`
(`tests/tools/dev/bench/test_run.py`): no test reloads or reaches the real gateway.

In the per-game breakdown, `large cache drops` flags consecutive model calls where at least 20,000
tokens of the previous cache read fall outside the current read and write counts, after capping the
previous read at the current input length. The total is all uncached input on the flagged calls,
including new text. It does not measure recoverable savings. After a restart, repeated numbers
include the position in the session, e.g. `#2 (4 of 4)`. Check those calls against the tool
results. Replacing older images can change a cached prefix even when prompt length barely
changes. Compare the same route with native contact sheets and fewer intermediate observations.

`python tools/dev bench compare` sets a run (`--run <folder>`, default the newest) beside an earlier one
(`--against <folder>`, default the newest finished run that started before it in the same folder, by `run.json`'s
start, with the same games and effective concurrency limit), each named with the selected engine (`GB Studio`, `HermRetro` or `C` for From Scratch).
Older runs use the saved format, defaulting to `GB Studio` without one. For each game both made, compare every measure of the report in each run and its
change, both sessions and the error codes whose count changed, then the games that got clearly worse. With no such
run it says so; name one with `--against`. A named run of other games is compared too, with `workload differs`: the
games of a run share the machine and the subscription, so another set changes every chat's time and errors. It exits
1 when a game got clearly worse: when it no longer ended normally or, when both chats ended normally, when it lost
what it could do at the end (presented, the last build ok, the final ROM checked: `CAPABILITIES`) or
a measure rose by at least its floor and by more than its share of the earlier value:

| Measure | Floor | Share |
|---|---|---|
| wall time | 5 minutes | 25% |
| estimated cost (in whole cents) | $2 | 25% |
| model calls | 20 | 25% |
| tool calls | 40 | 25% |
| failed builds, compactions | 2 | 50% |
| duplicate drops (when known in both) | 5 | 50% |
| source commands, source file reads, tool errors | 3 | 50% |

Step calls, builds, checkpoint restores, subagents, skill pages, schemas described and the mean and peak context move with how a game was
made more than with how well, so they are shown, not judged. The thresholds are `MEASURES` in `tools/dev/bench/compare.py`; the floors leave room for one chat running
differently from the next, so a game called worse is a session to read, not proof. A game either run cannot speak for
is `not judged`, and with no game worse the exit is 2: the run was made in another profile home than the one read
(`run.json`'s `home`, else its profile's name), its chat had not exited when the run was last recorded (the run is
still going, or was stopped), its session is not in the profile's `state.db`, or the two runs made it as games of
different kinds (one in C, the other in GB Studio: two ways of making it, not the model's difference; each game's
table shows its kind in both, `C`, `GB Studio` or `none`). It reads what `report` reads, the
same way. Its tests use fixture runs and a fixture database (`tests/tools/dev/bench/test_compare.py`).

Run Bolt and Starling on each release candidate: `python tools/dev bench run bolt starling` (in the background) on
the candidate, then `python tools/dev bench compare --against <folder>`, naming the last release's Bolt and Starling
run (without `--against`, the newest earlier finished run of exactly those two with the same concurrency limit), and read the session of any game it calls
clearly worse, and of any it could not judge, before releasing. While `bench run` goes, no studio chat generates a
picture: a picture's cost would differ from one run to the next. Each run holds a lock on
`<hermretro home>/bench-run.lock` (`paths.bench_lock`), in the home the gateway's `status` names, which
`backend/hermes/image_generation.py` finds held.

## Where tests live

Tests mirror the code: `tests/backend/<feature>/test_*.py` for each backend feature, `tests/page/` for the page
(`page-*.test.mjs`, the shared `harness.mjs` and the browser preview), `tests/engine/` for the engine (its modules
with `node --test`, and in Python what it ships: its scripts, served files and tool contracts), `tests/tools/` for
`tools/` (one folder per tool folder: `check/`, `ci/`, `dev/`, `engine/`, `py/`, `review/`), `tests/repo/` for repository-wide checks
(names in lock step, the version, the folder map and file sizes, only listed documents, no personal paths) and
`tests/acceptance/` for the real-engine run. Every backend feature has its folder in `tests/backend/`, every test
file there sits in one and refers to its feature: it imports it, names it in a patch target or a child process's code, or does so
through a helper module of its own folder; a test of several features sits with the one whose behaviour it asserts,
and a test of `tests/support.py` itself in `tests/repo/` (`tests/repo/test_tests_mirror.py`). A page test sits in the
folder of `tests/page/` with the path of the part of `page/` whose behaviour it asserts (`tests/page/pages/build/transcript/`
for `page/pages/build/transcript/`), as deep as `page/` has a folder with several tests of its own; tests of the bundler
and the harness sit in `tests/page/tooling/`. A helper the tests of several folders share stays at the top of
`tests/page/` (`harness.mjs`, `aliases.mjs`, `sdk-stub.mjs`, the shared fixtures); one that a single folder's tests
use sits in that folder. `tests/repo/test_tests_mirror.py` checks the folders. `tests/engine/` is grouped
the same way: a test sits in the folder of the part of the engine whose behaviour it asserts (a domain of `engine/src/`,
`scripts/`, `contract/`, or `c-real/` for the C games the real toolchain builds), a test of the engine as a whole at
the top beside the shared helpers (`register.mjs`, `support.mjs`, `expected.mjs`), and a helper or expected-copy folder
of one folder's tests in that folder. Each folder holding Python tests is a package, so discovery runs from the root:
`python -m unittest discover -s tests -t .`; one file: `python -m unittest tests/backend/broker/test_leases.py`;
one feature's tests: `python -m unittest discover -s tests/backend/<feature> -t .`. These run with your own home
folder; only `python tools/check.py unit` gives the suite an empty one (and fails on anything written there), so
run that before committing.

The real-engine run starts in `tests/acceptance/broker_acceptance.py`. Under `tests/acceptance/`,
`projects.py` covers builds and emulation, `replay.py` replaying a recorded attempt onto a rebuild, `art.py` art
import, sprite palettes and previews, `debugging.py` source-mode live state, `audio.py` music and sound import,
`music_compose` and a song the sound hardware plays, `ownership.py` leases and the Desktop view, `recovery.py`
worker and broker restarts and watched project folders that are replaced, and `update.py` the broker's replacement
after an update (and that a broker from before it gets nothing dispatched); these stages use the same two
games, in the `play` part. A stage belongs to one of the four parts (`author`, `compiler`, `repeat`, `play`). Run alone, a
part has only what `start` makes, so each must pass from there; the whole run carries the games on from one part
to the next (`author` rebuilds both), so each must pass after the parts before it too. A new stage goes where its
state is, and into `play` when it uses what `play`'s stages leave in game B. `authoring.py` covers the engine's authoring rules
(project-unique symbols, scene transactions, script event ids and typed arguments) on a third game of its own, and
`events.py` the event catalog (against the toolchain's GB Studio), `event_describe`, the game-development skill's cookbook
recipes and `rom_build`'s authoring warnings on a fourth, with `unknown_events.py` (events GB Studio does not have,
refused on write and failing a build). `golden_path.py` makes one game of its own from a blank project to a presented
build with its report. The model-free chat in `studio.py` registers the plugin in an isolated home and exercises
the `pre_tool_call` directives, registered schema, Hermes result contract and `post_tool_call` outcome.
The audio fixtures, replay onto the rebuilt ROM and sound hardware inspection call the broker directly.
The chat creates the project, imports art, applies inline scene operations, builds, plays one recorded step per
held button set, binds checks and runs them with `chromatic_playtest`. The rebuild identifies stale results.
The remaining steps check the game card, the pipeline gate holding `chromatic_present_game` and
`chromatic_build_report` until the checks pass on the rebuild (and `unfinished` passing it), and
`chromatic_build_report` naming the replay as its `finishRun`. A tool or gate that joins the pipeline joins it there, as a named step of its
own (one `@step` function and its `GP` check) or in the step that uses it. A call that never reaches its tool (a
broker denial, an adapter error, a block, an approval request, arguments the schema refuses) fails its step's check
with the tool, code and error, and stops the steps after it. `benchmark_run.py` (in `compiler`) makes a benchmark
run's game in C with no model, in a home and a broker of its own (the suite's broker reads the user's hermretro
home): the run's chat creates it in the run's folder, the broker selects it for that chat by its `gbdk.json` and
builds it, a new broker selects it again, and the run's result names its ROM and kind `gbdk`, so the page plays it
and keeps it as a C game.

Shared helpers are `tests/support.py`, imported as `from tests.support import ...`; a test reaches another test's
helpers as `from tests.backend.<feature>.<module> import ...`. The unit tests run as `python -m unittest` from the
repository root, which puts the root on `sys.path`: a test module does not add it again and has no `unittest.main()`
block. The acceptance suite is started as a script by its file name (`tests/acceptance/broker_acceptance.py`), so
that script adds the root itself and reads its own arguments. Never put `tests/` itself on `sys.path`:
`tests/backend` would then shadow the real `backend` package, and two test modules run together
(`python -B -m unittest tests.backend.setup.test_remove_tools tests.backend.library.test_games`) fail with an
ImportError that neither shows alone (`tests/repo/test_test_imports.py` refuses it).
A test that needs a library game calls `make_library_game(home, name="Game") -> (game id, project root)` from
`tests/support.py` (`home` is what `isolated_home(self)` returns): a real project, registered as the gateway does,
ready to present. `web=False`, `card=False` or `built=False` (`make_project`'s switches, all on by default) leave out
the playable copy, the game card or the native ROM; the id comes back either way. `add_images(root, count,
folder="sprites")` puts real PNGs where the `assets` RPC lists them (`tests/backend/assets/test_asset_list_limit.py`).
A test that needs a running broker patches in a `FakeBrokerClient(answer)` from there (it records `asked` and `calls`).

`python tools/check.py page` runs every `tests/page/**/*test*.mjs` with `node --test`. A scenario file over the built
page is a `page-<name>.test.mjs` on `harness.mjs`, with one top-level `runScenarios([...])` call (named `{ name, body, liveQueries }` entries, each run in a fresh jsdom window, sdk-stub, and plugin bundle instance) or one `runScenario(...)` call for a single case: either call ends the process when it finishes, so never put a second top-level call in the same file. Run one with `node tests/page/<folder>/<file>`; a harness scenario also accepts a node_modules folder as its last argument. Check the page's text with its
`shows(expected, message)` and
`hides(...)` (a string or a RegExp), which fail with about 300 characters around the closest match instead of the
whole page. `tab(name)` clicks the studio nav; `pageTab(label)` clicks a page's own tab bar (`.cs-tabs`, drawn by
`app/page-view.js` for a page with `tabs`), so a nav entry and a tab with the same label cannot be mixed up.
`currentTab()` names the studio nav's open page; `currentPageTab()` the selected tab of the mounted page's own tab
bar (null when it has none; [A tab](../../hermretro-dev-page/references/adding.md#a-tab) includes a runnable example). A Build
page scenario starts with `buildScenario({ selected })` (setup finished, the Build page open, `selected` as
`storage.buildSelected`), then sets its own `scenario.games`. A unit
test of one page module goes in `tests/page/<its folder>/<page>-<module>.test.mjs` with `node:test`, imports
the module with `import()` after `registerAliases()` from `tests/page/aliases.mjs` (the page's `#app/`… aliases, React and
the SDK stand-in; it uses `module.registerHooks`, or `register('./aliases.mjs', import.meta.url)` on a Node without
it), like `tests/page/pages/build/transcript/build-thought.test.mjs`.

**Test a plain page helper** (a page test of a pure function, e.g. in `page/shared/`): add
`tests/page/shared/<name>.test.mjs` (`node:test`), call `registerAliases()` from `../aliases.mjs`, then
`await import('#shared/...')`, as `tests/page/shared/shared-utils.test.mjs` does; `check.py page` runs every
`tests/page/**/*test*.mjs`, so the name must contain `test`.
The SDK stand-in's react-query (`tests/page/sdk-stub.mjs`, listed in its header): `useQuery` (answers
`scenario[queryKey[1]]`, or, when that is a function, what it returns for the whole `queryKey`: a per-game query
such as `[ID, 'captures', gameId]` then answers each game differently) and `useQueryClient()` with `invalidateQueries` (a no-op), `setQueryData` and `getQueryData`
(one cache, `scenario.queryData`); add what else a page starts to use.
For a query scheduling test, pass `liveQueries: ['player']` on a `runScenarios` entry (or as the second argument to `runScenario`). The
named queries use the pinned `@tanstack/query-core` cache and observers alongside the usual fixture answers.

## Adding a test

Put it beside the tests of the code it covers, in the same folder. When the file you would add to is already over
the size limit (`tools/layout.toml` `[exceptions]` lists those, each with its reason, and they may not grow), make
a new file beside it named for what it tests (`test_<topic>.py`, `page-<page>-<topic>.test.mjs`).

**Proving a regression test.** Run it against the old code and see it fail, then against the fix: `git stash` the
fix (or check out the old file), run `PYTHONPYCACHEPREFIX=$(mktemp -d) python -B -m unittest
tests/<area>/<feature>/test_<name>.py`, restore, run again. An edit of the same size in the same second as a cached
`.pyc` makes Python reuse the old bytecode, so the "before" run would test the fixed code; `-B` alone does not stop
that (it only stops writing `.pyc` files), the fresh, empty `PYTHONPYCACHEPREFIX` does (or delete the
`__pycache__` folders first). `python tools/check.py unit` already gives its run a fresh, empty one.

## Moving or splitting tests

A move or split must not lose a test, and a moved module's name changes wherever it is written: `tools/check/impact/features.py`
(its focused groups) and the READMEs that list it. From the repository root, list every Python test id before and
after, then compare the two lists (their counts too: `s.countTestCases()` on the same `discover(...)`):

```sh
python -c "import unittest; ids=lambda s: [i for t in s for i in (ids(t) if isinstance(t, unittest.BaseTestSuite) else [t.id()])]; print(*sorted(ids(unittest.defaultTestLoader.discover('tests', top_level_dir='.'))), sep='\n')" > notes/ids-before.txt
# move or split, then the same command > notes/ids-after.txt
diff notes/ids-before.txt notes/ids-after.txt   # only the moved module paths may differ
```

The total alone:
`python -c "import unittest; s=unittest.defaultTestLoader.discover('tests', top_level_dir='.'); print(s.countTestCases())"`.
For a page scenario, compare its check names instead ("Splitting a page scenario", below).

## Splitting a page scenario

A `page-<name>.test.mjs` near the size limit splits by section, without losing a check:

1. Move the shared starting state (the scenario values, the registered page, the first render, helpers more than one
   file uses) into `<topic>-fixture.mjs` beside them (at the top of `tests/page/` when tests of several folders share it), exporting a function that returns it. Do not put `test` in its
   name: `check.py page` runs every `tests/page/**/*test*.mjs`, and the fixture is not a test.
2. Each new `page-<topic>-<section>.test.mjs` starts from that fixture, then does the navigation that reaches its
   section itself (each file runs in its own process, so nothing carries over from the file it came from).
3. Prove no check was lost: a passing scenario prints `{ passed, checks, names }` (JSON), then one summary line
   (`<file>: N passed, M failed`, last so the tail of a long run shows it). Before the split, save the names:
   `node tests/page/<folder>/page-<name>.test.mjs | sed '$d' > notes/before.json` (`sed '$d'` drops the summary line); after
   it, run each new file the same way and compare the sorted `names` of `notes/before.json` with the sorted union of the new files' `names`: the two
   lists must be equal (a check renamed on purpose is listed in the pull request).

Docs and READMEs name test files by path (`tests/...`); `tests/repo/test_doc_pointers.py` fails on one that does not
exist, so a moved or split test updates the docs that name
it.

## Rules for tests

- Compare DOM node or window identity and presence as booleans with a short message, for example
  `assert.ok(frame() === original, 'playback keeps the open iframe')`. Assert on primitive properties for content
  checks. The page linter checks page and engine tests for DOM comparisons that could make Node format the
  entire jsdom and React object graph on failure.

- Never the real Hermes home. In `setUp`, `isolated_home(self)` from `tests/support.py` points both
  `HERMRETRO_HOME` (games, library, broker) and Hermes's plugin data folder (`backend.hermes.host.data_dir()`:
  history snapshots, asset versions, frames; `HERMRETRO_HOME` does not move it) at one new temp folder, undone
  by the test's cleanups; use it rather than patching `_data_dir` by hand. `throwaway_profile` moves only the
  plugin data folder, `throwaway_deps` the downloads; `HERMRETRO_*_DIR` move single folders. `check.py unit` gives
  the run an empty `HOME` with `HERMES_HOME` inside it, so a write to either lands there and fails the check; it
  then reruns each test module alone in a fresh empty home and names the ones that write there. A test that calls a
  real emitter (a tool or RPC that calls `emit(...)`, such as `chromatic_build_report` or `chromatic_present_game`)
  reaches every feature's `listeners.py`, including ones added later: give it `isolated_home(self)` even when
  today's listeners write nothing. A clean-install or Hermes-CLI test must use a folder outside
  `~/.hermes` (Hermes treats a home inside its real root as the real root).
- Clean up every temp file and folder: `tempfile.TemporaryDirectory()` with its cleanup, or
  `self.addCleanup(shutil.rmtree, folder, ignore_errors=True)` right after `tempfile.mkdtemp()`. `check.py unit` gives
  the run an empty `TMPDIR`, fails on anything left in it, and names the leaking module.
- Never the hardware tools (`flash`, `play`, `setup`, capture); `device` with `command: "status"` is the only
  hardware call allowed, and only in acceptance.
- Unix sockets: keep `TMPDIR` short (`$XDG_RUNTIME_DIR` on Linux, `/tmp` on macOS); macOS caps socket paths at
  104 bytes. `check.py` does this for you.
- macOS temp folders live under `/var`, a link to `/private/var`: `.resolve()` a temp base before comparing paths.
- Names that must change together are checked by `tests/repo/test_lockstep.py`; the version by `tests/repo/test_version.py`.
  After adding or renaming a tool or an RPC, run just that check with `python -m unittest tests.repo.test_lockstep`
  (its opening comment lists every place to edit). For an RPC, `python tools/bundle/rpc_names.py` generates
  `page/core/rpc-names.js`, `backend/hermes/rpc_index.py` and `page/core/tool-words.js` from the backend declarations.
  Renaming a factory can change only the Python index. Use `--check` to detect stale outputs without writing.
  `node tools/bundle/bundle.mjs` runs the generator before rebuilding the page. Commit all changed outputs.
- `tests/engine/contract/test_tool_shapes.py` checks that fields of one name and meaning in the pinned engine tools have one
  shape (types, enums, number, length and item ranges, patterns, object and required keys) across them. After pinning
  a changed tool contract, a mismatch it names is fixed in the engine or its path is listed in
  `tests/engine/contract/tool_shape_differences.py` with why it differs (`OWN`, `GROUPS`, `NARROWER` or `WIDER`); an entry no
  longer needed, or a schema form it does not compare, fails it.

## Looking at the page

`node tests/page/preview/build.mjs <out> [<Hermes checkout>/apps/desktop]` builds a browser preview with a stand-in
SDK, drawn with Hermes Desktop's own stylesheet. It needs that Desktop folder with its npm dependencies installed and
its `dist/assets` built (default: `~/.hermes/hermes-agent/apps/desktop`); open `<out>/index.html?s=<scenario>&mode=dark&p=<page>`. Scenario links are
listed on the page. Set `HERMRETRO_MOCKUPS_DIR` to include local example title screens and a player stand-in from a
mockups folder (otherwise the preview uses the plain stand-in). Screenshot with Playwright and a short `TMPDIR`.
