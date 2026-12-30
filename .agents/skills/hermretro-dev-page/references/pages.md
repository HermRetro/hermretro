# The pages

This file is the shared contract between the
page (`page/`, bundled into `desktop/plugin.js`) and the backend (`backend/`). Both halves must match it exactly.

## Pages (one segmented control in the header, always in the same place)

The **HermRetro** entry in the Hermes Desktop sidebar opens `/hermretro`.

`Build · Games · Emulator` are always available. Enabling Discover for development adds it after Games. The Benchmark flag adds `Benchmark` after Emulator (`page/pages/benchmark/README.md`). Chromatic and Guide are not designed yet: do not add them. The page opens on
Build, or on the page the user last chose (a remembered page that no longer exists opens Build).

| Page | Design (details below) |
|---|---|
| Build | Game conversations and New Game |
| Games | **Shelf** with cartridge actions and a More menu |
| Emulator | ModRetro's **real player**, always: the game picked on the Games page, else the demo cartridge |

The **Update ready** indicator to the left of Refresh opens the Highlights dialog.
The page asks `plugins.manage list` on the installing profile and connection every 30 minutes.
Only a Hermes offer counts. A catalog update uses the reviewed pin and catalog version.
The owner's `status` with `catalog_only` distinguishes a reviewed pin from an explicit override.
For tracked Git the page looks up the offered commit among the repository's stable tags.
GitHub supplies notes only. The dialog caps them at the offered version and leaves them out if unknown.
Any key, Later or a click outside dismisses the notice. The page stores the dismissed target
and last running version per connection and installing profile. A first visit establishes a baseline.
A subsequent increase opens What’s new once. Hermes alone schedules and applies automatic updates.
For an explicit Update the page rechecks the offered source and target, including after a queue or review.
The Git target is cached and the actual pull can advance further. The completion notes use the loaded version.
The page calls
`plugins.manage update` in that profile (a caution scan or a widened plugin is shown and needs "Install anyway"; a
dangerous verdict is never offered), then the `studio_profile` RPC there, then `plugins.manage toggle` off and on in
the hermretro profile (Hermes reloads only the profile that ran the update), then the app's
`hermesDesktop.reconcileDesktopPlugins` (the call Hermes Market > Plugins makes; not in the plugin SDK, used only when
present) so the app copies and reloads the new page. A storage marker (`update`, with the version it came `from`)
makes the reloaded page open the dialog on the new version and what the releases it brought changed. No update while
something is being built: while a chat in the hermretro profile has a turn under way (`session.active_list` there:
`working`, `waiting`, `streaming` or `starting`; checked every 5 s while an offer is open or queued, an update is unfinished,
or an outside update needs loading, and again right before
anything changes) or the page's toolchain install runs, Update waits ("Waiting…", Cancel forgets it) and starts by
itself once nothing is, keeping any yes already given to Hermes; a failed install status refuses it. A turn started while Hermes updates is waited for before
the hermretro profile reloads (only after a successful check: five failed checks in a row stop there); everything that starts
work (Build sends, Continue after a lost turn, New Game, Restore, the toolchain install, removing the tools, setting up
the hermretro profile) checks the update lock in its handler and greys its control out while an update runs
(`areas/update/lock.js`); a toolchain install already running is waited for before the reload. A failed profile lookup,
or a hermretro profile the status reports but the app cannot reach, stops the update before anything changes, and a
failed profile-settings step leaves it unfinished. Each yes given to Hermes (caution scan,
widened plugin) is kept for the next try. An update Hermes installed whose later steps failed is remembered
(`updatePending`) and shown as "Finish update", which resumes the reload after confirmation.
A lost reply requires evidence of the new version or a retry of that same offer. An update made outside the page (status `restart_needed`: a
terminal, Hermes Market > Plugins) is loaded by itself, once per update, as soon as nothing is being built (a build the live check finds is
retried only on a newer check): the same steps from `studio_profile` on, shown by the chip; the marker is written only
once Hermes runs the new code; a linked checkout is left to the dev loop.

### First-time setup

