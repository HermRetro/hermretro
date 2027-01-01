# backend/player

For a portable build, `portable.py` serves a frame tied to the verified artifact and player digests. The host frame in `player/portable/` forwards input and draws pixels. Each instance runs package code in its own worker.

The loopback HTTP routes live in `server.py`. `frame.py` assembles the game or demo frame and adapts the engine player; a game installed from a link, and a game written in C (`game.play.plays_in_shell`), plays its ROM in the demo's bundled player (`shell_build`: its `gbstudio.json` and `rom/game.gb[c]` served for that game), never a web export of its own. `captures.py` owns media files, sidecars and stable capture IDs. `skins.py` reads bundled finishes and the user's skins folder.

**Battery saves**: a library game's frame starts its player on the game's battery save and its revision (the shim's
`data-save`, `data-save-revision`), and the shim posts each write of the player's cartridge RAM to
`codex-save?revision=<the one it replaces>&write=<id>`, one at a time. The library keeps up to 128 KiB
in `<library>/saves/<id>.sav`. `http_response.py` checks the write IDs and returns the new revision. If the response is lost, the frame
retries the same bytes and write id before sending newer progress. The last write for each of 32 recent games
can be acknowledged again while the game folder, save, original revision and reset epoch still match.
On a final page exit, newer RAM can go immediately with `&after=<pending id>`. The server accepts the upload
on the original revision or immediately after that specific write. A late older upload cannot undo it.
An older frame without a write id gets ordinary revision checks only. A conflict returns 409.
An invalid or unreadable save blocks startup and writes with HTTP 503. Only an absent file starts empty.
Before the page closes, replaces or reloads a player it asks the frame to flush (`afterSaves`). The player's Restart
also waits for the server to confirm the save. A conflict stops writes and keeps the game open. A transient failure
or stalled write also keeps the frame open and allows a retry. The player can download the latest RAM as a `.sav`
or confirm Discard & reload. Forced exits have only a best-effort `pagehide` flush.
Only the factory reset's Games part refuses a save read before it
(`captures_paused(saves=True)`). The demo and a guest keep none.

A supported stock GB Studio build can play its canonical ROM directly. The broker keeps the engine's verified
receipt in `lastBuild`, and the player serves the bundled runtime with the receipt's title, author, background,
color correction and controls. The `direct-<buildId>/` URL binds the request to the ROM and configuration.
The frame, config and ROM verify source freshness, and serving the ROM hashes the bytes sent. Capture generations
are bound to that same URL. Requests for a superseded direct build's frame, config, ROM, or captures get 409; static
player annotation modules and skin art still answer 200.

An explicit ModRetro Build It preview can attach to the existing sandboxed player. The `player` RPC with
`desktopPreview: true` checks the game, chat, profile, active worker and exact build before returning the
worker's private frame binding. The normal player URL, tool results and shelf contain no such binding.
An empty `plugin.hermretro.preview` notification prompts the page to check for an opening since its selection,
scoped to the stored session. The page also checks at turn end for tools with no event service. An explicit
open or recovery uses a separate `preview-<pin>/` route, including for custom folders under `build/`.
`preview.py` checks the worker's inventory digest and hashes the bytes it serves. No browser-supplied path can
choose a build. The library keeps its own Play target.

The frame verifies the running cartridge before polling for input or state commands. A fresh preview may
recover a saved state. Connecting to an already running game keeps play intact. Desktop retains its battery
saves and manual capture path. An attached Restart holds the last saved RAM until reload or cancellation.

`capture_hints.py` remembers up to 8,192 UUID-to-filename pairs for each of the last two games listed,
newest first, with a 1 MiB budget for each game's filename strings. The player checks the opened directory's
identity and timestamps. A miss scans that directory. A hit still checks the name's exact spelling, comparing
directory entries directly when another spelling could resolve to the same file and the filesystem cannot
confirm the name. Every read opens and validates the current media and any requested sidecar.

The capture POST checks the frame's game folder, route, ROM checksum and source revision before it reads the form and
again before publication. `capture_upload.py` reads media into a private stage in the runtime folder in bounded chunks,
with 2 MiB for metadata and 128 MiB for media. The same publication path saves the annotation image RPC. The
cross-process capture lock coordinates stage creation and publication with reset, delete and update. The writer
reserves room for the encoded sidecar and for a second copy when the destination is on another filesystem. It makes
that copy in a private directory outside the lock, then repeats the publication checks. A receipt in the runtime
folder identifies the private local copy so a game update can cancel it before moving the game's published captures.
Stage locks distinguish active uploads from abandoned stages during cleanup. The sidecar is installed before the
media becomes visible. Older captures without sidecars are still listed and served.

