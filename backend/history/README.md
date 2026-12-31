# backend/history

Build history: after each successful build of a library game, a snapshot of its files (`snapshots.py`, pure functions over paths), listed and restored from the Build page.

Only successful builds are kept here; whether each build passed is recorded by the library (`games.json` `lastBuild.ok`, `backend/library/README.md`).

## What it adds

- RPCs (`rpcs.py`): `builds`, `build_preview`, `build_review`, `build_restore`.
- Tools: none.
- Hooks (`hooks.py`): `post_tool_call` — after a successful `chromatic_rom_build` of a library game, keeps a snapshot (chained after assets' `post_tool_call`). A C build's result names no `projectRoot`: its game is found from the chat's project or the ROM path. A folder below the game with a project file of its own (`game.descriptors.is_project_name`: a `.gbsproj` or a `gbdk.json`, any case, a file or a link) is another game's, never kept or restored.
- Events emitted: none. Listens to: `library.game_moved` (`listeners.py`, `moved.py`: an installed game's edited copy that became a game of its own takes its snapshots to its new library id, each labelled with the remix's library id and game id, registering an undo callback when the folder moves, before publishing labels; another game's snapshots at the old id keep theirs), `library.game_deleted` (a deleted game, or its deleted source, leaves no snapshots). A snapshot names its game's identity: another game that takes the folder later never lists or restores it, and a game without its source restores nothing (`NO_SOURCE`).
- A restore holds the game folder's lock (`game.game_card.folder_lock`), so it never runs while an installed game's update replaces the game's files.

- Snapshots live in `<plugin data dir>/snapshots/<game>/<ms>/`, under the profile's Hermes plugin data folder
  (`host.data_dir()`). Numeric snapshot folders use Unix milliseconds and are pruned to the newest 30, with
  the selected snapshot and backup protected during restore. In tests, `isolated_home(self)` from
  `tests/support.py` moves this folder.
- A new snapshot can clone unchanged files of at least 4 KiB from the newest verified snapshot. Filesystems with
  copy-on-write cloning share data blocks between separate files. Smaller files and files that cannot be cloned
  are copied from the live project. Builds rehash staged files whose stamps changed after copying.
  Restore reads back the entire backup. Both paths recheck live file stamps before publishing. Each snapshot remains usable on its own after pruning.

A successful ROM build's tool result carries a unique `buildRef`. For a `sourcePath` build the broker
sets `gameBuild` to true for the first build that creates the game and false for a separate experiment.
The result keeps that distinction on failure so a retried experiment cannot hide a failed project build.
The history hook skips experiments and adds each game build's reference to the kept
snapshot's `buildRefs`, including when unchanged files reuse an existing snapshot. It also records the
Hermes tool call ID for the game's bound conversation. When a compact resume omits the body, the
Build page matches the call ID and exact result timestamp against a stored result that carries the
same reference. Without a confirmed match the outcome is unknown and Restore is disabled for that
numbered build. The menu lists unmatched snapshots and before-restore backups by date and time,
including after a chat is removed or replaced. Listing checks the metadata's game, identity and reason.
Selecting a dated copy restores by ID through the same validation and backup steps. For a build snapshot
with a reference the page also sends that reference for verification.

The closed Builds menu asks `builds` for one `checkRef`. It receives whether a single restore
point matches and the reference and digest of the unique live output, if known. This reads snapshot
metadata and the preview index without loading a ROM or querying chat history. Compact resumes use
`evidenceOnly` to skip the preview index. Only unresolved compact calls need a conversation lookup.

`previews.py` keeps the verified ROM for up to 200 build references per game in a separate
32 MiB cache. The game's `previews.json` links each reference to the snapshot and ROM digest.
Different binaries can share a source snapshot. Identical binaries share space. The menu reads only
the index and opens a verified copy in the guest player on request. Source recovery works independently.
`review.py` returns file counts and fingerprints for both sides of a proposed restore. If either
has changed at confirmation, the user can review again before any files are replaced.

The hook logs a warning if a size limit or write failure prevents a snapshot. A completed ROM build
with a known reference and no matching restore point gets a warning in Builds. The build stays successful.

## What `build_restore` answers

- `NO_GAME`, `MISSING`, `INVALID_SNAPSHOT`, `TOO_LARGE` and `BACKUP_FAILED` are preflight failures. The project
  is untouched. A restore rejects a redirected library path, checks the selected build reference or
  historical occurrence, and validates the saved file count, bytes and fingerprint. It verifies the
  names and contents on disk before publishing the current project's backup and holds the per-game lock
  through restore and pruning. Before replacement or deletion it checks the live bytes against the backup,
  scans opened ancestor folders again for nested-game markers, and rechecks the live file identity. It records stamp changes
  caused by removing hard links and verifies the remaining links against the updated stamp and the
  original bytes. Before reporting success it compares the project's paths and contents with the saved
  files, then rechecks each measured file's identity, size and timestamps to catch edits during that
  scan. A new file that appeared during restore is left in place and reported as a conflict.
- A complete restore returns `{ok: true, restored, backup, changed, removed}`. `PARTIAL` returns
  `ok: false` with those snapshot IDs and counts plus the backup time (`backupAt` in milliseconds)
  and the first 20 file problems. The backed-up files remain available, and a conflict leaves the
  live file in place. A reused snapshot records the backup's
  date and restore target alongside its build references. Unexpected errors return `ERROR` and are logged.
- The Build page shows the backup time and first file problem for an incomplete restore. It asks the agent to rebuild
  after a complete restore and reports a rebuild submission failure separately. Reopening Builds shows
  Undo restore on the newest backup. Retry rebuild resends only a rejected rebuild request.

## Front door

`backend.history` exports nothing.

Snapshot changes share the profile's `history.lock` with asset writers. History reset needs it exclusively
before it can remove either store. The lock stays in the profile data folder throughout reset.

## Tests

`tests/backend/history/` covers snapshots and builds, restore preflight and partial failures, and snapshot
limits; `test_c_snapshots.py` a game written in C.

## Adding here

Follow [Adding things](../../.agents/skills/hermretro-dev-architecture/references/architecture.md#adding-things) for changes to
RPCs, tools, hooks, events or listeners. Update the relevant [contract reference](../../.agents/skills/hermretro-dev-architecture/references/contract.md)
and this README with the tests.

Document each event payload key and its type, including `Path` values for project folders.
History readers and writers use the profile's history lock so reset cannot remove active data.
