# Native game plugins

Inspect a built-in with `chromatic_component_inspect {"name":"motion"}`. Built-ins cost ROM only when used. For one game use [private C](native.md). For a shared mechanic give the plugin its own state, hooks and ROM check.

Omit `targets` for portable plugins. A list restricts the package to the named builds, e.g.
`"targets":["compatible","dmg"]` for dual-mode and monochrome. Use `["gbc"]` for color-only hardware.

## Start with a tested meter

`chromatic_component_add {"names":["new:meter:local.energy"]}` creates a manifest, typed C
actions and two replay routes in `assets/plugins/local.energy/`. Preview with
`chromatic_component_validate` and the same arguments. The tool leaves make.py alone.

In a fresh game use the returned `example` as `assets/art/make.py` and run
`chromatic_rom_build {"convert":true}`. A gains three units up to five. B spends two
only if available. The routes check the cap and both payment outcomes.
Read `hrp_local__energy_paid` after spending to see whether it succeeded.
For an existing game, inspect `local.energy` for the bindings and `replay` call.
To change the cap, use `g.use("local.energy", capacity=10)` before the bindings.
Adjust the meter display and routes to match.

## Add a capability

For reusable button, menu or script actions [generate typed handlers](plugin-api.md#typed-events).
Use an update hook for behavior that runs every frame.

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

Run `chromatic_rom_build {"convert":true}`. A locked package change needs review. To accept reviewed source once, use `chromatic_project_script {"script":"assets/art/make.py","args":["accept","local.pulse"]}` then `chromatic_rom_build {}`. To change settings just edit the call. The lock keeps exact versions, configuration, dependencies and hashes.

## Reuse

`chromatic_component_save {"name":"local.pulse"}` saves this version locally. Save custom dependencies too. In another game preview with `chromatic_component_validate {"names":["local.pulse@1.0.0"]}`, then install with `chromatic_component_add` and the same names. Use another explicit version to upgrade or roll back. Edits must be saved under a new version before replacement. Remove the use from make.py and convert before `chromatic_component_remove {"name":"local.pulse"}`. Existing builds stay available until a replacement succeeds.

Use `chromatic_component_validate {}` to check every active package and setting against the last
conversion. Check saveChanges for fields the next save will keep, rename, replace or drop.
Review the files and settings in make.py. Use afterReview as the project script args
to accept reviewed updates once. An inactive alternative can report
activationIssue. Resolve it before use. An upgrade to a running dependency must fit alongside
the other active plugins. If conversion fails, reinstall the previous pinned version. Keep
`assets/plugins.lock.json` with the game. Restore an edited lock from history before converting.

[Hooks, exports and costs](plugin-api.md#runtime) · [Banked tables](plugin-api.md#banked-tables) · [Counters and buffers](plugin-api.md#counters-and-buffers) · [Search metadata](plugin-api.md#make-a-plugin-easy-to-discover)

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
for custom behavior and play-routes.json for extra checks. HermRetro Engine plugins need a HermRetro Engine composition.
