# backend/install

Installing a game from a link or from files, its updates, going back to the version before and Keep both. Its root
half, which the broker loads, is what an install is made of: links (`install_source.py`), git and GitHub
(`install_git.py`, `install_github.py`, `install_archive.py`), what a fetched game must be (`install_check.py`), the
locks (`install_locks.py`), the test build (`install_build.py`), reviewed payloads (`install_stage.py`), the previous
version (`install_previous.py`) and the update check (`install_updates.py`). What needs Hermes sits in `gateway/`.

## What it adds

- RPCs (`gateway/install_rpcs.py`, the studio profile only): `game_inspect`, `game_install`, `game_update`,
  `game_go_back`, `game_check_updates`, `game_updates`, `game_jobs`.
  For standalone inspection `game_inspect` accepts one browser-selected ROM via `romChunk`,
  `romAttach` and `romDiscard`. The pending Build chat gets a temporary inspection handle. A failed submission
  releases its upload. The file stays off the shelf.
- Tools: none.
- Hooks: none. On studio start (`gateway/install_rpcs.py`), sweeps the install review cache (`install_stage.start_cleanup`).
- Events emitted: `library.game_moved` (through `announce.game_moved` of `backend.library.gateway`: Keep both moved an
  edited copy to its own folder). Listens to: none.

## Front door

`backend.install` exports the `install_*` modules other features use, each with its own `__all__`, and `SwapError`.
The shelf calls `backend.install.recover` with the game folder, registry and a function that holds a
game's worker. The filesystem recovery code stays independent of Hermes.
`backend.install.gateway` exports the modules contributions builds on, each with
its own `__all__`: `baseline`, `install_steps`, `install_swap`, `install_update`, `projects`.

## Tests

`tests/backend/install/`.

## Discover

Discover is off by default. The studio reads the effective `discover` flag from the private
development workspace on each request. When Discover is off, requests for its catalogue,
assets, previews, reviewed installs, updates and repairs return `FLAG_OFF` before starting work. Jobs inherit the decision
at admission. Under the library path lock the update checks both the installed source and the source selected
by a reviewed choice. Local play, deletion and Go back (including save restoration) work with Discover off.

`game_install` also handles Discover reads without a job id. `discoverList` returns the current public catalogue
with an optional revision. Pass that revision as `since` to receive `unchanged: true` and the matching
revision in place of the games when nothing changed. With `cards: true`, a supporting Worker returns
only id, repository, title, genre and cover. The answer marks these lists with `cards: true` and
advertises `batchCovers` when available. Search requests full listings once to include descriptions.
`discoverDetail` takes an `id` and returns the current full listing as `game`.
`discoverCovers` accepts one to eight distinct `{id, sha256}` pairs in `files`. Its `images` array
holds verified base64 PNGs in order, with null for individual misses. The page retries missing images
individually.
`discoverAsset` looks up an image by repository `id` and `sha256`, and `discoverPreview` takes that id and the
listed ROM's `sha256` and returns a Game-only review. The gateway fetches only from discover.hermretro.com, with
no redirects or account access. ROMs and artwork are size-limited and checked against their listed SHA-256.
Deploy the Worker endpoint `/licenses/<id>/<commit>` before releasing this client. It must serve the
original LICENSE with `X-License-SHA256` set to the lowercase hexadecimal SHA-256 of its bytes.
The id and commit must match the currently approved release. New installs and updates
require nonempty UTF-8 text up to 64 KiB and preserve its bytes through staging and rollback.
`discover.py` constructs the card from the listing. The stable game identity is derived from the numeric repository id.

Confirmation uses the usual reviewed install and job id. A `discover:<id>` source follows only approved releases.
A cached preview or edit decision requires the same approved commit and card, including the ROM and cover digests.
For an available Discover update, Games sends the shelf's `update.advertised` pair (`commit`, `romSha256`)
as `advertised` on `game_update` and any confirmation. A changed pair refreshes the offer and requires a fresh selection. A successful
check without the listing clears the offer. An unavailable or invalid catalogue leaves the last observation intact.
Reinstall restores a missing ROM from the same release or directs the player to Update if it moved.
A listing edit with the same version and ROM leaves the installed files and rollback slot alone. Go back works
offline from the local verified copy.

Studio flushes and holds the player while its game is changing. On restart it restores pending requests
before opening the emulator and reconciles them through `game_jobs`. A completed swap retires the old
save revision even if later bookkeeping fails. A failed update-cache write returns success with a warning.

