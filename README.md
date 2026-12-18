<a name="readme-top" href="https://hermretro.com/"><img src=".github/readme/hermretro.png" width="100%" alt="HermRetro"></a>

<p align="center">
  <strong>Make Game Boy and Game Boy Color games in Hermes.</strong><br>
  Describe your idea, play the first build, and keep the ROM and editable GB Studio project.
</p>

<p align="center"><a href="#install"><img src=".github/readme/map-install.png" alt="Install" width="25%"></a><a href="#games"><img src=".github/readme/map-games.png" alt="Games" width="25%"></a><a href="#studio"><img src=".github/readme/map-studio.png" alt="Studio" width="25%"></a><a href="#hardware"><img src=".github/readme/map-hardware.png" alt="Hardware" width="25%"></a></p>

## <a name="install"><img src=".github/readme/icon-install.png" width="24" alt=""></a> Install

Hermes 1.0 or later · Linux (x64 or arm64) · macOS (Apple Silicon)

1. In Hermes Desktop, open **Hermes Market → Plugins → Install from Git**.
2. Paste the repository URL, select **Review repository**, then **Install**.

   ```text
   https://github.com/HermRetro/hermretro
   ```

3. Open **HermRetro** in the sidebar and select **Setup HermRetro**.
4. Set up a provider in **Manage in Hermes**, then return to HermRetro, choose a model and select **Use for new games**. To play the demo without a model, select **Skip for now**.

<details>
<summary><strong>Install from the terminal</strong></summary>

```sh
hermes plugins install HermRetro/hermretro --enable
```

Open HermRetro in Hermes Desktop and finish setup from step 3.

</details>

<details>
<summary><strong>Setup, downloads and model access</strong></summary>

Install from Git uses the latest release (`main`). You can also open
`hermes://plugin/install?repo=HermRetro/hermretro&enable=1` to go straight to the review dialog.
If HermRetro is missing from the sidebar, turn it on under **Hermes Market → Plugins**.

Review the download and storage estimates before starting setup. Setup creates the studio profile
and installs the game tools. Use **Refresh models** to load available models, then choose a default
model and reasoning level. Select **Use for new games** to save your choice.
You can play **Hello Color** in **Emulator** or draft a game in **Build**
while the tools install. Sending unlocks after verification. Image generation is in plugin settings.

### What to expect

