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