An existing battery save or a changed or unknown cartridge type or RAM size requires explicit confirmation.
The choice covers the current save digest as well as the reviewed release. Under the capture lock, the swap
checks that digest again and backs up the live bytes in `<library>/saves/<library-id>.<sha256>.sav`.
The rollback slot records only the digest (`batterySave`, empty if there was no save). Go back asks before
replacing different progress, backs it up in the same place, then restores the previous save or its absence.
A missing or damaged required backup stops the swap. A failed restore reverses the folder swap.
Deleting the game removes its backups. Older slots without this field leave the live save alone.

## Installing a game from a link

`gateway/installs.py` installs a reviewed game from a link or a local import. The Games page reaches it through `gateway/install_rpcs.py` (below), passing
`workers=game_workers.BrokerWorkers()`.

- **Links** (`install_source.resolve`): `owner/repo`, `owner/repo/sub/dir`, `owner/repo#sub/dir`, a GitHub page or
  clone URL (`…/tree/<rest>`, with or without `https://`), SSH (`git@host:path`, `ssh://host/path`) with `#sub/dir`,
  and `file://` only where the caller allows local sources (`allow_local`, tests). Only HTTPS to github.com and SSH
  otherwise; a link with credentials (a password or token in it, a query other than GitHub's own `?tab=…`, which is
  dropped) is refused (`BAD_LINK`), never scrubbed. `…/tree/<rest>` is settled against the repository's branches and
  tags, the longest that `rest` starts with winning (`feature/demo` may be a branch or `feature` and a folder); a link
  without one gets the default branch, so a source always records its branch. A source read back from an install
  record is checked again the same way before git sees it.
- **Same source** is the same repository and folder in it (`Source.canonical`: no branch, user name or `.git`); the
  branch may differ, and a reinstall from another branch updates the game to the branch reviewed.
- **GitHub** (`install_github`) resolves the default branch or longest matching ref and downloads a ZIP for that
  commit. Public requests need no Git or sign-in. After a refusal users can request an account list, then select
  a login for this preview. The archive redirect to codeload gets no authorization header. Update checks stay anonymous.
- **Imports** (`import_files`, `install_archive`) take sequential chunks of browser-selected files, capped at 64 MiB.
  A ZIP or folder contains a HermRetro project. A standalone ROM gets a card with a content-based id and a local
  checksum. A local source records a label and content revision and never enters the update queue.
- **Git** (`install_git`) handles SSH and local test repositories with interactive prompts disabled.
- **A Git fetch** (`install_steps.fetch`) is shallow and partial (`--filter=blob:limit=20m`, `--no-checkout`). Its tree
  is listed first (`install_git.tree`) and refused before checkout for a link, a submodule, a file over 20 MB (or left
  out by the filter), more than 5000 files or 50 MB, or two paths that are one on a Mac's disk (letter case, Unicode
  spelling); then its card is read (`NOT_INSTALLABLE` for any of these: both modes stop).
- **A reviewed fetch**: a gateway can reuse the raw payload it inspected, or that an update's question fetched, for
  that exact transport URL, branch, subfolder and commit. GitHub and local confirmations require that exact preview.
  Failure to retain either preview or an update choice returns `PREVIEW_UNAVAILABLE`. Expiry asks for a new
  preview. A Git confirmation checks the remote tip. The gateway copies the archive into private staging, verifies the copy's SHA-256 against its in-memory inventory and runs the usual payload checks there.
  A Git cache miss uses the shallow fetch. The cache under `<hermretro home>/install-reviews/` keeps up to eight
  archives and 128 MiB for up to ten minutes of reuse. One gateway thread removes expired archives while idle and
  retries filesystem failures. Studio startup sweeps expired archives, interrupted writes and pending deletions. A
  copy holds a claim until staged.
  Delete marks the game's archives before moving its files, then removes the archives. The cache retries any that
  could not be removed and excludes them from claims while they remain. A Games reset clears archives in the marked
  cache directory while preserving its other files.
