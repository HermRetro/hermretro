# Editable C components

Pick only what helps. If you know the names, go straight to add. Change the copied source freely or write
your own. Each game builds from its own files. Library changes leave those copies alone.

## `chromatic_component_search`

- **Example:** `chromatic_component_search {"query":"collision"}`

Ask for several mechanics together, e.g. `gravity, knockback and cooldowns`. Exact names come first,
then helpers covering more of the request. Search shows up to six short matches. Omit query to browse
16 at a time. Pass the returned `next` as `offset` with the same query for more.
Read a built-in directly with `skill_view("hermretro:c-game-development", file_path="templates/pieces/motion.h")`.
The loop example lives in `templates/pieces/main.c`.

## `chromatic_component_inspect`

- **Example:** `chromatic_component_inspect {"name":"hud"}`

Check files, use, dependencies and hardware costs before committing resources.

## `chromatic_component_add`

- **Example:** `chromatic_component_add {"names":["input","body","sprites"]}`

Adds dependencies too. Repeat to restore missing copies. Existing edits stay intact.
For example, combine `pool`, `projectile` and `overlap` for shots or use any one alone.
Include the headers you need. The optional loop supplies game_loop() and leaves main.c alone.

## `chromatic_component_list`

- **Example:** `chromatic_component_list {}`

Shows clean copies and individual edited or missing files.

## `chromatic_component_validate`

- **Example:** `chromatic_component_validate {}`

Check dependencies and settings. Pass names to preview an addition without writing. Build and play the game to verify integration.

## `chromatic_component_remove`

- **Example:** `chromatic_component_remove {"name":"hud"}`

Remove references first. Keeps dependencies, edited files and the library original.

## `chromatic_component_save`

- **Example:** `chromatic_component_save {"name":"jump","description":"Buffered jump","files":["src/jump.c","src/jump.h"],"dependencies":["input"]}`

Save only reusable code you authored or adapted. Choose up to 16 C files or headers directly under src/,
excluding main.c. Dependencies are optional. Use a fresh name for each revision. Snapshots stay in this
local profile and are unavailable in benchmarks. Only copies added to a game travel with its source.

## Choose the smallest useful set

`chromatic_component_search {"plan":true}` ranks helpers against the saved brief or first-build list.
`chromatic_component_inspect {"names":["body","camera","scroll"]}` returns just calls, costs and dependencies.
Preview with `chromatic_component_validate {"names":["body","camera","scroll"]}` and pass the same names to add.
For scrolling, move the body against your solid tiles, follow its position with the camera, then scroll.
For shots, allocate a pool slot, advance a projectile each frame and check overlap with targets.
For custom art, see [tile packing, rooms and sheets](pixel-art.md). Mix any subset with your own code.

## Find a resource

`chromatic_component_list {"inventory":{"query":"gate","references":true}}` matches paths or literal source text.
Returns project paths, sizes, optional owner, first matching line and quoted C includes. Narrow by folder
(src, art, scratch or assets). Use next as offset with the returned revision and same filters.
Unsearched counts skipped large files. These are source hints. Dynamic references may be missing.

## Connections and output batches

With `chromatic_component_add {"names":["kit:world","kit:tilemaps","kit:asset_batch"]}` check directed doors in a project script.
Give each position as (room name, tile x, tile y) and add reverse links explicitly. Given two Room objects:

```python
from art.gbworld import check
from art.gbbatch import publish
links = [(("dock", 4, 3), ("tower", 2, 1))]
print(check({"dock": dock, "tower": tower}, links, ("dock", 0, 0), goals=[("tower", 4, 2)]))
files = {"src/dock.c": dock.export("dock"), "src/tower.c": tower.export("tower")}
print(publish(files, dry_run=True)["changed"])
```

Reachability assumes four-way walking, zero collision bytes passable (override with passable), and always-open links.
None in goal_steps means unreachable. Check locks, movement and return trips on the actual ROM.
Use publish(files) to write new text or bytes in a project script. Keep its hashes in your own scratch JSON for
publish(files, previous=hashes) on future runs. Any changed output with a missing or stale hash stops the batch.
Let script errors propagate so the studio discards staged changes.

## Music

Use `kit:composer` for original tracks or effects, `sound` alone for playback. From a project script:

```python
from art.gbmusic import song, effect
music = song("drift", {0: "D4 F4 A4 -", 2: "D3:16 A3:16", 3: "L - H -"}, beat=8)
music += effect("ring", 1, "D5 A5 D6:9")
```

Write music into a fresh src/music.c. Declare `extern const uint8_t *const drift[4];` and
`extern const uint8_t ring[];` in a header including sound.h. Call sound_init(), music_play(drift),
sound_update() each frame and sfx_play(1,ring) on an event. Notes C3–B7 include sharps (F#4).
Use - for rest, L/M/H on noise, :frames for duration, instruments={0:0x82} to change envelope.
Keep sound data accessible from the player's ROM bank. Check audio on the final build.

## Resumable helpers

`chromatic_component_add {"names":["kit:search_batches"]}` copies an optional Python helper.
Run a short step at a time inside a script. Rerun that script until done. Choose your own search and state.

```python
from art.gbbatch_search import batch

def step(state):
    n = state["next"]
    return {"next": n + 1, "best": max(n, state["best"])}, n == 999

print(batch("scratch/run.json", "example-v1", {"next": 0, "best": 0}, step, limit=100))
```

Each call allows about 12 seconds of work by default, checked between steps.
Keep each step short and state small, with lists and string keys. Change checkpoint path and key for new inputs.
Only successful scripts keep changes. Budget the entire script for 20 CPU seconds and 30 wall seconds.
Use one process. Only editable files under src, assets, art, scratch, docs and plugins are staged.
