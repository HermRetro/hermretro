# Build a HermRetro engine or player

The local SDK v1 lives in a HermRetro fork. A package can supply authoring operations, a player, or both. An engine can target a new platform without adding a branch to the studio. It must be able to build its output inside the worker sandbox. To play it, include or reference a compatible player.

## Try the starter

Use Python 3.11+, Node.js 22+ and Bubblewrap on Linux or sandbox-exec on macOS. Run from the fork root.

```sh
python tools/dev engine create star-catcher
python tools/dev engine validate star-catcher
python tools/dev engine test star-catcher
python tools/dev engine package star-catcher
```

The editable copy lives in `engines/star-catcher/`. The last command writes `engines/star-catcher.hre`. Both stay out of Git by default. Use `create NAME --workspace PATH` to work elsewhere and pass the full folder path to later commands. Choose a new `package --output PATH` to avoid overwriting a previous release.

A bare name like `star-catcher` resolves to the starter under `engines/` first. Use an absolute path for other folders. You can run `test` repeatedly while editing the same version. Installation and packaging still require a new version if the installed content changed.

Test an update with `python tools/dev engine test first.hre --upgrade second.hre --browser`. Use two versions of the same engine. The test creates a game under each version, reopens the first game in a fresh broker, checks its identity and release pin, and builds and plays it again. Both archives stay in the temporary test workspace.

The test starts a broker in a temporary workspace and calls create, inspect, the first edit if present and build. It uses sample inputs of `"Trial"`, `2` and `true`. Keep these valid for the smoke test. On a Linux desktop use `python tools/dev bounded -- python tools/dev engine test star-catcher`. Add `--browser` for actual frame, pause and restart checks with Playwright and Chromium from a local Hermes Desktop checkout. Set `HERMES_SOURCE` if that checkout lives outside `~/.hermes/hermes-agent`.

## Install a local release

In Desktop open **Settings → Studio → Engines → Add package or game**. Select the `.hre`, review
the components and digest, and choose **Install**. During setup use **Add package** on the Engines step.
Select the Game Boy workers you want to use for new projects. Unchecking one leaves existing projects pinned.

Use a development checkout or its linked development studio to test new components. An installed
Hermes plugin only accepts component inventories reviewed with that plugin revision. Moving a file
from a development workspace into an installed studio does not grant it permission to run.

To share a community release with other developers, attach the generated archive to a GitHub release and give users its
SHA-256 through a trusted channel. In development, **GitHub release** accepts a public HTTPS release asset URL and the
expected digest. The desktop never needs a GitHub token. Only the host's reviewed archive digests
can install an official worker. A community manifest cannot grant itself those privileges.

To test playback alone, install a player package in a fresh studio, choose **Play only**, and use
**Add package or game** to open a compiled file. Select its exact player if several support that suffix.
For the starter, a one-byte file named `test.level` containing the byte `03` in hex is playable.
Imported files have no authoring chat. The shared Game Boy player can also open checked `.gb` and `.gbc` files.

**Activate** changes the version offered to new projects. The studio keeps earlier versions until
you remove them. A game, chat or dependent package can block removal. To recover an unavailable
release, install an archive with the same component ID, version and SHA-256.

Only install packages from a trusted source. Hashes check integrity. They do not verify an author's identity. Installation reads data without launching a package. A selected engine can change the game's data, and its descriptions and tool results are visible to the agent.

```sh
python tools/dev engine install engines/star-catcher.hre
python tools/dev engine list
```

Commands use the current HermRetro data directory. Pass `--home PATH` to target a particular studio workspace. Reopen New Game in that workspace, choose Star Catcher and ask for a game with a fast paddle. Play the finished build from Games. Move with the arrow keys. After losing three lives press Z to play again.

Install either a folder or a packaged snapshot. Changes in a source folder never change a running game. Raise the changed component's version before installing new contents. A different player pin also changes its engine. The last installed version is offered for new games. Existing games keep their exact versions. Reinstall the same package to repair missing or changed files.

## Prepare a release

`package` prints the whole archive SHA-256, which is the digest the GitHub import needs.
Component digests identify individual engines and players. Choose `--json` for an archive
name, byte count, SHA-256, exact component identities and the required external player digests.
A combined release with no outside dependencies has an empty `externalPlayers` list.

This GitHub Actions template builds a combined starter in a fork. Commit the engine source under
`my-engine/` alongside the SDK and keep the output outside the source folder. The job creates a
downloadable artifact for review. Publishing a release is a separate decision.