- **Install modes** (`install_check.take_payload(checkout, game, mode)`): only what the mode publishes is taken. The
  payload's project file (the one rule) is read with its card first, in either mode: a `gbdk.json` needs a card of
  `kind` `gbdk` (`KIND`) and `format` 2 or later (`FORMAT`), a `.gbsproj` a card that does not say `gbdk` (`KIND`); a
  payload with neither keeps its card's kind and format. The game alone (`game`): the game files and the ROM its
  `game.json` names, never a project file, so a broken project file cannot block it. With its source (`game+source`,
  one regular project file, else `NO_SOURCE`): the project file under the name it has and the source folders of its
  kind too (`layout.source_folders`: `project/`, `assets/`, `plugins/`, `art/`, or a game written in C's `src/`,
  `assets/`, `art/`), hidden files included. Without a mode (direct callers) it is the folder's own, and source
  folders without a project file are refused (`SOURCE_WITHOUT_PROJECT`), as is more than one
  (`PROJECTS`), and an entry named like a project file of the kind that wins (the `.gbsproj` names when there is one,
  else `gbdk.json`; `descriptors.of_winning_kind`) that is not a regular file (`BAD_PROJECT`: a folder, which the one
  rule does not count, or a project file that is a link). A folder named `gbdk.json` beside a `.gbsproj` plays no
  part. The review archive keeps every entry of the winning kind's names, so its copy is checked the same way.
  Everything else (`build/web`, other build output, notes, another machine's `.hermretro/`) is left behind and
  deleted: no fetched browser code is ever served, the playable copy is made again here.
- **Unbuilt Source** needs an explicit `sourceAvailable: true`, `romAvailable: false`, no ROM fields and a project.
  The shelf offers no ROM repair for it. A valid unbuilt project can be restored by Go back.
- **The check** (`install_check.check(game, mode)`, `cartridge.inspect`): a `game.json` of at most 64 KB with a game
  id and a title, a `format` this hermretro reads (`layout.FORMAT_VERSION`; newer is `NEWER_FORMAT`), a ROM at
  `build/game.gb[c]` that a Chromatic cartridge can hold (32 KiB times a power of two up to 8 MiB, matching its
  header; the Nintendo logo and both checksums; a cartridge type GB Studio or GBDK writes, `cartridge.CARTRIDGE_TYPES`;
  `.gbc` only for a colour game), equal to the card's `romSha256`, which the game alone must have (`NO_ROM_SHA`), a
  usable cover (its size read from its header before it is decoded, and never decoded past what that size needs),
  and the project's folder for a game with its source (`project/`, or a game written in C's `src/`). Its limits (5000
  files, 20 MiB a file, 50 MB in all) are a C build's own, so a game written in C that installs is within them. A game with its source installs either way, but is built
  here only with the user's consent (`needsBuildConsent`; `plugins` lists its plugin files for them to see), see the
  test build below.
- **`inspect(link)`** answers what the link holds (title, id, version, format, `author`, `licence`, cover, README,
  `containsCode`, `needsBuildConsent`, `plugins`, the games that already have its id with their library `id`,
  `mode`, `ref` and `commit`) with the exact `commit` and `source` (`{canonical, url, ref, subdir}`), and `modes`:
  `{game: REPORT, "game+source": REPORT | null}` (null without an entry named like a project file), each `REPORT` `{ok, problems, size, files}`
  checked on a copy of that mode's payload, so a good ROM with a broken project still installs alone. `ok` false
  (with `problems`) when the link holds no game this hermretro reads. `conflict`, for the same game from another
  source: the game the user has (`holder`: `{id, title, root}`) and, for each mode that installs, what Overwrite would
  do to its files (`install_conflict.changes`: `deleted`, `replaced`, `added`, measured on that mode's payload given an
  install's layout), and what Rename suggests (`rename`: `{title, taken}`, `taken` the library's games as `{id, title}`, `install_conflict.rename_offer`).
- **`install(source, commit, mode=, workers=)`** installs that commit in that mode (`SOURCE_MOVED` when the branch
  moved; `identity`: the game id reviewed, another is `CHANGED`), gives it its layout and record and renames it into
  place (`<Title>`, `<Title> (1)`, `<Title> (2)`, …), then registers it; a folder an earlier install placed but did not register is
  found by its id and registered instead of copied. `testBuildDue` says a game with its source has not been built
  here from the commit installed; `allow_build=True` (also on an update, and on installing the same commit again) is
  the user's consent, and then it is built at once. The page never sends it.
