# backend/game

For local engines, `portable_build.py` verifies declared build outputs and resolves the primary artifact to its exact installed player for the library and loopback server.

One game on disk, as the broker, gateway and player read it: its project, card, layout, releases, playback and saves.
The [library](../library/README.md) keeps the registry of games and the shelf; installing, publishing, building and
Install on Chromatic keep their records in their own features' root halves. The
[game data reference](../../.agents/skills/hermretro-dev-architecture/references/game-data.md)
describes the game card, the object the page receives and the publishing contract.

- `thumbnails.py` reads title-screen thumbnails and decodes PNG and GIF uploads.
- `project.py` handles game IDs, reads project titles and settings and names the game's ROM; `build_output.py` reads
  what a build leaves in `build/` (the game's ROM, older ROMs, the web export's ROM). `descriptors.py` is
  the one rule that names a game's project file. `freshness.py` says whether the playable copy is the current game
  (`export_freshness`; the sources, `source_files`, `source_digest`, `sources_newer_than`); `c_sources.py` lists what
  a C game's build reads, as the engine stages it.
- `game_card.py` reads and writes `game.json`. `game_cover.py` validates `cover.png` (a byte-identical copy of a PNG
  under `assets/` is refused).
- `layout.py` keeps every game folder in the game layout (below), `layout_check.py` checks a folder against it,
  `game_files.py` holds the text hermretro writes there and the templates' files it recognises, `organization.py`
  checks how its `art/` is organized, `categories.py` holds its categories; `release.py` says what a publish holds and records.
- `cartridge.py` (a ROM a Chromatic cartridge can hold), `play.py` (which player plays a game and an installed game's
  checked ROM), `direct_play.py` (the live player's receipt), `saves.py` (battery saves), `ownership.py` (which game
  holds a path, and whether it may have a chat) and `shelf_reads.py` (bounded reads of a game's files).
  A shelf read reuses one project descriptor path while its directory revision matches. Limited scans
  and migrations still check disk directly. The path is released at the end of the read.

## Front door

`backend.game` exports the modules other features use, each with its own `__all__` (the names other features use),
and `BUILD_SOURCES`, `DIRECT_PLAYER_RECEIPT`, `GIF_MAGIC`, `PNG_MAGIC`, `file_sha256`, `game_id`, `game_project_file`
and `valid_id`. The broker and player load it without Hermes.

- `game_id` and `valid_id` identify games; `file_sha256` hashes a file.
- `game_project_file` and `descriptors` follow the engine's project rule. A `.gbsproj` in any letter case
  wins, then a top-level `gbdk.json`. Files and links count. Directories do not. The broker checks
  that the real file stays inside the game before selection. `project.descriptor_name` reads the title
  from bytes supplied by the caller, subject to `project.MAX_C_PROJECT_BYTES` for C projects.
- `project` holds `ROM_STEM`, `canonical_rom`, `built_rom_sha256`, `written_in_c` and where the web export
  is (`has_web_export`, `web_dir`). `build_output` reads the ROMs a build left (`build_artifacts`, `newest_rom`)
  and the web export's ROM and metadata (`web_export_metadata`). `BUILD_SOURCES` is the engine's `_meta`
  key for the source digest of a C build. `freshness` checks source digests and whether the web export
  plays the game's ROM. `play` verifies installed games and chooses playback.
- `release.publish_preview` supplies the approval prompt. `layout` reads game identities and versions,
  `layout_check.check` checks a game folder against the layout, and `game_files` writes a game's text files
  (`write_text`) and says which of them nobody wrote (`replaceable`).
- `game_card.folder_lock` protects the game folder. `game_cover` owns cover paths, size limits
  and conversion of the caller's image bytes to a data URL. `cartridge.MAX_ROM_BYTES` bounds a ROM.

## Thumbnails and saves

Automatic capture fills a missing thumbnail once. Thumbnails are `<library>/thumbs/<id>.png`; a game's battery save
from the player is `<library>/saves/<id>.sav` (`saves.py`: `battery_save`, `keep_battery_save`; at most
`MAX_SAVE_BYTES`, 128 KiB), outside the game's folder so it is never published or installed with it. It follows the
game's library entry: `Registry.move` (Keep both, and its undo) takes it to the new id, `Registry.remove` deletes it.
The original installation retains its rollback backups (`<id>.<digest>.sav`). Deletion reviews the live save and
all matching backups together with `saves.review`, then removes that same set of names. Only an absent file means
an empty slot. An unreadable or invalid save prevents the player from opening or overwriting the slot.
Each name is reached from the library folder's descriptor without following a link, only a plain file with one name
is read, the folder is `0700` and each save `0600`. A save's revision names the game's folder (its device and inode)
and the bytes: a write names the revision it replaces and is published under `capture_changes` only while the save
epoch (`save_epoch`, which only the Games reset advances) is the one it started in, so it never lands on another game
that took the id, over a newer save, or after Delete or the Games reset. A write of the bytes already kept changes
nothing. For a lost acknowledgement, `SaveReceipts` checks the write id, reset epoch, original and current revisions
and exact bytes under that same lock. It holds no RAM contents. A final upload can follow the frame's pending
write only if that exact receipt is still current or the original revision is unchanged. A late pending write
cannot replace the final upload. Moving progress to an occupied name fails without replacing either save.

The card is the project's own `game.json` and
`cover.png` (`game_card.py`).

Which title the user sees: the card's `title` (the project's `game.json`, set by `chromatic_game_info`; `game_card.scaffold` writes a starter card with the project's name), which the `games` RPC answers as `displayTitle` and the pages show (`game.displayTitle || game.title`). The registry's and the RPC's `title` is the project's own name (`project.project_title`: the project file's name, else the web export's, else the stored title or folder name; a C game's `gbdk.json` is read only as a regular file of the game, never through a link, of at most 20 MB, the engine's limit).

## The game's ROM

Every project build writes one ROM chosen by `project.canonical_rom(root)`. A monochrome GB Studio project
or a C game targeting `dmg` writes `build/game.gb`. A V3 project with automatic color settings uses the
target in the last conversion. Other games write `build/game.gbc`.
The broker sets `chromatic_rom_build`'s `outputPath` to it and refuses any other (`game_rom_arguments` in
`backend/broker/dispatch.py`, code `ROM_PATH`). In a new ModRetro Build It chat the first `sourcePath` build
stores its recipe in `gbdk.json`. Once a game is selected, `sourcePath` builds a separate test ROM.
For GB Studio the engine writes the game's ROM bytes into the web export of the
same sources, so `export_freshness` counts a copy that plays other bytes as stale, except in a
project with batteryless saves on, whose web copy GB Studio compiles without them. The shelf's
`rom` is that file; a game last built before it existed falls back to `lastBuild.rom`, then to the newest ROM in `build/`,
then to the web export's ROM. Once that file exists, other ROMs left in `build/` are never the game.