The shell reads the passive first-run record before opening any page, behind a quiet "Checking HermRetro…" line (no Setup screen, no background). A studio this page already confirmed for the same connection, profile and route revision opens at once on a return to the page, while the record is read again; any other answer replaces it. The shell draws with the newest good status of that connection and profile (whichever chat was focused) while the focused chat's own status is read; actions still wait for their own checks (`canOpenPlayer`). The cartridge welcome screen waits for **Setup HermRetro**. Setup then shows Build's New Game composer, the platformer and the studio header. During profile preparation users can draft an idea locally and, when available, choose Guided or Build it. Play demo opens the bundled Hello Color player without confirming a model choice. Back to setup restores the draft and pending choice. Publication triggers immediate route discovery. The same composer offers Build's picker for the studio model and reasoning level. Use for new games saves the choice. Skip for now leaves the saved default alone. Hermes manages accounts. Returning from provider management refreshes the studio catalog. A connected provider without models stays distinct from a signed-out provider. The compact progress menu shows installer components and offers pause, resume and retry. Hermes renders the studio image toolset settings. Studio verification enables the full Build page immediately, retaining the draft and cursor, or leaves the demo running until the user returns to Build. See `page/areas/setup/first-run/` for the flow and settings controls.

The picker and draft can open on an owned studio while the installer status is pending. Progress controls
wait for its reply.
The page briefly polls faster between GBDK and compiler completion. It can apply verified readiness directly
for a matching route, session, snapshot and operation. Ambiguous replies require another read.

### Games