- **One id per machine**: installing a game the library has from the same source is an update, in the mode it was
  installed in unless a reviewed preview explicitly switches mode; from another source it installs only as the user chose (`conflict`,
  `gateway/install_conflict.py`; none is `ALREADY_HAVE`), once the incoming game is fetched, checked and staged. **Rename**
  makes it a game of its own (`install_swap.make_own`, as Keep both does: a new id, `remixOf`, the install record kept
  as `imported.json`) titled as the user chose (a title another library game has, letter case aside as
  `install_conflict.fold` sets it, is `TITLE_TAKEN`) or, with none chosen, `<Title> (n)`, the lowest `n` no library game or games folder has; it gets no
  updates from the link. **Overwrite** reserves and rechecks the old game with the confirmed Delete revision.
  Under the games and save locks it verifies and registers the replacement in a separate folder with a fresh library
  id before moving the original to the trash. New downloads, remixes and Keep both also skip names still owned by a
  missing library game or its saved progress and backups. A folder suffix leaves the displayed title alone.
  Overwrite checks the full review again after registration. If anything changed it keeps both games.
  A stop after registration can leave both copies on the shelf. Cleanup never resumes without a fresh review.
  `replaced` names the original and chats deleted with it. A failed cleanup returns `warning`, without `replaced`
  if the original remains.
- **Locks.** Each game id has one install, update, go back or publish at a time (`install_locks.id_lock`,
  `<games>/.hermretro-installs/<id>.lock`, outside every game folder); names and folders in the games folder change
  under its `games.lock`, so no install claims a game's name while a change has it vacant. An install, update and go
  back take `changes.lock` (in the run folder) shared from their first step (settling the link) to their last
  (`install_steps.holding_off_reset`), and each id lock takes it too; the factory reset's games part takes it
  exclusively, all without waiting: a reset is refused (`GAME_BUSY`) while an install, update, go back, publish or
  update check runs, and none starts while it deletes the games.
- **The record**, `.hermretro/install.json`: `{source: {canonical, url, ref, subdir}, commit, mode, rom: {path,
  sha256, published}, kind, fingerprint, fingerprintVersion, installedAt}` (`url` carries no credentials; `rom` is the
  ROM the install checked, `published` whether the author's `game.json` named its SHA-256; `kind` the version's kind
  as installed, `gbstudio` or `gbdk`, which a record without one is taken to be `gbstudio`). `installed_digest` (the
  `fingerprint`, version 3) covers the game files but a README and `.gitignore` nobody wrote (`game_files.replaceable`),
  the `LICENSE` hermretro writes and `game.json`'s fields it writes itself (`layout.MANAGED_FIELDS`: `format`,
  `romSha256`, `builtWith`), every file of the project and the source folders (hidden ones too), a project file that
  is a link by its link text (never followed), a C game's `src/` as its build lists it (`c_sources.entries`; a
  refused walk counts as changed), and for the game alone its ROM; a game with its source rebuilds its ROM, so its
  ROM and build output never count as an edit, and a game alone that gains a project counts.
- **Ids.** The game id in `game.json` (32 hex digits, `layout.game_identity`) is the same on every machine and through
  every publish and install; the library's id (`game_id`, 12 hex digits of the folder's path) is this machine's, and
  changes when a folder moves (`Registry.move`).
- **Playing it** (`backend/game/play.py`): an installed game, and a game written in C (`plays_in_shell`), always plays its ROM in
  the player's shell (the bundled GB Studio
  player the demo cartridge uses, `player/web`), with its source or without, never a web export: a web export is GB
  Studio's `index.html` with the project's settings in it, and GB Studio's custom HTML header setting lets a project
  put its author's script there, so even a copy built here from imported source could run that script. Every ROM the
  shell plays is read once (`verified`: a regular file in the game's folder reached through no link, at most 8 MiB),
  and the player serves exactly those bytes under a URL pinned to their SHA-256 (`rom-<sha>/`; 409 once they
  changed). A game without its source (`rom_only_record`: installed so, or the edited copy Keep both kept, whose
  `.hermretro/kept-rom.json` keeps the checked ROM) plays only its checked ROM while it is those bytes: the shelf
  shows no other file in `build/` for it, and `romChanged` when that ROM changed. One with its source plays its own
  `build/game.gb[c]`. The games RPC describes that ROM as its `rom`/`webExport`/`web` (`shell: true`);
  `chromatic_present_game` takes a game alone's checked ROM as current (`play.playable_freshness`,
  `pipeline.rom_state`), its test plan's checks still applying. A remix of an installed game (`release.imported`, its
  `imported.json`) counts as installed (`play.is_installed`): it plays in the shell and gets no browser copy.
- **Its conversation**: a game alone has no project; its own chat's worker has its folder as its workspace and runs
  only reads, the emulator and the hardware tools on its checked ROM (`backend/broker/installed.py`). The Install on
  Chromatic prompt goes to the game's own Build conversation and claims only what was verified for its very ROM.