The Games listing can reuse verified direct playback from a bounded in-process cache. Each refresh checks the
descriptor selection, all source paths and metadata, read access, and the ROM's current identity. A changed or
missing file takes the usual verification and web fallback path. The cache keeps only verification metadata.
Emulator status, Play, presentation and serving the ROM use their own verification.

## The game folder

Every game has one layout from the moment it is made (`layout.py`), so it can be published later, alone or with its
source, and updated without being reshaped:

- **game** (every publish): `game.json`, `cover.png`, `README.md`, `CHANGELOG.md`, `LICENSE`, `.gitignore`
  (`project.GAME_FILES`). Game only requires a valid current ROM. It checks any project's build inputs, but only
  Source requires a publishable project layout. Without a project or build inputs, the ROM must match both
  the last successful build and the card. Source includes the ROM when available and omits
  its path, checksum and build provenance otherwise. The ROM path is `project.canonical_rom(root)`, or for a game
  installed without its source the `build/game.gb[c]` its `game.json` names.
- **source** (a publish with the source): the `.gbsproj`, `project/`, `assets/`, `plugins/`, `art/`; for a game
  written in C, its `gbdk.json`, `src/`, `assets/`, `art/` (`layout.source_folders`).
- **local** (never published): `build/` but the ROM (a C build's symbols beside it, `build/game.gb[c].debug/`, too), `docs/` (the agent's plans), `scratch/` (its helper scripts and
  working files), `captures/`, `save-states/`,
  `artifacts/`, `node_modules/`, `.hermretro/`, and anything else (`layout_check.check` warns about an unknown top-level entry).