```yaml
name: Package engine
on: workflow_dispatch
permissions:
  contents: read
jobs:
  package:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1
        with:
          persist-credentials: false
      - uses: actions/setup-python@6d4fd22b20465ccc0f7354476588e8df7c9ca0e0
        with:
          python-version: "3.14"
      - uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce
        with:
          node-version: "24"
      - run: |
          python tools/dev engine validate "$PWD/my-engine"
          python tools/dev engine test "$PWD/my-engine"
          python tools/dev engine package "$PWD/my-engine" --output game.hre --json > release.json
      - uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9
        with:
          name: engine-release
          path: |
            game.hre
            release.json
```

For studio review, provide the source revision, license and provenance of included files, the
archive and metadata, supported systems, controls, a sample game, and browser and upgrade results.
Document any separate player with its exact digest. Reviewers should reproduce the build,
check licenses and package contents, test in a clean development studio, and verify that removing
or changing a dependency stops the affected game without switching engines. Adding reviewed
components requires a plugin change. Uploading a release alone cannot change the trusted list.

## Share a player

```sh
python tools/dev engine create screen --player-only
python tools/dev engine install screen
python tools/dev engine list
python tools/dev engine create another-game --use-player PLAYER_SHA256
python tools/dev engine test another-game
```

Replace `PLAYER_SHA256` with the last field on the installed player's line. The example engine writes one byte to a `.level` file. Use a player that understands that format. The engine-only package requires the exact player at installation. For a new format, edit the declarations and implementations together.

## Files and contracts

| File | Responsibility |
| --- | --- |
| [engine.json](templates/arcade/engine.json) | Release, project format, outputs and operation schemas |
| [engine/worker.mjs](templates/arcade/engine/worker.mjs) | Named exports for declared operations. Use relative imports for helpers. |
| [player.json](templates/arcade/player.json) | Accepted formats, canvas width and height, frame rate |
| [player/player.mjs](templates/arcade/player/player.mjs) | Self-contained renderer. Optional sibling `player.wasm` supplies WebAssembly bytes. |
| [runtime/worker.mjs](runtime/worker.mjs) | Host-owned transport staged with the worker |

Use API `1`, namespaced lowercase IDs and immutable version strings starting with a digit. The studio reserves `hermretro.*` and `modretro.*`. Each target has a platform, artifact type, unique lowercase suffix and player. Use `"player": "bundled"` for the included player or an object with its exact `id`, `version` and `sha256`. The player must advertise the same platform, artifact and suffix. The first returned output is the Desktop play target.

An operation exports `function name(data, inputs)` or its async equivalent. All declared fields are required and have type `string`, `integer` or `boolean`. Each call starts a fresh worker. Keep state under the supplied data directory. The host owns project metadata, file selection and reopen. The worker gets temporary scratch space, no network or hardware, and 30 seconds per operation. Reserve stdout for the host transport.

- `create` returns an object with a nonempty `title`.
- `open` takes no fields. The host calls it before subsequent operations.
- `inspect` returns the current game state. Optional `edit` changes it and invalidates the previous build.
- `build` writes files directly under the data directory. Return `{ output: "game.level" }` or an ordered `outputs` array of file names. The host verifies each file and records its digest and player.
- Optional `play` and `step` operations run in the authoring worker on a verified build. Desktop playback uses the separate player.

Export `createPlayer(gameBytes, wasmBytes, saveBytes)` from the player. It receives a Uint8Array for the game and a Uint8Array or null for each optional input. Return an object with `step(buttons)` producing one full RGBA Uint8ClampedArray in row order. Both calls may be async. Buttons are held names from `up down left right a b start select`. The worker has no DOM or Desktop bridge. Use a canvas up to 1024 by 1024 at 1–120 frames per second. Native compilers and custom device access are outside this API.

Optional fields in `player.json` extend this interface. You can keep returning pixels alone, or return an object with `pixels` and any enabled output below.

- `"controls": {"jump": ["Space", "z"], "move": ["ArrowRight"]}` replaces the default bindings. Use up to 16 lowercase button names and one to four unique aliases each. Letters, digits, arrows, Enter and Space are supported.
- `"audio": true` enables an optional `audio` field containing mono Float32Array samples at 24 kHz. Send at most `ceil(24000 / fps)` samples per frame. Playback begins muted.
- `"saveBytes": 128` reserves one slot of exactly 128 bytes, up to 65536. Return a `save` Uint8Array of the declared length when progress changes. On the next launch the third argument holds the last stored bytes, or null. The studio scopes storage to the game and exact player release. Treat missing data as a new game.

Package files must be regular, unlinked files. Each component has up to 512 files. Combined contents are limited to 20 MiB and the encoded archive to 32 MiB. Keep tests, credentials, dependency caches and source assets outside the runtime folders. The [shared validator](../backend/system/extensions/manifests.py) and [package reader](../backend/system/extensions/packages.py) define the supported fields and limits.