- **The test build** (`backend/install/install_build.py`): building a game with its source trusts its author's source here (a GB
  Studio game's plugins, the project's own engine in `assets/engine/`, compiler settings GB Studio hands to a shell; a
  game written in C's source, handed to a compiler that is not confined to it), so it waits for the
  user's consent, `install.json`'s `buildConsent: {commit, digest, at}` for the commit installed and the digest of its
  source as installed (`sourceDigest`; an update asks again, the user's own edits since do not). A remix of it is
  built only with the consent in its `imported.json`, by the same check. Build ROM previews the current identity, commit and build
  input digest. The broker rechecks them under its hold and folder lock before recording approval. Once allowed, `BrokerWorkers.test_build` builds it once in the broker (`test_build`), under
  an exclusive hold and the game's folder lock, which records `testBuild: {sha256, commit, matches, t}` (`matches`:
  the ROM it was installed with, the author's `romSha256` the install checked, never what `game.json` says now) and
  an ordinary `lastBuild`, so it can be presented like a build in its chat. Builds are repeatable, so the same source
  gives the same bytes.


## Updating, going back and the update check

**`update(root, workers=, choice=, source=, commit=, expect=, repair=)`** (`gateway/install_update.py`) runs in this order:

1. **The baseline**, read under a shared library path lock: the root, library id, game id, canonical source, branch,
   mode, commit and the edit check with its digest. The read leaves the installed game alone. Git runs after the
   path lock is released.
2. **The fetch and the kind**: the reviewed or fresh fetch into a `.install-*` folder (a same-source install carries
   its prepared payload into the update and checks the tip again after taking the game id lock). A source that now
   holds another game is `ANOTHER_GAME`; an incoming version of the other kind is `KIND_DIFFERS`, before its source is
   required or a choice is asked.
3. **A choice**: a game edited since it was installed answers `needsChoice`, with `expect: {baseline, source,
   commit}`: for the shelf's Update the tip it fetched, for a reviewed update (the link pasted again) the source and
   commit the user read. Every question, including one an edit made during the fetch asks when comparing, keeps what
   it fetched in the review cache, and the choice's run installs exactly that commit (`BAD_COMMIT` when `expect` has
   none), reading no Git remote, even when the branch has moved since; both wait up to ten seconds for a cache another
   inspection is using. A missing GitHub or local preview returns `PREVIEW_EXPIRED`. Only Git transports can
   fetch the commit again (`SOURCE_MOVED` when the branch moved). `keep_mine` changes nothing and fetches nothing.
   Checks use the reviewed mode when changing contents, otherwise the recorded mode (a `game+source` install whose repository dropped its source is `NO_SOURCE`, and stays
   as it is).
4. **Reserving** (below): use the baseline's game id before reading the folder again. `GAME_BUSY` changes nothing.
5. **Comparing**: the baseline read again under the reservation, and `expect`: any difference is `CHANGED` (a staged
   update cannot land on a copy whose mode, commit or source changed meanwhile, and of two updates staged together
   the second is refused); an untouched game edited meanwhile answers `needsChoice`.
6. **The change** (below): `take_theirs`, or an untouched game, is the replace; `keep_both` makes the edited copy
   `<Title> (edited)`, the user's own game with a new id (`layout.new_identity`, its changelog kept), which keeps its
   library entry (chat, session, builds) and, through `library.game_moved`, its build history and image versions.

It keeps the user's local files (`docs/`, `captures/`, `save-states/`, `scratch/`, `build/`'s other files but the ROM,
its symbols and `web/`, `.hermretro/`'s own files), merging folders, and keeps a file whose name the new version now uses beside
it as `<name> (yours)` (`install_carry`). It drops the game's recorded build. A source that now holds another game is
refused (`ANOTHER_GAME`), and so is a version of the other kind (`KIND_DIFFERS`: the installed version's recorded
`kind`, whatever the user changed since, against the incoming version's, by its project file and its card: a game
keeps its kind), before any folder is swapped. **Reinstall** (`repair=True`) puts a deleted ROM back: when the branch is still at the
recorded commit, a matching reviewed payload can supply just the missing ROM. Switching branches uses the
normal update and edit choices even if both branches point to that commit. Local imports can still restore
from a renamed package with identical contents. The restore checks the recorded checksum and leaves edits
and previous versions intact. A remote restore records the observed branch tip for update checks. The shelf
and `chromatic_present_game` compare the current GB Studio build inputs with the digest recorded for the
packaged ROM, even when the ROM was restored after an edit. The shelf reuses the digest while the paths
and file stamps match. The emulator can still play the verified ROM. When the branch moved, Reinstall rechecks the selected installation under
the game and path locks.
If the installation still matches, it returns `MOVED` and records the tip so Update shows at once. If another
action changed the selection while Reinstall staged the files, it returns `CHANGED`.