- **Cartridge grid**: the HermRetro cartridge (`art/cart-hermretro.png`, 299×340, dark grey, HERMRETRO on its top plate) with the game's title screen filling the label window (`left 13.38%, top 28.82%, width 73.24%, height 56.76%`, `border-radius 1.5cqw`, no border). The shell sets the picture as `--cs-cart` once the `page_art` images arrive, without delaying layout; if it fails, only the label is drawn.
- Under each (rows line up across the shelf): title (the card's); one line of tagline (failed: the build error in red; none: "No description yet"; description and genres in its tooltip); a status line (coloured dot + Ready / Changed / Build failed / Not built, then "built … ago"; size in its tooltip); a row of actions.
- The main action is Play (→ Emulator page), Rebuild when changed since the last build (build prompt into its chat, not sent), Fix in chat when failed, Build when never built. Edit opens an editable My games cartridge on Build. On an unbuilt remix, Edit is the main action and Build ROM stays in More.
- The main action and More form a split button, followed by Edit and Share where eligible. Share defaults to Game + Source as a ZIP for playable projects. Keep the labels as the card narrows, hiding icons first.
- More opens a menu with Play last build (changed only), Install on Chromatic ([Install](player.md#install); disabled with the reason), Check (an install whose outcome is unknown), Open its chat for downloaded source, Make cover art / Finish card (incomplete card only), Show in folder, Delete.
- A game's chat is always its Build conversation: every action that opens one (Edit, Open its chat, Fix in chat, Build, Rebuild, the player's Ask Hermes, annotations and Build it in chat) calls `openGameChat` (`page/core/chat-insert.js`), which opens the game on Build with any prompt in its message box, not sent. A game without a Build conversation gets a blank one, bound by its first message; no Hermes chat is ever opened for a game. From the emulator tab beside the chat the hermretro page opens on Build.
- A downloaded game without its source (`source` false) has no chat: none of those actions shows for it, on the card, in the players (Ask Hermes, annotate, the stage's Build it in chat) or on Build (it is left out of Build's games; a selection of it falls back to New game). Nor do they for a game whose `source` is not known yet (`chatless` in `page/core/chat-insert.js`: a tab beside the chat before its status). The demo cartridge keeps its Ask Hermes.
- **Delete** asks `Delete <title>?` with the game's choices (`Delete`; for a game downloaded with its source `Game`, `Source`, `Both`), each that cannot run disabled with its short reason (`No trash for this folder` when the trash cannot take it), and Cancel; it runs as a job (`Deleting…`), everything to the system trash (`page/pages/games/delete/`).
- **My games** and **Downloaded**: two sections, each a plain heading over a shelf. My games holds the user's own games (a remix too) and the Blank cartridge; Downloaded the games installed from a link or imported locally.
- A game showing its title screen rather than a cover gets a small "No cover" tag on the label.
- The hardware state is one chip beside New game ("Chromatic tools on", or the button "Emulator only · Set up my Chromatic"); the full strip stays only on the empty library.
- The label shows the game card's cover art when it has one ([The game card (`game.json` + `cover.png`)](../../hermretro-dev-architecture/references/game-data.md#the-game-card-gamejson--coverpng)), else the captured title screen.
- A game without a complete card offers **Make cover art** (or Finish card) in its menu, which opens that game on Build with the request in its message box, not sent.
- **New game** (header and faded Blank cartridge, or the action in the empty or unreadable library) opens Build's
  New Game form with **Build it** and **Guided**. Navigation alone does not start a chat.
- The empty library keeps the Chromatic status strip.
- **Add game** opens a centered dialog on Games, including in the empty library. GitHub previews start anonymously.
  After a refusal the user can choose a signed-in account. Import accepts a ZIP, folder or Game Boy ROM through the picker or a drop on the dialog or library.
  The review lists package files, size, version and ROM status. New installs default to Game + Source when available.
  Existing installs keep their mode when possible. A project without a ROM shows Source only. Build ROM asks separately for approval.
- **Downloaded** (`page/pages/games/install/`, `page/pages/games/README.md`) appears below My games when there
  are downloads or active installs. Cards show jobs and available updates. The menu offers actions by mode and
  origin, including adding source, importing another version, creating a remix, restoring a missing ROM and going
  back. An edited game or a rollback that removes source or a playable ROM offers Keep mine, Take theirs and Keep both.

### Emulator

- ModRetro's **real player** in a `SandboxedFrame`, served by the backend (`player.md`, the `player` RPC), always. It plays only the game picked with Play on the Games page (remembered across visits in `ctx.storage` `emulatorGame`, `page/app/studio-page.js`); a game a chat builds or presents never loads here by itself (presentations open in the tab beside the chat). A picked game waits for a successful library answer, and one no longer in the library is forgotten (a new game later made in its folder has the same id). With none picked it loads the **demo cartridge** (Hello Color; no chip or extra button for it, and no Install). Tests: `tests/page/pages/emulator/page-emulator.test.mjs`.
- A failed or missing `player` RPC shows a compact notice with the reason and Refresh above an empty device area (for -32601: reload the plugin, Hermes Market › Plugins).
- Above it a thin bar with only the player's controls: keyboard-focus indicator, Install, Chromatic, Ask Hermes, Captures drawer, Full screen (no game tabs: Play on the Games shelf picks the game).
- **Chromatic** connects the user's own one, after a dialog, and shows it live in the emulator's place, on the page and in the tab beside the chat (`#areas/chromatic`): at a whole multiple of the game's pixels, with Record, Last 30 s, Screenshot and Sound under it. Clips and screenshots join the game's captures, and Ask Hermes takes the Chromatic's picture. Pressed again it lets go and the game in the emulator goes on. Left out where the browser cannot record it. Tests: `tests/page/areas/chromatic/`.
- **GIF** under an MP4 or WebM in the Captures strip saves up to six seconds from the current position. It starts at 480 pixels wide and 30 pictures a second. To fit a 3 MB itch.io cover it can reduce the scale, then the frame rate. See `tests/page/pages/emulator/captures/`.
- Below 700 px of page width the bar stops wrapping, and below 560 px its buttons keep only their icons, each with a tooltip; the header likewise stays one row (tighter segments, the update chip's dot only, and below 600 px no wordmark).
- "Hermes rebuilt <game> · Load the new build" banner when the game's web ROM (`web.sha256`) changed after the frame loaded. It lies over the foot of the player's stage (`over-player.js`, given to `PlayerStage` as its `over`: the page's `OverPlayer` field on the Emulator page, directly in the tab beside the chat), so a game being played never moves or changes size when it comes or goes and the player's own header (Pause, More) stays in reach. The Captures strip, which the user opens, is in the page under the bar.
- A loading frame stays unseen behind "Starting the player for <game>…" until its document reports its player (the bridge's `frame.ready`, for that `frameKey`; the frame shim reports once the handheld's picture is decoded), then fades in and stays shown. A document that never reports is shown after 8 s; a new document in the same frame starts unseen again.
- Under the player: a one-line hint ("Hermes shows your game beside the chat when it is ready for you to try.") and the user's own **Open beside the chat** button ([The emulator beside the chat](player.md#the-emulator-beside-the-chat)).
- Default device finish: the first skin in `player/skins/` (**Hermes Edition · Nous Black**).


## Discover

[Discover](../../../../page/pages/discover/README.md) lists approved creator-hosted games.
Keep the grid static. The detail uses the cartridge. Share on Games and Build adds optional
[Discover submission](../../../../backend/publish/README.md#discover-submissions) to the GitHub review.
