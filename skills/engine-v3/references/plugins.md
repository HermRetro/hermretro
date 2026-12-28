# Native game plugins

Prefer an existing system when it fits. `chromatic_component_search {"query":"cursor"}` finds matching V3 packages. Use `chromatic_component_inspect {"name":"drift"}` for settings and examples. Built-ins already travel with the game. Only active packages enter the ROM.

## Private game code

Use `g.native("step_board();")` for a statement called each update.
Define small functions and tables before the game loop with `g.helper(code)`.
For a larger file, put it under assets/art and use a path relative to that folder.

```python
from hermretro import Game
g = Game(stones=0)
g.helper("#define STEP 5")
g.helper(file="logic/board.c")
g.controls(a="place()")
g.check("place","a:6 -:4",stones=5)
g.build()
```

In assets/art/logic/board.c

```c
static void place(void) { stones += STEP; }
```

Keep simulation in update. For custom drawing after the room and camera, use
`g.native("draw_board();",phase="render")`. Render also runs during a pause.
A render hook in a plugin that draws over the world should list `"world"` in requires.

Helpers share the bank of the game rules and see earlier declarations in order.
Conversion tracks the file. Compiler errors point to its original lines.
Use a plugin with separate banked functions to share code across games or split a large bank.

## Add a capability

`chromatic_component_add {"names":["new:local.pulse"]}` scaffolds two editable files. You can also create both files directly. No host callbacks run. Put game-independent behavior in the plugin and keep game-specific rules in make.py.

In `assets/plugins/local.pulse/plugin.json`

```json
{
  "id": "local.pulse", "version": "1.0.0", "api": 1,
  "description": "Count button presses",
  "hooks": ["update"],
  "settings": {"step": {"type": "integer", "default": 1, "minimum": 1, "maximum": 10}},
  "state": {"count": "u8"}
}
```

In `assets/plugins/local.pulse/src/plugin.c`

```c
void HR(update)(void) BANKED {
    if (pressed & J_A) HR(count) += HR(step);
}
```

To ship a reusable test, put these steps in `assets/plugins/local.pulse/play-routes.json`.
Use the plugin's own state names. Each pair gives held buttons and 1–8 expected integers.

```json
{"tap":[["a:4",{"count":3}],["-:6 a:4",{"count":6}]]}
```

In `assets/art/make.py`

```python
from hermretro import Game
g = Game()
g.use("local.pulse", step=3)
g.plugin_checks("local.pulse")
g.build()
```

Import checks explicitly to test this configuration on the new game's ROM. Use
`g.plugin_checks("local.pulse", "tap", prefix="demo_")` to select just `tap` and name it
`demo_tap`. Use an index for buffers, e.g. `"trail[2]"`. Imported routes share the game's
check and frame limits. For a check specific to the game, use
`g.check("button", "a:4 -:4", hrp_local__pulse_count=3)`.

Run `chromatic_project_script {"script":"assets/art/make.py"}` then `chromatic_rom_build {}`. A change to a locked package needs review. To accept the reviewed source once, pass `"args":["accept","local.pulse"]` on that conversion. To change settings just edit the call. The lock keeps exact versions, configuration, dependencies and hashes.

## Runtime

The compiler includes game_runtime.h and generates declarations and banked calls. Add private headers and banked C units next to src/plugin.c. Include a sibling header by its short filename. Keep hook definitions in plugin.c. Game rules in the converter see all game fields. A project-specific plugin can explicitly include "game_fields.h" if it needs those names. HR(field) expands to the global hrp_ID_field. Each dot becomes two underscores. Use `static` for internal helpers. State starts at zero. Types are bool, u8, i8, u16 and i16. Settings support integer, boolean and enum with a values array. Enum values compile to zero-based indices.

To make a native function available to game rules and other plugins, add
`"exports":"api.h"` to the manifest. Declare `uint8_t HR(power)(void) BANKED;`
in src/api.h and implement it in a C file. A package called local.pulse exposes
`hrp_local__pulse_power()` automatically. Call HR(power) inside that package.
Keep the header to declarations. List the provider in a consuming plugin's requires.

Hooks in execution order are init, enter, input, update, before_movement, after_collision, events, animate, camera, audio and render. Scene changes also call leave, and persistence uses save and load. The restart hook runs after game fields reset and before entering the first room. Call hr_restart_fields() to reset fields and run these hooks without a player. Every hook has the signature above. Dependencies run first. Use `requires` with IDs like `drift@^1.0.0` or exact versions. Order peers with integer `order` from -128 to 127. Ties use the ID. List incompatible IDs in `conflicts` and exclusive resource names in `exclusive`. Use `cost` for additional wram, sram, rom, sprites, scanline, palettes, sprite_palettes, tiles, sprite_tiles, transfers and audio_channels. The linker and emulator check actual placement and play separately.

Read `src/core.h` for hardware helpers. Use held, pressed, released with J_A, J_B, J_LEFT and other GBDK bits. ticks counts displayed frames. Give plugin assets, example data, licenses and tests paths within the package. Host scripts belong to the explicit game converter only.

## Banked tables