- **Size.** On Linux x64, reusing Hermes Python brings the game tools to about 62 MB of downloads
  and 210 MB installed with compressed wheels. If uv caches unpacked packages, allow about 285 MB installed.
  With a separate managed Python, allow about 135 MB of downloads and 360 MB installed. Allow
  750 MB of free space for setup. The tools live in `~/.hermes/hermretro/.cache/`
  (see [where your downloads live](#where-your-games-and-downloads-live)).
- **Time.** The plugin includes the prebuilt GB Studio compiler. A fresh game tools install took about 5 seconds
  on a Linux desktop and 7 seconds on an Apple Silicon MacBook in our tests. Times vary with your machine and
  connection. You can leave the page while setup runs. Setup checks and reuses compatible tools.
- **Node.js.** The tools need Node.js 22 or newer. Hermes installs its own Node.js and hermretro uses it, so this is
  normally already met; the download list says "Node.js not found" when it is not.
- **Sign-in for the model.** Installing and playing games need no model. Build needs a provider available in the
  **hermretro** profile. Providers configured elsewhere may be unavailable. Use **Manage in Hermes**
  and check that **Applies to** is set to `hermretro`, or run `hermes -p hermretro model` in a terminal.

### The studio profile

The first setup step creates a dedicated **hermretro** profile: it has the plugin and its skills turned on and
leaves the profile you installed into unchanged. Chromatic chats open in that profile and nowhere else: the
plugin's tools, skills and system-prompt text exist only there, and Build and game chats never fall back to
another profile (the Build page offers **Repair** instead). In the profile you installed
into, only the page's own setup and library calls answer. Its personality is `profile/SOUL.md`. The profile links
to the plugin you installed rather than copying it, so both profiles share one plugin folder; every profile shares
hermretro's own folder (below).

</details>

## <a name="games"><img src=".github/readme/icon-games.png" width="24" alt=""></a> Made with HermRetro

<table>
  <tr>
    <td align="center" width="33%"><a href="https://hermretro.com/roms/apex-sprint-gp.gbc"><img src=".github/readme/apex-sprint-gp.png" width="74%" alt="Download Apex Sprint GP"><br>Apex Sprint GP</a></td>
    <td align="center" width="33%"><a href="https://hermretro.com/roms/starling-patrol.gbc"><img src=".github/readme/starling-patrol.png" width="74%" alt="Download Starling Patrol"><br>Starling Patrol</a></td>
    <td align="center" width="33%"><a href="https://hermretro.com/roms/clover-cup.gbc"><img src=".github/readme/clover-cup.png" width="74%" alt="Download Clover Cup"><br>Clover Cup</a></td>
  </tr>
</table>

<p align="center">
  <a href="https://hermretro.com/">Play in your browser</a> ·
  <a href="https://hermretro.com/discover/">Discover more games</a>
</p>

## <a name="studio"><img src=".github/readme/icon-studio.png" width="24" alt=""></a> Inside the studio

![Starting a game in HermRetro](.github/readme/build.png)

**Build** Describe your game. Approve a short list before building or review the game in stages.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src=".github/readme/games.png" alt="Cartridges on the Games shelf"><br>
      <strong>Games</strong> Open a cartridge, import a ROM, or share your project.
    </td>
    <td width="50%" valign="top">
      <img src=".github/readme/playtest.png" alt="A playable build beside its game plan"><br>
      <strong>Playtest</strong> Run a build beside your chat and point out what needs changing.
    </td>
  </tr>
</table>

<details>
<summary><strong>Emulator controls and game files</strong></summary>

Open a game in **Emulator** for free play. In **Build**, use **Playtest** to answer guided questions or pin a screenshot to a report.

Import a `.gb` or `.gbc` ROM, a project folder or a HermRetro ZIP from **Games**. Share a playable build with its source, the ROM alone, or just the project.

- **Discover** is an experiment under **Options → Labs**, off by default. It adds catalogue browsing,
  game-only installs and optional submissions when sharing on GitHub. Catalogue access depends on
  service availability. Switching it off keeps installed games, saves and local rollback available.

</details>

## <a name="hardware"><img src=".github/readme/icon-hardware.png" width="24" alt=""></a> Play on Chromatic

![Three Chromatic finishes running Clover Cup, Apex Sprint GP and Starling Patrol](.github/readme/chromatic.png)

Open a built game in **Games**, choose **Install on Chromatic**, then confirm the game and device before writing the cartridge.

> Hardware is optional and off by default. Physical device support is still unverified.

<details>
<summary><strong>Hardware setup and recording</strong></summary>

- **Hardware is optional.** Choose **Install on Chromatic** on a built game. If needed, accept
  [ModRetro’s terms](https://modretro.com/eula) and turn on **Chromatic hardware tools**. Desktop downloads
  ModRetro’s proprietary CLI from its official npm package, checks the pinned SHA-256 and stores it in
  hermretro’s cache. No chat or model is needed. Confirm the game and device before each cartridge write.
  **Options → Chromatic** also lets you install the software alone or switch hardware access off.
  The switch covers device discovery, streaming, capture, driver setup and flashing, including in chats.
  Agent requests for writes, streaming and driver setup still use Hermes approvals unless those are off.
  Firmware and activation stay in [ModRetro’s own Updater](https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg).
  ModRetro publishes its
  device software for macOS and for Linux on x64 and ARM64 (glibc 2.39 or newer). The hardware tools have not been tested on
  a device yet.
- **Optional physical recording.** Options → External manages [HermRetro Recorder](https://github.com/HermRetro/hermretro-recorder)
  on Apple Silicon with macOS 13 or newer. No release is approved yet. An explicit install downloads a pinned arm64
  ZIP from the official GitHub release to HermRetro’s cache, verifies the archive and executable,
  checks macOS signing and runs a version check. The engine starts the helper for physical capture.
  Camera and paired USB audio access require separate authorization. Uninstall keeps saved media.

</details>

## Reference

<details>
<summary><strong>Supported systems and current status</strong></summary>

## Supported systems

hermretro supports Linux (x64 and arm64) and macOS on Apple Silicon. Use the native arm64 builds of
Hermes and Node.js on Mac. On Intel Macs and Windows, the plugin stays unloaded and
`hermes plugins list` explains why.
The [last release for Intel Macs](https://github.com/HermRetro/hermretro/tree/278ed26abbe425fcf986f38ff4f344e58b59b8c2)
remains available.

## What works today

HermRetro is an early build. See [the releases](https://github.com/HermRetro/hermretro/releases) for the current version.

| Area | State |
|---|---|
| Every engine tool, as `chromatic_*` | Registered from its pinned contract, a few adapted for Hermes; a real model turn has created, built and playtested a project |
| Real emulator frames reaching the model | Proven with a vision model |
| One private engine worker per conversation | Proven across separate chats, resumed chats, delegation and compaction |
| Skills (`hermretro:setup`, `game-design`, `game-planning`, `game-development`, `game-delivery`, `pixel-art`, `rom-debugging`, `deployment`, `c-game-development`, `hermretro-game-uploading`) | Adapted and extended for hermretro |
| Share from Games or Build | Use the cartridge menu or the Share button on Build. A playable project defaults to Game + Source as a ZIP. Export a folder or ZIP offline, or review and publish publicly with GitHub CLI. Projects without a current ROM use Source only. Game only requires a current ROM. GitHub publishing is tested with local stand-ins. |
| hermretro page: Build, Games, Emulator | Built; see below and `.agents/skills/hermretro-dev-page/SKILL.md` |
| Playing inside Hermes | The Emulator page runs ModRetro's own player with the game you pick on the Games page (a demo cartridge until you pick one). When a game is ready to try, the agent calls `chromatic_present_game` and the emulator opens in a tab beside the chat |
| Annotations from the player (Ask Hermes) | Built; not yet verified with a live agent |
| Hardware (discover, stream, capture, flash) | Off by default, behind a setting and Hermes's approval prompt (the Games page's Install on Chromatic: its own confirm dialog). Not tested on a device |

Tested so far on Linux x64 (including the Desktop install above); macOS (Apple Silicon) runs the unit tests and a real broker in CI.

</details>

<details>
<summary><strong>Your games, downloads and backups</strong></summary>

## Where your games and downloads live

Nothing hermretro makes or downloads is kept in the plugin folder. It all lives in one folder in the Hermes
home, shared by every profile: `~/.hermes/hermretro/` (or `hermretro/` inside `$HERMES_HOME`'s root).

| Folder | What |
|---|---|
| `games/` | The games you make. `chromatic_project_create` puts a new game here unless you name another folder |
| `library/` | The Games shelf: which projects it lists, their thumbnails and chats |
| `.cache/` | Game tools (GB Studio, GBDK, the emulator, about 210–360 MB on Linux x64) and ModRetro's CLI (`engine-cli-…/`); safe to delete, setup downloads them again |
| `run/` | The background broker's socket, logs and lock |

Removing or updating the plugin leaves this folder alone, so your games stay. A full `hermes uninstall`
removes the whole Hermes home, this folder included: copy `games/` somewhere first. `HERMRETRO_HOME` moves
the whole folder; `HERMRETRO_GAMES_DIR` moves just the games.

The engine keeps one small folder of its own in your home folder, outside the Hermes home, only once a physical
Chromatic is used: `~/.codex-gb-studio/chromatic/` (its record of device operations such as flashing). "Remove
downloaded tools" and uninstalling leave it; delete it by hand if you no longer use a Chromatic.

Upgrading from 0.0.4 or older: those kept downloads in `deps/` and games in `games/` inside the plugin folder,
and the shelf in `~/.local/state/chromatic-studio/`. Copy any games you want out of `games/`, then delete
both folders before updating (Hermes refuses to update a plugin folder holding the old 2.4 GB `deps/`),
and set up again from the hermretro page; nothing is moved for you.

</details>

<details>
<summary><strong>Updates and troubleshooting</strong></summary>

### Updating

When a new release is out, a card in the corner of the HermRetro page shows what changed, and an **Update ready**
chip appears at the end of the header. Automatic updates run when the studio is idle. You can also press **Update**. Hermes updates
the copy in the profile you installed it into, the page reloads the plugin in the hermretro profile (which only links
that copy) and then refreshes itself. Normally no restart is needed; if the chip says **Restart to finish**, quit
and reopen Hermes. An update waits while a game is being built or the game tools are installing, then starts by
itself. An update made elsewhere (a terminal, Hermes Market > Plugins) is loaded by the page on its own.
Updates are supported from the newest release only; after updating from an older one, quit and reopen Hermes.

### If something goes wrong

- **An install stopped.** Reopen HermRetro to resume. **Pause** stops this install, and **Resume install** retries it with the downloaded parts.
- **A tool needs repair.** HermRetro verifies the installed tools and attempts a repair. **Check again** and **Repair game tools** are also available in plugin settings.
- **Start the tools over.** In plugin settings choose **Remove downloaded tools**. Your games stay in the library. Resume installation when you want the tools again.
- **From a terminal or a chat instead.** `hermes plugins install HermRetro/hermretro --enable` installs the
  plugin; `hermes plugins update hermretro` (in the profile you installed it into, never inside the hermretro
  profile, which Hermes refuses) updates it, after which quit and reopen Hermes. The game tools can also be
  installed by asking Hermes in a hermretro chat: *"Set up hermretro so I can create games, build ROMs, and run
  automated playtests."*

</details>

<details>
<summary><strong>Architecture and development</strong></summary>

## How it is built

- `engine/` — hermretro's engine, started from ModRetro's Chromatic engine 1.0.34 (MIT; its
  changes: `engine/CHANGES.md`) and verified against a manifest.
- `backend/` — the Hermes side, one folder per feature. `broker/` is the single authority on the machine: it gives each conversation
  its own engine worker, coordinates writers on the same project, and gates hardware. Tool handlers and the
  desktop page are its clients.
- `page/` — the Hermes Desktop page: `app/` (the shell), `core/` (routing, backend calls), `areas/` (games,
  models, player, update, setup), one folder per page under `pages/` with its tabs and areas inside, `shared/`
  and `frame/`. `tools/bundle/bundle.mjs` bundles it into
  `desktop/plugin.js`, the single file the app loads (generated and committed, because installing a plugin
  runs no build). On first use, **Setup HermRetro** explains which tools it will install and how much
  space they need. Starting setup creates the studio profile and downloads the tools. You can choose a model,
  draft a new game or play the demo during setup.
  Open the progress menu to pause or resume. Plugin settings hold studio maintenance, image generation and optional Chromatic setup.
  The studio has three pages:
  - **Games**: your library as cartridges, in two sections: **My games** and **Downloaded**.
    **Add game** previews a GitHub project or imports a HermRetro ZIP, exported folder or standalone .gb or .gbc ROM.
    You can also drop a game onto the library. New installs default to **Game + Source** when both are available.
    Choose **Game only** to skip the project. A project without a ROM shows **Source only**.
    Use **Build ROM** only for a project you trust. Play, install on a Chromatic (a button and its own confirm dialog, no chat), open the game's chat (a
    downloaded game without its source has none), delete it to the system trash (a downloaded game's ROM, source or
    both), or start a new game on Build.
  - **Emulator**: ModRetro's real player, served by the plugin (`backend/player/server.py`).
    Personal finishes use the same `<id>/skin.webp` or `skin.png` and optional `skin.json` under `<hermretro home>/skins/`. A valid personal skin with the same ID overrides the bundled finish and survives plugin updates.
  - **Build**: one game, one conversation with HermRetro. Start with **Build it** or **Plan first**. When a turn has built the game, its picture
    rests beside that turn's result. Play opens free play with PC controls beside the game. Playtest opens guided questions below it.
    Review and send answers together, report an issue with a pinned screenshot, or use Annotate to point HermRetro at sprites and tiles.

  The page talks to the backend through `plugin.hermretro.*` RPCs, each declared by its backend feature
  in `rpcs.py` or `*_rpcs.py` at any depth in its folder. The [contract index](.agents/skills/hermretro-dev-architecture/references/contract.md)
  links to the request and result shapes. The plugin's own agent tool `chromatic_present_game` shows a
  finished game to the user in the emulator beside the chat; builds open nothing by themselves.
- `skills/` — agent skills.
- `engine/contract/` — the engine's pinned tool contracts and file manifest.
- `tests/` — mirrors the code (`backend/<feature>/`, `page/`, `engine/`, `tools/`, `repo/`, `acceptance/`); the full folder map is in
  `.agents/skills/hermretro-dev-architecture/references/architecture.md`.

## Working on the page

Edit the modules in `page/`, never `desktop/plugin.js` or `player/frame-shim.js` (the script the
player frame runs first, from `page/frame/`): both are generated, and the tests fail when they do not
match their sources.

```sh
node tools/bundle/bundle.mjs                                    # build desktop/plugin.js and player/frame-shim.js
node tools/bundle/bundle.mjs --watch                            # rebuild on page/ saves
node tools/bundle/bundle.mjs --report                           # lines per module
```

The bundler generates the Desktop's RPC names from the backend. Commit the sources and
the rebuilt files together. The bundler and the page tests take esbuild,
TypeScript, jsdom and React from the pinned `tools/npm/` (or a Hermes Desktop checkout; `tools/bundle/node-modules.mjs`
has the search order). The plugin itself has no npm dependencies, and users never install `tools/npm/`. It also checks the source tree on every build: only `sdk.js` imports
packages, imports across folders use the aliases (`#sdk`, `#app/`, `#core/`, `#areas/`, `#pages/`, `#shared/`, `#frame/`, `#backgrounds/`) and none
climbs a folder, no import cycles, no file over 400 lines (two large components are
listed as exceptions in `tools/bundle/lint.mjs` until they are split). Where code goes
is described in `.agents/skills/hermretro-dev-page/references/source.md` ("The page's source").

### Link a development checkout

To work on the plugin, link your checkout.

```sh
mkdir -p "${HERMES_HOME:-$HOME/.hermes}/plugins"
ln -s /path/to/hermretro "${HERMES_HOME:-$HOME/.hermes}/plugins/hermretro"
hermes plugins enable hermretro
```

Then turn on **hermretro** under Hermes Market → Plugins and open **HermRetro** from the sidebar, as above. To try
the agent side from another profile, `HERMRETRO_EVERY_PROFILE=1` in the gateway's environment loads its tools,
skills, hooks and prompt in every profile that has the plugin on; the Build page still uses only the `hermretro`
profile.

</details>

<details>
<summary><strong>Run the tests</strong></summary>

## Test

`python tools/check.py` runs the fast checks the same way CI does (`full` adds the acceptance run; see
`AGENTS.md`). The pinned dev tools are set up once with `python tools/dev setup`: ruff (the Python linter and
formatter, into `.dev/py`), the page's npm tools and the engine's build tools. `python tools/check.py fix`
applies the automatic lint fixes and the Python formatting.
The individual commands:

```sh
python tools/check.py unit                                  # fast unit tests, in an empty home (no Hermes needed)
node tools/bundle/bundle.mjs --check                            # the generated files match page/
node tools/engine/bundle.mjs --check                            # the engine's dist/server.js matches its modules
node --test 'tests/page/**/*test*.mjs'                # page tests, including the built page in jsdom
python tools/ci/prepare_toolchain.py                       # once: the toolchain the acceptance run needs
python tools/check.py acceptance                            # real engine, compiler and emulator
python tools/ci/clean_install_check.py                      # clean install into a throwaway Hermes home
python tools/ci/clean_install_check.py --update-from        # the newest release, updated to this commit
hermes -p hermretro tools list                           # the chromatic toolset, only in that profile
```

`hermes plugins doctor` registers the plugin in a temporary Hermes home that is not the `hermretro` profile, so
it reports every tool and hook as "declared but not registered". That is expected; `clean_install_check.py`
checks registration where it matters.

The page test glob already includes the page scenario files (`tests/page/**/page-*.test.mjs`, sharing
`tests/page/harness.mjs`); run one on its own only to read its full output. Run the acceptance test through `python tools/check.py acceptance`, which picks a short temporary
folder: its Unix socket path must stay under 104 characters (macOS's limit; Linux allows 108).

The acceptance run writes its evidence to `notes/evidence/` (git-ignored, like everything in `notes/`).

</details>

## Contributing

Start from `dev`. For development, [link a checkout](#link-a-development-checkout) instead of installing the plugin.
Read the [contributing guide](.github/CONTRIBUTING.md) before opening a pull request.
[Report a bug](https://github.com/HermRetro/hermretro/issues) or [report a security issue privately](.github/SECURITY.md).

[MIT licence](LICENSE) for HermRetro’s own code. See [third-party notices](THIRD_PARTY_NOTICES.md) for the engine and device tools.
For original, user-created ROMs only.

![Stage clear](.github/readme/finish.png)

[hermretro.com](https://hermretro.com/) · [Releases](https://github.com/HermRetro/hermretro/releases) · <a href="#readme-top">Back to top ↑</a>