**`go_back(root, workers=, choice=, expect=)`** restores the previous version (`install_previous.previous`: the slot
must match the identity, source and recorded mode transition, else `NO_PREVIOUS`; of the game's own kind,
else `KIND_DIFFERS`): its ROM, its files and
its build record (the slot's `lastBuild`, only while its `sha256` is the restored ROM's and its `sources` the restored
`source_digest`). Save states are carried with the user's files (the Desktop player serves none yet). Go back asks first when the game has edits or
the restore would remove source or a playable ROM. The choice is bound to the baseline, previous commit,
version, mode and playability. Keep mine changes nothing, Take theirs drops the edits, Keep both makes
the edited copy a remix and restores the slot. The newer version is deleted: going back runs one way, and Update
fetches it again. The Go back RPC resolves the library path under its shared lock at admission and job startup.
A replacement holding the lock answers `GAME_BUSY`. The job can only restore the game identity it was admitted for.

### The reservation

`game_workers.reserve(root, workers)`: the game's id and library path locks without waiting (another install,
update, go back, publish or delete of it is `GAME_BUSY`), then the broker's hold (`BrokerWorkers.hold`, which starts the
broker when none runs: `GAME_BUSY` while a conversation has the game open). A refusal leaves the game and its records
intact. The path lock file stays in the runtime directory. The locks end with their process, and a hold a stopped
gateway left ends on its own (`HOLD_SECONDS`). The broker does not
stop while it holds a game (a plain shutdown is `BUSY`, retirement and the idle exit wait), and a retiring broker takes
no new hold (`RESTARTING`). The order is id lock, library path lock, hold, folder lock, games lock. The path lock
is keyed by library id and stays available while a swap moves the folder or its library entry. Update and Go back
check that the staged game's identity and install record are still present before asking for the hold.

### Changing an installed game

Each change works in one folder `W`, `<games>/.hermretro-installs/recovered/<folder>-<UTC time>/` (`install_swap.Change`),
on the games' disk: the staged payload (or, for Go back, the slot) is renamed into `W/incoming` first, and the old
version goes to `W/previous`. Nothing is deleted or overwritten until the new state is in place; a failure or a stop
leaves at most an extra copy, in `recovered/` or the slot, never a lost file. A failed step answers `RECOVERY_NEEDED`
with `kept: W` whenever `W` still holds anything of the user's; `SWAP_FAILED` ("nothing was changed") only when every
move was undone.

**Replace** keeps the old version for Go back on an update or Take theirs. A full Reinstall replaces the game
without saving a previous version. Restoring just the missing ROM skips this swap entirely. For Go back, `incoming`
is the slot, moved into `W` first so the user's files stay in `W` until the replacement succeeds.