`layout.ensure(root)` runs when a project is created (`Registry.observe`), when a library game needs its managed
layout (`layout.needs_migration`) and after `chromatic_game_info` changes the card. It gives the game an id (32 hex digits, the same
on every machine, unlike the library's path id) kept in `.hermretro/identity.json` and copied into `game.json`
(`id`), `gameVersion` (`0.0.1` for a new game until a release raises it; a valid one is kept) and `rom` in `game.json` (`game_card.set_fields`; the card's
own `version` is its schema), `kind` (`gbstudio` or `gbdk`, by the project file) and `format` (the card's own when it
is at least its kind's first: 1 for a GB Studio game, 2, `layout.FORMAT_VERSION`, for a game written in C), writes `CHANGELOG.md` and `.gitignore`, and restores an edited id. It rewrites only a
`.gitignore` whose first line says hermretro made it, adds `/scratch/` to one of the user's own that has no line for
it, and never moves or deletes anything; for a game installed without its source it only keeps the author's id. The
README is the agent's: hermretro never writes it, and one that still starts with the marker an older hermretro wrote,
or is a template project's, counts as none (`game_files.replaceable`). A game made here starts with `license` `MIT`
(`licence.DEFAULT`, from `Registry.observe`); a card made for an older game names none. None of
these files is game source (`freshness.source_files` leaves them out). `layout.new_identity` makes a copy (a remix) a
game of its own: a new id, the first version, a fresh changelog, no publish or install record, and `remixOf: {id,
version}` in `game.json`.

`layout_check.check(root)` answers `{ok, problems, warnings}` (each `{code, path, message}`), which the games RPC returns
as `layout`. A problem (`NO_PROJECT`, `NO_ROM` for a game without its source, `NO_SOURCE`, `CARD_UNREADABLE`,
`ID_CHANGED`) makes `chromatic_present_game` refuse with `LAYOUT`; a warning shows the Games card's Layout tag
(each finding's message as its tooltip): `UNKNOWN_ENTRY`, and how `art/` is organized (`organization.check`, also in
`chromatic_present_game`'s `organization`). In GB Studio games, `art/` mirrors `assets/` with `art/<kind>/`,
`art/cover/` and shared files directly in `art/`. Other folders give `ART_FOLDER`. C games can group art in
custom folders. Both kinds of game check for `ART_FILE` (not a kind of file art keeps),
`ART_NAME` (spaces, capitals or underscores, with underscores allowed for names that mirror assets under
standard art folders) and `ART_FORMAT` (a
script or note that is not UTF-8 with LF line endings and a final newline, or JSON the agent wrote that is not strict
JSON indented by 2 spaces; GB Studio's own resources are not checked). `organization.tidy` fixes those line endings in place, never JSON (GB Studio's resources there are kept byte
for byte) and nothing reached through a link.

`backend/publish/gateway/package.py` selects the outgoing files after checking the ROM against the build inputs,
cartridge and card checksum. A public release needs a complete card, license and original README. A playable
release also passes installation checks. An unfinished Source project still passes layout, size and file checks.
Both modes scan the selected manifest
(`backend/publish/gateway/publish_scan.py`: secrets and home-folder paths, in text and in the printable strings of binary files, hard links,
files an install would refuse, and the code under `plugins/`).
`release.py` is what a publish holds and records (nothing reaches the network): `prepare_release(root, version, notes,
fields=, date=)` (the release's writes: `gameVersion` and `fields` in the card, the version's changelog entry, added first
once and never in place of another section (`with_entry`), `organization.tidy` and `layout.ensure`), `files(root, source=...)` (exactly what to
commit: no hidden files, links or linked folders), and after the push `record_publish` (`.hermretro/publish.json`:
`{repo, repoId, accountId, branch, tag, commit, version, source, everSource, history, files, listed?, baseline, payload, t}`, `payload` the `payload_digest` of the copy that went
out, `listed` the newest release with a Discover listing (`{commit, version, files}`) when this one has none, `baseline` the local comparison digest and `everSource` retained across the 30-entry history limit); `published`, `unpublished_changes` and `next_version` read it. `record_pending`, `pending` and `clear_pending`
keep a push under way (`.hermretro/publish-pending.json`: `{repo, repoId, accountId, branch, old, commit, tag, version,
release, source, original, baseline, files, payload, t}`, no credential). `forget_publish` sets both aside in
`.hermretro/publish-unlinked.json`. `record_install`/`installed` keep where an installed game came from, and `local_edits`
compares the game's files with its `fingerprint` (`installed_digest`).

`licence.py` holds the licences a card may name (`LICENSES`) and the `LICENSE` text of each; `layout.ensure` writes
it (never over a `LICENSE` of the user's own; the digests of those it wrote are `.hermretro/licence.json`, which an
update never carries; in a game made here the engine template's `LICENSE`, GB Studio's own that every new game starts with, is replaced;
an installed game's `LICENSE` is always its author's). After each successful build of a game's ROM, the library's `build_record.record_build` records that file's
`romSha256` and `builtWith` (hermretro's version with the engine's identity, and GB Studio's version and commit when the CLI the build ran is the one the
toolchain's setup installed) in `game.json`; `layout.ensure` gives an older game its `format`. Two library folders that hold
one game (one id) carry `duplicateId` in the games RPC.


## Tests

`tests/backend/game/`.
