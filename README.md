<a name="readme-top" href="https://hermretro.com/"><img src=".github/readme/hermretro.png" width="100%" alt="HermRetro"></a>

<p align="center">
  <strong>Make your own Game Boy or Game Boy Color game.</strong><br>
  HermRetro is a game-making plugin for Hermes Desktop. Describe your idea to the AI assistant,
  play the game on your computer, and ask for changes as you go.
</p>

<p align="center"><a href="#install"><img src=".github/readme/map-install.png" alt="Install" width="25%"></a><a href="#games"><img src=".github/readme/map-games.png" alt="Games" width="25%"></a><a href="#studio"><img src=".github/readme/map-studio.png" alt="Studio" width="25%"></a><a href="#hardware"><img src=".github/readme/map-hardware.png" alt="Hardware" width="25%"></a></p>

## <a name="install"><img src=".github/readme/icon-install.png" width="24" alt=""></a> Install HermRetro

HermRetro requires [Hermes 1.1.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0) or newer.
If you use an older version, update Hermes and reopen it before installing or updating HermRetro.
Setup needs 750 MB of free space. HermRetro runs on Linux (x64 or arm64)
and Macs with Apple silicon.

Before installing, review [what HermRetro can access](#what-hermretro-can-access).

1. In Hermes Desktop, open **Hermes Market → Plugins → Install from Git**.
2. Paste this address, then select **Review repository** and **Install**.

   ```text
   https://github.com/HermRetro/hermretro
   ```

3. Open **HermRetro** in the sidebar. Select **Start setup** to create the studio and download the game tools.
4. Choose a provider. If you need a new connection, select **Add provider**. If you have none, the connection
   options appear automatically.
5. Select a model and choose **Continue**. HermRetro checks the tools, builds a small test game and plays it
   locally. These checks use no AI credits and leave no game in your library.
6. When setup finishes, **New Game** opens in <a href="#studio"><strong>Build</strong></a>.

<details>
<summary><strong>How do I connect an AI model?</strong></summary>

1. Choose **Sign in**, **API key** or **Custom endpoint** in setup.
2. Complete the connection in Hermes. Check that **Applies to** is set to `hermretro`. A model you use in
   another Hermes profile may be missing here.
3. Return to HermRetro and choose the provider. If you don’t see it yet, select **Refresh**.

To change models later, open the plugin settings and select **Studio maintenance → Manage model providers**.

You can also configure a model from the terminal with `hermes -p hermretro model`.

</details>

<details>
<summary><strong>Install from the terminal</strong></summary>

```sh
hermes plugins install HermRetro/hermretro --enable
```

Return to Hermes Desktop and continue from step 3.

</details>

<details>
<summary><strong>What does setup install?</strong></summary>

Install from Git uses the latest release on `main`. If HermRetro doesn’t appear in the sidebar, enable it
under **Hermes Market → Plugins**.

### The studio profile

Setup creates a separate Hermes profile named `hermretro` for game chats, tools and skills. It links to
the plugin you installed. Your usual profile keeps its settings. If the studio profile needs attention,
HermRetro offers a repair option.

### Choose engines

Select **Original ModRetro**, **HermRetro Engine**, both, or **Play only**. Continue installs missing
engines and keeps future projects on the selected releases. Change the selection later in
**Settings → Studio → Engines**. Existing games keep their engine and player versions.

For offline setup, transfer the matching release archive from
[Original ModRetro](https://github.com/HermRetro/modretro-engine/releases) or
[HermRetro Engine](https://github.com/HermRetro/hermretro-engine/releases), then choose **Add package**.
The studio verifies it against the release catalog in the installed plugin. Setup can reuse a matching
local installation. No GitHub account or Codex installation is needed to get the official engines.

### Game tools

Hermes normally includes the required version of Node.js (22 or later). Setup and repair reuse
compatible tools and download missing ones as needed.

- **Building and playing games.** HermRetro downloads [GBDK](https://github.com/gbdk-2020/gbdk-2020)
  from its GitHub releases. It also gets Binjgb and a music template from
  [GB Studio](https://github.com/chrismaltby/gb-studio) and two sound libraries from
  [GBVM](https://github.com/chrismaltby/gbvm) on GitHub. QuickJS and hash-wasm come from the npm
  registry. Standard setup skips `npm install` and package scripts.
- **Automated playtesting.** HermRetro gets [uv](https://github.com/astral-sh/uv) from GitHub to set up
  a separate Python environment. If it can’t reuse a compatible Python installation, uv downloads
  CPython from Astral’s Python builds. PyBoy, Pillow, NumPy, PySDL2 and PySDL2-DLL come from PyPI.
- **Original-only installation.** When installed alone, Original uses its own locked npm runtime, the GB Studio
  and GBVM sources, and Yarn from the npm registry to build the compiler. The host supplies a reviewed
  emulator wheel lock. The optional desktop editor is separate.
- **Optional compiler rebuild.** Developers who run setup with `--build-from-source` also download
  GB Studio and GBVM source archives from GitHub and use Yarn to install dependencies from npm.

HermRetro checks downloads against pinned SHA-256 hashes and keeps verified files for offline repair.
Opening the demo compiles its included C source with GBDK in a temporary directory. Local games and
builds work offline after setup.

Allow 750 MB for the shared toolchain or 3 GB for a fresh Original-only toolchain. The official
engine archives add about 10 MB for Original and 18 MB for HermRetro Engine before installation. Play only skips
the compiler and model setup.

You can leave during setup and reopen HermRetro to continue. Choose **Pause** to stop the download and
**Resume install** to pick up where you left off. [Find your games and downloads](#where-your-games-and-downloads-live).

</details>

<details>
<summary><strong>Privacy, permissions and network access</strong></summary>

### What HermRetro can access

**Projects and chats.** HermRetro stores [your games and saves](#where-your-games-and-downloads-live),
captures, logs and build history on the computer running Hermes. With a remote gateway, this can be a
different computer from the one running Desktop. HermRetro reads and edits project folders you open.
It opens the Hermes session database read-only to match games to chats, recover tool results and show usage.
Resetting the studio can delete the data you select, including games and saves.

**Studio settings.** Setup and repair configure the studio’s workspace, tools, skills and memory.
HermRetro reads and updates the studio’s local configuration and uses the Hermes CLI for profile
operations. It checks the plugin installer lock and install metadata for readiness and updates.
It reads the local session database for chat history, usage and deletion checks. Hermes handles
the chat deletions you request. Your Hermes approval preferences stay in place.

**Engine files.** To find a compatible Original engine, HermRetro checks the local ModRetro Chromatic
plugin cache in Codex. It can copy and verify matching runtime files. It never reads Codex credentials.
Official workers run as local Node.js processes with ordinary user access to projects, tools and
temporary files. They can start compilers and emulators. Selecting an engine limits the operations
available in that game chat. Agents cannot install engine packages through these operations.

**Development checkouts.** The [engine SDK](sdk/README.md) can import local packages or fetch a public
GitHub release with an independently supplied checksum. Package descriptions and results can reach
the model. Portable workers require Bubblewrap on Linux or sandbox-exec on macOS. They can write game
data and temporary files. Player JavaScript and optional WebAssembly run in isolated browser workers.
An installed studio accepts only reviewed components, including when opening existing projects.

**Background tasks.** A Python service starts Node.js workers to run compilers and emulators.
These processes can stay running between builds and shut down when idle. The player serves games
through a token-protected HTTP server that listens only on the local computer.

### What goes online

HermRetro sends no product analytics or usage reports. [Setup and repair](#game-tools) contact
software distributors to download tools. When you continue with selected engines, HermRetro downloads
missing archives from HermRetro’s public GitHub releases. Each URL, byte count and SHA-256 is pinned in
the plugin. Archives are verified outside the plugin directory. Hermes controls changes to trusted releases.
The shared Game Boy player fetches a pinned Binjgb WebAssembly file from GB Studio on GitHub.

**AI features.** Hermes can send your prompts, project content, images and tool results to your chosen
model and image providers. Benchmark runs can send the same prompt to several models. Provider charges
may apply. Hermes manages provider credentials.

**Automatic checks.** Hermes manages plugin updates. To show what changed, HermRetro requests release
notes and sometimes tags from GitHub. When you open **Games**, HermRetro checks for updates from the
original sources of downloaded games. It repeats the check periodically while the page is open.
Local file imports skip these checks.

**Importing and sharing.** HermRetro can contact GitHub or connect to a Git server over SSH to preview
and download projects. Git, SSH and the GitHub CLI manage credentials. You can ask HermRetro to
start the system installer for Git or download and verify GitHub’s official CLI. **Sign in** runs the
CLI’s own web login and shows its one-time code. The CLI stores the login. When you are signed in
with the CLI, HermRetro can check your account with GitHub. Publishing can create a public repository
and upload the files you review. Contributions and Discover submissions can create public forks,
commits and pull requests under your account.

**Discover** is limited to development builds. When enabled, it lets HermRetro contact `discover.hermretro.com` for
listings, artwork, licenses, game downloads and updates.

### Optional hardware

Chromatic access is off by default. After you accept ModRetro’s terms, HermRetro can download and
verify ModRetro’s device software from npm to detect devices, install drivers, stream games and write
cartridges. Writing a cartridge erases the previous game and can destroy saves.
Chat actions follow your Hermes approval settings. **Install on Chromatic** and the Emulator’s
**Chromatic** button ask every time. Recording requires separate camera and USB audio permissions.
On supported Apple Silicon Macs an optional recorder can be downloaded from a pinned
[HermRetro Recorder release](https://github.com/HermRetro/hermretro-recorder/releases) when available.

</details>

## <a name="games"><img src=".github/readme/icon-games.png" width="24" alt=""></a> Made with HermRetro

[Play in your browser](https://hermretro.com/) without installing anything, or select a cartridge to
download the game file (`.gbc`).

<table>
  <tr>
    <td align="center" width="33%"><a href="https://hermretro.com/roms/apex-sprint-gp.gbc"><img src=".github/readme/apex-sprint-gp.png" width="74%" alt="Download Apex Sprint GP"><br>Apex Sprint GP</a></td>
    <td align="center" width="33%"><a href="https://hermretro.com/roms/starling-patrol.gbc"><img src=".github/readme/starling-patrol.png" width="74%" alt="Download Starling Patrol"><br>Starling Patrol</a></td>
    <td align="center" width="33%"><a href="https://hermretro.com/roms/clover-cup.gbc"><img src=".github/readme/clover-cup.png" width="74%" alt="Download Clover Cup"><br>Clover Cup</a></td>
  </tr>
</table>

<p align="center">
  <a href="https://hermretro.com/discover/">Discover more games</a>
</p>

## <a name="studio"><img src=".github/readme/icon-studio.png" width="24" alt=""></a> Make your first game

Open **Build** and describe what the player does and how they win.

> “Make a game called Frog Post. I’m a frog carrying a letter across a pond. Let me hop between lily pads to
> reach the mailbox on the other side.”

Send your idea. When the game is ready, select **Play** to try it beside the chat. Tell Hermes what
happened and what you want to change.

> “I keep landing in the water. Move the second lily pad closer to make the first jump easier.”

<table>
  <tr>
    <td width="50%" valign="top">
      <img src=".github/readme/games.png" alt="Cartridges on the Games shelf"><br>
      <strong>Games</strong><br>
      Pick up where you left off, import a game or share your project.
    </td>
    <td width="50%" valign="top">
      <img src=".github/readme/playtest.png" alt="A playable build beside its game plan"><br>
      <strong>Playtest</strong><br>
      Answer questions as you play or attach a screenshot to show what went wrong.
    </td>
  </tr>
</table>

### Keep a copy of your game

In **Build**, open **Share → Export**. Choose **Game + Source** and **ZIP** to save a copy on your
computer. The ZIP includes the playable game file (a ROM) and a project you can edit in GB Studio.

<details>
<summary><strong>Which files should I share?</strong></summary>

- **Game only** gives someone a ROM (`.gb` or `.gbc`) they can play in an emulator.
- **Source only** gives them the editable project. This is the only option until you have a current ROM.
- **Game + Source** includes both. This is the default when both are available.

Choose **Export** to save a folder or ZIP on your computer. Choosing **GitHub** lets you review the files
and publish them to a public repository using the GitHub CLI.

</details>

<details>
<summary><strong>How do I open an existing game?</strong></summary>

In **Games**, select **Add game** or drop a file onto the shelf. You can import a ROM, a project folder or
a HermRetro ZIP. Use HermRetro only with original, user-created ROMs. You can also preview a GitHub
project before installing it.

Open **Emulator** to play. To edit a downloaded game, you’ll need its source files. Only use **Build ROM**
on projects you trust.

</details>

## <a name="hardware"><img src=".github/readme/icon-hardware.png" width="24" alt=""></a> Play on a ModRetro Chromatic

![Three Chromatic finishes running Clover Cup, Apex Sprint GP and Starling Patrol](.github/readme/chromatic.png)

> **You can make and play games entirely on your computer.** Hardware access is off by default. We haven’t
> tested it on a physical Chromatic yet.

HermRetro uses ModRetro’s official Chromatic tools for hardware support.

Open your game in **Games** and choose **Install on Chromatic**. HermRetro asks you to confirm the game
and device each time it writes to a cartridge.

<details>
<summary><strong>Set up a Chromatic</strong></summary>

When prompted, review [ModRetro’s terms](https://modretro.com/eula) and enable
**Chromatic hardware tools** if you agree. HermRetro downloads ModRetro’s device software from its official
npm package and verifies the download. You can install games without an AI model.

Use **Settings → Chromatic** to install the software separately or turn off device access. This setting
covers device detection, streaming, recording, driver setup and cartridge writes. For actions requested in
chat, keep Hermes approvals enabled to review requests.

ModRetro provides device software for macOS and Linux. On Linux, it requires x64 or ARM64 and glibc 2.39
or later. Use
[ModRetro’s Updater](https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg) for
activation and firmware.

</details>

<details>
<summary><strong>Can I record from a physical device?</strong></summary>

Yes, on Linux and macOS. Connect your Chromatic with a USB cable, open its game in the **Emulator** and press
**Chromatic**. You can watch it there, record videos, keep the last 30 seconds and take screenshots, which are
saved with the game’s captures. Press **GIF** under a video there to keep six seconds of it for the game’s page on
itch.io. This needs current Chromatic firmware. macOS asks for the camera and the microphone, because a Chromatic
sends its picture and sound as those.

Recordings that Hermes makes in a chat need
[HermRetro Recorder](https://github.com/HermRetro/hermretro-recorder), which has no approved release yet. It
requires a Mac with Apple silicon running macOS 13 or later. The recording tools are under
**Settings → Chromatic → HermRetro Recorder**. Removing the recorder keeps your saved media.

</details>

## Help and reference

<details>
<summary><strong>Where are my games? How do I back them up?</strong></summary>

### Where your games and downloads live

By default, your projects are in `~/.hermes/hermretro/games/`. Finish active work, close the emulator
and quit Hermes before copying your files to a private backup outside your Hermes folder. Include
`games/`, any projects saved elsewhere and `library/` for battery saves and their backups.

Build snapshots and image versions live in the studio profile’s `plugin-data/hermretro/` folder.
Hermes stores chats separately. Keep these in your private backup too. A shared game ZIP omits that
private data. The library links games and chats to their original paths and profile, so copying it
to a different computer does not reconnect them automatically.

Updating or removing the plugin leaves your games in place.
**Back up your games before running `hermes uninstall`.** That command removes the entire Hermes home folder,
including the default games folder.

Hermes profiles share `~/.hermes/hermretro/`. If you set a custom Hermes home, look in
`$HERMES_HOME/hermretro/`.

- `games/` holds the projects you create.
- `library/` stores the list of games, thumbnails, chat links and battery saves in `saves/`.
- `.cache/` holds the tools that setup can download again.
- `run/` contains logs and files used by the background service.

Use `HERMRETRO_HOME` to change the base folder or `HERMRETRO_GAMES_DIR` to change only the games folder.

After you use a physical Chromatic, the engine also keeps a record of device operations in
`~/.codex-gb-studio/chromatic/`. Uninstalling leaves this record in place.

</details>

<details>
<summary><strong>How do I update HermRetro?</strong></summary>

### Updating

Hermes manages automatic updates. Install from Git follows our stable `main` branch. Marketplace installs
follow the reviewed catalog version. An explicit Git commit stays pinned.

When Hermes offers a new version, HermRetro shows highlights and the changes since your version.
Press any key, click outside, or choose **Later** to dismiss the prompt for that version.
**Update ready** beside Refresh opens it again. **Update** waits for active builds and game tool installation
before asking Hermes to install. **Finish update** reopens any remaining steps. If the page needs
refreshing, choose **Open commands** and select **Reload desktop plugins** (this reloads all Desktop plugins),
or quit and reopen Hermes Desktop. Closing the window can leave Hermes running in the tray.
Use **Restart gateway** only when requested. A remote installation can require a separate update of the local
Desktop copy in Hermes Market. Updated Python tools and prompt changes take effect in a new chat.
After Hermes updates in the background, **What’s new** shows the changes once activation is verified.

To update from the terminal, use the profile where you originally installed the plugin.
Run `hermes plugins update hermretro`, then reopen Hermes. Updates are supported from the latest release.
Restart Hermes if you’re upgrading from an older version.

### Upgrading from 0.0.4 or earlier

These versions stored games and downloads inside the plugin folder. **Back up the old `games/` folder
outside the plugin and verify the copy first.** Then remove the old `games/` and `deps/` folders from the
plugin directory, update and run setup again. The old library was in `~/.local/state/chromatic-studio/`.
Migration is manual.

</details>

<details>
<summary><strong>What if setup stops or a tool needs repair?</strong></summary>

### If something goes wrong

- **Download stopped?** Reopen HermRetro. Select **Resume install** to reuse the files already downloaded.
- **Test build or playtest failed?** Select **Retry checks**.
- **Tools need repair?** Open the plugin settings and select **Check again**. If offered, select
  **Repair game tools**.
- **Need a fresh install of the tools?** Select **Remove downloaded tools** in the plugin settings and
  resume installation. Your games stay in the library.

</details>

<details>
<summary><strong>Which computers can run HermRetro?</strong></summary>

### Supported systems

HermRetro runs on Linux (x64 or arm64) and Macs with Apple silicon. On a Mac, use the native arm64
versions of Hermes and Node.js.

The current plugin won’t load on Windows or Intel Macs. The
[last version for Intel Macs](https://github.com/HermRetro/hermretro/tree/278ed26abbe425fcf986f38ff4f344e58b59b8c2) is still
available. You can also [play games in your browser](https://hermretro.com/).

</details>

<details>
<summary><strong>What has been tested?</strong></summary>

### What works today

HermRetro is still in early development. See the
[release notes](https://github.com/HermRetro/hermretro/releases) for the latest changes.

- We’ve used an AI model to create, build and test a game. A model that understands images has also
  received screenshots from the emulator.
- We’ve tested installation on Linux x64. Automated checks on Apple silicon cover the code and the service
  that runs game tools.
- Tests for GitHub publishing simulate the upload. We haven’t verified **Ask Hermes** annotations with a
  live AI assistant or tested hardware support on a physical device.

</details>

## Contributing

Read the [contributing guide](.github/CONTRIBUTING.md) and start your branch from `dev`.
For development, [link a checkout](#link-a-development-checkout) instead of installing the plugin.
This lets Hermes use your local changes.

<details>
<summary><strong>How the plugin works</strong></summary>

### How it is built

- `page/` contains the Desktop interface. It calls the backend through `plugin.hermretro.*` methods. See
  the [contract index](.agents/skills/hermretro-dev-architecture/references/contract.md) for the data each
  method accepts and returns.
- `backend/` connects Hermes to the game tools. Its broker gives each conversation its own engine worker,
  coordinates changes to shared projects and controls hardware access.
- [HermRetro Engine](https://github.com/HermRetro/hermretro-engine) and [Original ModRetro](https://github.com/HermRetro/modretro-engine) ship separately.
  The studio checks each selected package against its pinned release. Create your own engine or player with the [SDK](sdk/README.md).
- `skills/` contains the instructions Hermes uses to help make games.
- `tests/` mirrors the source folders. See the [developer guide](AGENTS.md) for the full map.

### Working on the page

Edit files in `page/`. The bundler generates `desktop/plugin.js`, `art/page.css`, `player/frame-shim.js` and the RPC
names. Commit the generated files with their sources.

```sh
node tools/bundle/bundle.mjs
node tools/bundle/bundle.mjs --watch
node tools/bundle/bundle.mjs --report
```

The first command builds once. Use `--watch` to rebuild as you edit or `--report` to see the line count
for each module. See the [page source guide](.agents/skills/hermretro-dev-page/references/source.md) for
module boundaries and import rules.

</details>

<details>
<summary><strong>Try a local checkout in Hermes Desktop</strong></summary>

### Link a development checkout

Replace `/path/to/hermretro` with the full path to your checkout.

```sh
mkdir -p "${HERMES_HOME:-$HOME/.hermes}/plugins"
ln -s /path/to/hermretro "${HERMES_HOME:-$HOME/.hermes}/plugins/hermretro"
hermes plugins enable hermretro
```

Enable **hermretro** under **Hermes Market → Plugins** and open **HermRetro** in the sidebar.

For testing across profiles, set `HERMRETRO_EVERY_PROFILE=1` in the gateway environment. This loads the
plugin’s tools, skills, hooks and prompt in every profile where the plugin is enabled. Build still uses
the `hermretro` profile.

</details>

<details>
<summary><strong>Run the tests</strong></summary>

### Test

Run `python tools/dev setup` once per checkout to install the development tools.
Run `python tools/check.py` for the fast checks. Add `full` to include the acceptance tests.

```sh
python tools/check.py unit                                  # fast unit tests, in an empty home (no Hermes needed)
node tools/bundle/bundle.mjs --check                            # the generated files match page/
python tools/check.py engine                               # reviewed engine contracts
node --test 'tests/page/**/*test*.mjs'                # page tests, including the built page in jsdom
python tools/ci/prepare_toolchain.py                       # once: the toolchain the acceptance run needs
python tools/check.py acceptance                            # real engine, compiler and emulator
python tools/ci/clean_install_check.py                      # clean install into a throwaway Hermes home
python tools/ci/clean_install_check.py --update-from        # the newest release, updated to this commit
hermes -p hermretro tools list                           # the chromatic toolset, only in that profile
```

Use `python tools/check.py acceptance` to keep the temporary socket path short enough for macOS and Linux.
Results go in `notes/evidence/`.

`hermes plugins doctor` checks a temporary profile and may report tools as “declared but not registered”.
Use `clean_install_check.py` to check registration in the studio profile.

</details>

[Report a bug](https://github.com/HermRetro/hermretro/issues) ·
[Report a security issue privately](.github/SECURITY.md)

![Stage clear](.github/readme/finish.png)

[hermretro.com](https://hermretro.com/) · [Releases](https://github.com/HermRetro/hermretro/releases) · [MIT License](LICENSE) · <a href="#readme-top">Back to top ↑</a>