Chromium writes an MP4 in fragments, which macOS plays with sound and picture drifting apart. The player's
`player/gb/annotations/mp4.js` builds an index before a download or upload, including in a guest game and an engine preview.
`mp4.py` handles fragmented uploads from older players in place. Both leave the samples at their original offsets.

The same indexer handles Chromatic recordings on disk. A temporary record after the index lets recovery finish
writing the header if interrupted. It is removed before publication.

`clips.py` keeps a recording of the Chromatic while the page sends it (`device_recording`): a hidden folder in the
game's `captures/`, so it moves and goes with the game. Finishing publishes it like any other capture. What a crash
left behind is published the next time the captures are listed, once nothing was added to it for a minute.
The game identity and the open folder's device and inode identify the copy approved in Connect. A replacement
at the same library path cannot receive its screenshots or new recording data.
For Last 30 s the folder also holds a `last30` marker. Each save flushes the encoder. A later replay can span
several runs, each with its own header. The indexer joins their video timelines and aligns each run's audio
with its own picture. If a restart left a gap, it appends silent Opus packets and the following sound in playback
order. The originals stay in place for crash recovery. Chromium's Opus header advertises 80 ms of pre-roll
even on a fresh recording. Clearing that field keeps Electron from skipping the first 80 ms of real sound.
The first piece can start before the half-minute mark.
The MP4 index keeps the key frame for decoding and starts playback of both tracks at the cutoff.
The page identifies recordings made on a Mac because the gateway can run on another computer.
Capture Lab measured the Chromatic's USB sound arriving about 40 ms before the picture on macOS.
A `mac` marker tells the indexer to delay playback of the sound by that amount, including for replays
and clips recovered after a crash.

**Guests** (`guests.py`): a ROM that is in no library folder (a benchmark run's game) plays from the server's
memory. `guest_url(rom, colour, title)` keeps the bytes under a fresh 256-bit token of their own and answers
`/<guest token>/rom-<sha256>/index.html`; four at most, the oldest dropped. A guest's token is looked up before any
library route and opens only that guest: its frame (the bundled player, the title as text), a `gbstudio.json` that
names its ROM, those bytes, the bundled player's files and the annotation mount with the bundled runtime. GET and
HEAD only (a POST is 404 with its body unread); a pin that is not the guest's hash is 409. The server's own token is
in none of it, so a guest's frame can name no library route. Its page context has no `captures` (the player's
screenshots and recordings are then browser downloads) and its shim registers no annotation host, so nothing in it
asks Hermes. No folder is known for a guest and nothing is written for one.

Build previews use `guest_url(..., preview=True)`. Equal ROMs share immutable bytes. Each preview
has its own release handle separate from its URL. `release_preview(handle)` drops only that preview
and leaves a stopped server stopped. The four-guest limit still applies if a client disconnects.

## What it adds

- RPCs (`rpcs.py`): `player`, `skins_folder`, `captures`, `capture_image`.
- Tools, hooks: none.
- Events emitted: none. Listens to: none.

## Front door

`backend.player`: `CAPTURES_DIR`, `DEMO`, `DEMO_ID`, `PlayerError`, `captures_paused` (no capture is written while it is held: the factory reset; `saves=True` for its Games part), `capture_root` and `clips` (a game's captures and the Chromatic's clips: `backend/device/`), `get_server`, `guest_url` (a ROM played from memory: Guests, above), `release_preview`, `screenshot_bytes`. Standard library only (never imports `rpcs.py` from `__init__.py`).

## Tests

`tests/backend/player/`.

## Adding here

Follow [Adding things](../../.agents/skills/hermretro-dev-architecture/references/architecture.md#adding-things) for changes to
RPCs, tools, hooks, events or listeners. Update the relevant [contract reference](../../.agents/skills/hermretro-dev-architecture/references/contract.md)
and this README with the tests.

Keep the broker-facing imports in `__init__.py` standard library only. Use the
[player reference](../../.agents/skills/hermretro-dev-page/references/player.md) for page and frame messages.