Use `g.data` for read-only bytes, such as generated frames or a movement path.
The converter splits large tables across ROM banks and shares identical 8 KiB pages.

```python
from hermretro import Game
g = Game(height=0)
g.data("rise", [2,5,7,8])
g.controls(a="height = hr_read(&DATA_rise, 2)")
g.check("third", "a:5", height=7)
g.build()
```

Pass a list of byte values, bytes or a bytearray. Use `DATA_rise.size` for its length.
For a plugin declare `"data":{"rise":[2,5,7,8],"tiles":"assets/tiles.bin"}`
in plugin.json. Include the binary inside that package. Read it with
`hr_read(&HR(tiles), offset)`. Inspection reports byte counts under data.

Offsets start at zero. For offsets above 65535, use a 32-bit expression such as
`8192UL * frame`. An invalid read returns zero. `hr_copy(&DATA_rise, offset, buf, count)`
copies to a RAM buffer you allocate and returns 1. An invalid source range returns 0
without changing the buffer. Both calls restore the previous ROM bank.
Check `g.inspect()["profile"]["data"]` for page counts and shared bytes.
Leave these bytes out of a plugin's cost.rom.

## Counters and buffers

A short state entry like `"count":"u8"` starts at zero and participates in saves and rewind.
Use an object to give a scalar an initial value, allocate a fixed array, or change those policies.
For a delay controlled by an integer setting named delay, declare these fields in plugin.json.

```json
"state": {
  "lives": {"type":"u8", "initial":3, "restart":true},
  "samples": {"type":"u8", "count":"delay", "save":false, "restart":true},
  "attempts": {"type":"u16", "rewind":false}
}
```

Read the buffer as `HR(samples)[i]` for `i < HR(delay)`. Count can also be a positive integer.
The converter allocates the array and charges its actual bytes. Leave them out of cost.wram.
Arrays start at zero. Use an init hook for more complex values. A scalar initial value must fit
its type. Use 0 or 1 for bool.

Set restart to true to restore initial values before restart hooks. By default HR(restart)
can still read the previous values. Save and rewind each default to true. A changed type or
array length starts that field fresh on load. Increase save_version to reset a group of related
fields together, for example an array and its index. Keep it unchanged for a compatible update.

## Reuse

`chromatic_component_save {"name":"local.pulse"}` saves this version locally. Save custom dependencies too. In another game preview with `chromatic_component_validate {"names":["local.pulse@1.0.0"]}`, then install with `chromatic_component_add` and the same names. Use another explicit version to upgrade or roll back. Edits must be saved under a new version before replacement. Remove the use from make.py and convert before `chromatic_component_remove {"name":"local.pulse"}`. Existing builds stay available until a replacement succeeds.

Use `chromatic_component_validate {}` to check every active package and setting against the last
conversion. A preview with names checks the proposed packages and their dependencies. Keep
`assets/plugins.lock.json` with the game. Restore an edited lock from history before converting.

## Change the frame loop

`ticks` counts presented frames. `updates` counts completed gameplay updates. Set `slow=3` for one
update per three frames, `stopped=6` for hit stop, or `paused=1` to suspend gameplay. Input edges
are merged across skipped updates. Modal locks and pause consume pending edges. Rendering continues.

* `g.pause("start",step="select")` consumes Start and lets Select advance one tick while paused.
  It holds music by default. Omit step for a normal pause toggle. Give menus a different button.
* `g.freeze("encounters",when="frozen")` suppresses that plugin's simulation hooks only.
  Supply `phases=["update"]` to choose specific frame hooks.
* `g.replace("before_movement","my_walk();",system="motion")` swaps just that hook in place.
  Omit system to replace a whole frame phase's plugin calls. Native rules and lifecycle hooks still run.

## Make a plugin easy to discover

Describe the mechanic and include an example usable after `g=Game()`. Search already matches
plugin IDs, descriptions, provided capabilities, setting names and enum choices. Add
`keywords` for other names a game designer might use.
Use a `checks` list of short Python calls such as `g.check("tap","a:5",hrp_local__pulse_count=1)`
for the matching default settings. These are examples for the author. Include the desired checks
in make.py before building. Inspecting a plugin reads data and the public function declarations.
It never executes an example.

Use `hr_consume(J_A)` from an input hook to claim A through release, including held and
buffered edges. Menus do this automatically for their buttons.

## Own generated C

Prefer g.native or a plugin for custom behavior. To take over a generated file, find names with
`g.inspect()["outputs"]`. Use `g.build(own=["art.c"])` and convert **before** editing src/baked/art.c.
Use `own=True` for all generated units. Project inspection lists editableUnits. Keep the declaration
when changing artwork or checks. Native edits build and replay directly. The converter preserves them
while its generated version agrees with the last baseline. A conflict blocks conversion. Reconcile
the changes first. Remove own to return untouched units to the generator.

## Returning to a converted V2 game

When project inspection reports converterVersion 2, keep its original assets/art/make.py
and C API. Component search and installation use the older helper catalog. Use native C
for custom behavior and play-routes.json for extra checks. V3 plugins need a V3 composition.
