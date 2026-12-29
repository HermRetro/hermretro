# Plugin API

## Runtime

The compiler includes game_runtime.h and generates declarations and banked calls. Add private headers and banked C units next to src/plugin.c. Include a sibling header by its short filename. Keep hook definitions in plugin.c. Game rules in the converter see all game fields. A project-specific plugin can explicitly include "game_fields.h" if it needs those names. HR(field) expands to the global hrp_ID_field. Each dot becomes two underscores. Use `static` for internal helpers. State starts at zero. Types are bool, u8, i8, u16 and i16. Settings support integer, boolean and enum with a values array. Enum values compile to zero-based indices.

To make a native function available to game rules and other plugins, add
`"exports":"api.h"` to the manifest. Declare `uint8_t HR(power)(void) BANKED;`
in src/api.h and implement it in a C file. A package called local.pulse exposes
`hrp_local__pulse_power()` automatically. Call HR(power) inside that package.
Keep the header to declarations. List the provider in a consuming plugin's requires.

Hooks in execution order are init, enter, input, update, before_movement, after_collision, events, animate, camera, audio and render. Scene changes also call leave, and persistence uses save and load. The restart hook runs after game fields reset and before entering the first room. Call hr_restart_fields() to reset fields and run these hooks without a player. Define `void HR(update)(void) BANKED` with the selected hook name. Dependencies run first. Use `requires` with IDs like `drift@^1.0.0` or exact versions. Order peers with integer `order` from -128 to 127. Ties use the ID. List incompatible IDs in `conflicts` and exclusive resource names in `exclusive`. Use `cost` for additional wram, sram, rom, sprites, scanline, palettes, sprite_palettes, tiles, sprite_tiles, transfers and audio_channels. The linker and emulator check actual placement and play separately.

Read `src/core.h` for hardware helpers, [coordinates](bare.md) for signed positions and
[streaming](streaming.md#stream-native-artwork) for tile encoding. Use held, pressed, released with J_A, J_B, J_LEFT and other GBDK bits. ticks counts displayed frames. Give plugin assets, example data, licenses and tests paths within the package. Host scripts belong to the explicit game converter only.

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

To rename a saved counter from count to gusts and preserve existing cartridges, keep its
original tag in the new state entry. Example for an old save_version of 1

```json
{"gusts":{"type":"u16","save_as":{"version":1,"name":"count"}}}
```

Keep that tag for later updates. It works in both directions for matching types and lengths.
One saved field per tag. Use the same or an earlier version. No type conversion is performed.

## Typed events

For working handlers with replay tests, start with the [meter](plugins.md#start-with-a-tested-meter).
For your own signatures use `chromatic_component_add {"names":["new:local.shop"],"events":{"charge":["balance:field","price:u8"]}}`.
Preview with `chromatic_component_validate` and the same arguments. Replace each
`#error` in the returned `edit` file with the handler body before building or saving.
The example call uses parameter names for resources. Substitute names from your game.

For an existing plugin add `"events":{"charge":["balance:field","price:u8"]}`
to plugin.json and put the matching function in src/plugin.c

```c
void HR(charge)(int16_t *balance, uint8_t price) BANKED {
    if (*balance >= price) *balance -= price;
}
```

Call `g.call("local.shop:charge",price=2,balance="gold")` as a button or menu
action. This includes the installed package and its dependencies. Use g.use first
for specific settings. A field is an int16_t pointer. Use uint8_t for bool and
resource IDs, int8_t, uint8_t, int16_t or uint16_t for matching numbers.
Use an empty list and (void) for no arguments. Keep event names distinct from
hooks, settings, tables and state. See [event calls](events.md).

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