| Step | What it does | A gateway that stops after it leaves |
|---|---|---|
| 0 | Update and Take theirs: write `.hermretro/slot.json` into the game, `{identity, canonical, mode, version, commit, lastBuild}` (its library build record, read under the reservation) | The old game, with a `slot.json` nothing reads in a live game |
| 1 | `carry(root, incoming)`: the user's files, everything but the folder lock's file | The old game, without the user files moved so far; they are in `W/incoming` |
| 2 | Under the games lock, back to back: rename the game to `W/previous`; move its lock file into `incoming` (so the lock follows the game); rename `incoming` to the game's place | Between the first and the third rename the game is away: the old copy in `W/previous`, the new one with the user's files in `W/incoming`. After the third: the new game |
| 3 | `carry(W/previous, root)` again: anything written into the old folder after step 1 | The new game; any such late file still in `W/previous` |
| 4 | The library: `forget_builds`, then `upsert` (Go back: with the slot's build record under the checks above) | The new game; once `forget_builds` ran, the outgoing build record is gone from the library and kept only in `slot.json`; a restored version has no build record until it is built again |
| 5 | Update and Take theirs: the previous slot to `W/old-slot`, then `W/previous` to `previous/<id>` (only when it has a ROM the shell can play) | The new game, registered; between the two renames there is no slot (no Go back) and both old copies are in `W` |
| 6 | Remove the restored folder's own `slot.json`, then `W` | The new game; `W` partly removed (only copies already superseded) |

A failure in steps 0 to 2 undoes what ran, in reverse (for Go back, the slot goes back to its place). A failure in
step 3 or 4 leaves the new game and answers `RECOVERY_NEEDED` naming `W` ("The update is in place, but …"); one in
step 5 or 6 leaves the new game registered, with the old slot, no slot or the new slot as far as the step went, and
`W` named the same way.

**Keep both** (an update, or a go back): the edited copy becomes the user's own game in place, before anything moves;
then it moves to its new name and the other version takes the old place.

| Step | What it does | A gateway that stops after it leaves |
|---|---|---|
| 0 | The records steps 0 and 1 rewrite copied into `W/records`; `kept-rom.json` (a game alone's checked ROM) and `imported.json` (the install record) written into the game | The old game: both records are ignored while `install.json` exists |
| 1 | `layout.new_identity(root, fresh_changelog=False)`: a new id, `remixOf`, no `install.json`; its card's title `<Title> (edited)`, its own title as the user left it | The user's remix at its old folder, registered there with its chat and history; the other version in `W/incoming` |
| 2 | Under the games lock: rename the remix to `<Title> (edited)` | The remix at its new folder, its library entry still naming the old place, which is empty |
| 3 | `Registry.move(root, remix)`, then `library.game_moved` | The remix registered with its chat; the old place empty; the other version in `W/incoming` |
| 4 | Still under the games lock: rename `W/incoming` to the old place | Both games in place; the new one not yet in the library (the next install of its link registers it) |
| 5 | `upsert(root)` (a go back: with the slot's build record under the checks above); an update retires the previous slot to `W` | Both games registered |
| 6 | Remove `W` | Done |

A failure in steps 0 to 2 puts the copy's records back from `W/records` (one rename each), and it is the old game
again; a record that cannot go back answers `RECOVERY_NEEDED` naming `W`, which keeps its copy. When the library
cannot follow the remix (step 3), the remix is renamed back to the place its entry names and its records are put
back, so no other game can take its entry (and with it its chat); when that rename fails too, `RECOVERY_NEEDED` names
both the remix and `W`. A failure after step 3 leaves the remix as the user's game and answers `RECOVERY_NEEDED`
naming what is not yet in place. Keep both loads all listeners before taking the download or slot.
Delete loads them before trashing a game or its source. A listener of `library.game_moved` that fails (its build history or its image versions,
each moved whole or not at all) stops the change before step 4: the remix is renamed back, its records are put back
(its identity first, so its library entry, which takes the identity on disk, is the old game's again), its library
entry follows it, and undo callbacks run in reverse order (`SWAP_FAILED`, nothing changed). Listeners register
each completed rename with `on_undo`, so history already at the destination stays there. When any of that fails, `RECOVERY_NEEDED` names where the copy, `W` and its history are, and the old
place is not taken.

### Returning after an interrupted change

Before the first move, `W/change.json` records the original and incoming folder identities, their install records'
digests, the game id, the original lock, the slot and any battery save revisions. Each rename in the first carry
also records its relative paths and file identity in `W/carry.jsonl`. Each move flushes the log and its running
digest before renaming anything. A truncated log stays available for manual recovery even when the change stopped
before its first checkpoint. An older log can be replayed once its completed digest verifies. A successful change
or a complete undo removes these with `W`.

The Games page checks for unfinished changes before reading the shelf. Recovery takes the same reservations as
an update and skips a busy game until a later read. A stop before the new folder reaches the shelf reverses the
recorded moves, restoring the old folder, lock and any consumed Go back slot. Once the new game is in place,
recovery finishes the save, late carry, library registration and previous version as needed. Keep both can resume
only after its registry and history transfer was acknowledged. A recovered change retires its record as
`W/resolved.json` and leaves extra copies there.

The shelf reports the location of any ambiguous change. Examples include a different game at the original path,
a missing record, a newly occupied filename, conflicting save progress, or an interrupted Keep both transfer.
Carry and undo both refuse to replace a file that appeared after the name check. Keep both skips paths still
owned by missing games or their saved progress. The old copy stays recoverable until registration succeeds.

### The previous version

Each downloaded game keeps at most one old version at `<games>/.hermretro-installs/previous/<id>/`: the old version's
folder itself, once the update carried the user's files out of it, with its own `install.json` and its `slot.json`.
After Take theirs it is the user's edited copy. An update retires the one before (Keep both too); Go back consumes it;
a slot requires a verified ROM or an intentionally unbuilt source project. It holds the old payload and nothing of the user's, so it is
at most one more copy of the game per game. `shelf.installed_from` shows it as `previous: {version, commit, mode, playable}`.

### The update check (`backend/install/install_updates.py`)

`<library dir>/updates.json`, by game id: `{attemptAt, seen: {canonical, ref, commit, version, at} | null}`, changed
under `updates.lock`. Discover observations include `romSha256`. A delisting clears `seen` and retains the
source and time in `delisted` until a newer observation replaces it. `start(registry)` (the `game_check_updates` RPC, when the Games page opens and hourly) takes
`updates.batch.lock` without waiting (held: `checking: true`, nothing started) and checks downloaded games whose
`attemptAt` is more than 15 minutes old. Up to four workers check Git sources and the shared Discover catalogue.
Both `game_check_updates` and its older name `game_updates` skip disabled Discover games before scheduling.
Workers check the installed source again before writing `attemptAt`, so even a failed check counts. Discover records
attempts in groups of up to 64 games before fetching one catalogue revision across pages. Only games whose attempts
were saved take part. The first request timestamps the revision so a later delisting wins. A failed fetch keeps each
game's last observation. For each group of results the worker reopens the cache under `updates.lock`, rechecks each
identity and source, and saves the results before notifying the page. A cache I/O failure skips just that group.
Installs and updates always check approval again independently.
A result is kept only while its
`canonical` and `ref` are the install record's now, replacing a `seen` that is empty, for another branch, or older;
an update and a Reinstall write what their own fetch saw by the same rule, its `at` when the fetch's remote answered
(so installing 0.0.2 never hides a 0.0.3 seen since, even by a check while the update checked out, and a reviewed update on `beta` rebinds the entry at once). For HTTPS GitHub sources a commit not seen
before has its version read from `raw.githubusercontent.com` at exactly that commit (`install_git.remote_card`: no
redirects, 15 s, at most 64 KB + 1 read, anonymous even after a refusal), kept only
when its card is this game's. The shelf reads only the cache: `install.update: {available, version, remoteVersion}`
(`available` only when a successful check saw the record's branch at another commit), null when the cache cannot be
read. Each change is told to the page as `plugin.hermretro.updates`. The factory reset deletes the cache with the
games.

### Jobs and the RPCs (`backend/library/gateway/jobs.py`, `gateway/install_rpcs.py`)

`game_install`, `game_update` and `game_go_back` start a job and answer at once with its record; `game_jobs` lists
the records this gateway knows, and each step and end is told as `plugin.hermretro.job` (`api.broadcast`). The page
picks each job's `requestId` and keeps it before it asks: the same id with the same params is the same job (running or
ended, with its result), with others `REQUEST_REUSED`. A new Go back request can return `NO_GAME` for a missing game,
`GAME_BUSY` during replacement, or `CHANGED` for a different game at that path. If the check fails after admission,
the job records the error. The job runs in a copy of the RPC's context, so the studio profile's history and assets follow it. A record is `{id, kind,
game, title, state, step, result?, error?, choices?, expect?}`, `state` `running`, `needsChoice`, `succeeded` or
`failed` (`error`: an `InstallError`'s or `SwapError`'s own answer, `IO_ERROR` for a disk failure, `INTERNAL`
otherwise). Jobs live in memory: after a restart `game_jobs` knows none, and the newest 100 ended jobs are kept. The
`games` RPC gives each game its `job` (its running job, else its newest) and lists a registered game whose folder is
away while its job runs under `unavailable`, not as removed. Its other reads of the new data (the cache, the slot, the
jobs) make no network call and change nothing.

Tests: in `tests/backend/install/`, `test_installs.py`, `test_install_modes.py`, `test_install_update.py`,
`test_install_previous.py`, `test_install_swap.py`, `test_install_keep_both.py`, `test_install_swap_stops.py` (a child
process killed after each step), `test_install_updates.py`, `test_discover.py`, `test_discover_access.py`,
`test_install_git.py`, `test_install_source.py` and
`test_install_rpcs.py`; in `tests/backend/library/`, `test_jobs.py`, `test_cartridge.py`, `test_game_workers.py`, `test_play.py` (real git
repositories through `file://`), `tests/backend/broker/test_game_holds.py`, `tests/backend/broker/test_installed_chat.py`,
`tests/backend/history/test_moved_game.py`, `tests/acceptance/installed.py`.
