# Native game project authoring

## Project and resource layout

Modern native game projects store a small JSON project manifest next to granular resource files. An upstream template has this shape:

```text
MyGame/
├── MyGame.gbsproj
├── project/
│   ├── settings.gbsres
│   └── scenes/
│       └── outside/
│           ├── scene.gbsres
│           ├── actors/merchant.gbsres
│           └── triggers/door.gbsres
├── assets/
│   ├── backgrounds/
│   ├── sprites/
│   ├── music/
│   ├── sounds/
│   ├── fonts/
│   ├── avatars/
│   └── tilesets/
└── plugins/
```

Do not assume older releases have the same format. A `.gbsproj` can contain `_resourceType: "project"`, `name`, `author`, `_version`, and `_release`; granular settings, scenes, actors, and triggers carry their own `_resourceType`. Assets can also have adjacent `.gbsres` metadata files. Inspect the actual project before choosing a write strategy.

Example scene fields observed in an upstream template:

```json
{
  "_resourceType": "scene",
  "id": "94c18861-b352-4f49-a64d-52f2e3415077",
  "type": "TOPDOWN",
  "name": "Outside",
  "width": 32,
  "height": 32,
  "backgroundId": "1b7fa267-d716-40f0-b0d0-f4f966610e07",
  "script": [],
  "collisions": "..."
}
```

The scene's `x` and `y` are editor-canvas positions; its `width` and `height` describe gameplay tiles. An actor's `x` and `y` are in-scene positions, usually with `coordinateType: "tiles"`. Do not confuse canvas layout coordinates with gameplay coordinates.

Actor script arrays include `script`, `startScript`, `updateScript`, and hit-script variants. An interaction such as dialogue belongs in `script`; unconditional initialization belongs in `startScript`. Scene scripts, triggers, prefabs, and custom events can also own events.

## Semantic tool calls

Hermes exposes the local tools as `chromatic_<domain>_<operation>`. For an existing
project, confirm which game this conversation owns and select its absolute
`.gbsproj` path if needed, then inspect it.

```text
chromatic_toolchain_doctor {}
chromatic_session_status {}
chromatic_project_select {"projectPath":"/absolute/path/to/games/MyGame/MyGame.gbsproj"}
chromatic_project_discover {}
chromatic_project_inspect {}
chromatic_project_inventory {"resourceTypes":["scene","actor","trigger","asset","variable"],"detail":"standard"}
```

For a new native project, choose **one** of the following calls. The studio supplies
the destination under the games folder. Creation never overwrites an existing
destination, even an empty one.

```text
chromatic_project_create_blank {"name":"My Game","gameType":"TOPDOWN","colorMode":"color","select":true}
chromatic_project_create {"name":"My Game","template":"starter","select":true}
```

The minimal Start scene has a directional player and collision layout, with no quests,
actors, triggers or scripts. The included `starter` creates an editable sample.
Work on the created copy. This conversation authorizes only its own project.
Creation leaves selection unchanged unless `select:true` is explicit. Otherwise
select the returned project descriptor before authoring or building.

Discovery never authorizes or selects a project. Neither creation nor selection
expands an existing authorization boundary. For `PROJECT_SELECTION_REQUIRED`,
check `chromatic_session_status` and select this game's known intended descriptor.
Do not create a substitute project to recover a failed call.

Use native engine-field tools for reusable project configuration rather than
rewriting settings-resource JSON by hand:

```text
chromatic_engine_field_inspect {"limit":50}
chromatic_engine_field_update {"updates":[{"id":"<existing-engine-field-id>","value":1}],"expectedRevision":"<returned-resource-revision>"}
```

Resolve the actual field identifier from the selected project, retain numeric
checkbox values, and omit `expectedRevision` only when an optimistic
precondition is unnecessary.

## Inspect efficiently and manage revisions

`chromatic_project_inspect` is compact and revision-aware. Normalized inventory returns
separate arrays for scenes, actors, triggers, assets, palettes, and variables;
scene `actorIds`/`triggerIds` refer to those collections. Filter/paginate when
possible and refresh after `STALE_CURSOR`. The old nested shape is available only
with `chromatic_project_inventory {"layout":"legacy","detail":"full"}`.

The selected project's session-owned in-memory world index performs one complete
cold census for exact totals, then serves focused warm reads and incrementally
updates committed mutation paths. Reuse IDs returned by scene/actor mutations;
do not rebuild a complete inventory after each actor. It creates no index/cache
files in the authored project. Optional telemetry is available through
`chromatic_session_status {"includeIndexStats":true}`. The versioned project revision is
`sha256-merkle-v2`; project revision tokens/cursors from before the upgrade become
stale once, while individual resource revisions remain exact-byte SHA-256.

The public revision covers the selected descriptor, `project/**`, and
`assets/**`. Plugin-owned native resources and event-handler identities also
affect semantic freshness separately. Server-authored changes are immediately
visible; external editor changes are eventually watcher-observed. Use expensive
`chromatic_project_refresh {"mode":"strong"}` only when authoritative whole-project
verification is required, including globally sensitive destructive checks;
an ordinary warm read cannot prove that a concurrent external edit has already
been delivered.

Authoring calls from cooperating plugin processes share locks outside the
project. If an interrupted write later reports `RESOURCE_WRITE_LOCKED`, do not
infer whether it completed or repeat it. Reread the exact native resource when
available. A distributed resource lock applies to that owner. Legacy resources
share the `.gbsproj`, so its lock can block multiple edits. If it persists after
the writing sessions are closed, preserve the project and error details for
operator recovery. An external GB Studio editor does not participate in these locks.

`chromatic_project_inspect` and `chromatic_project_inventory {"includeSettings":true}`
report the current `compilerPreset`. `chromatic_settings_update` accepts `expectedRevision`
from `chromatic_project_inspect` and checks it against a fresh project snapshot
before writing. The editor's compiler search budgets are `1000`, `3000` (default),
`50000` and `100000`. Larger budgets spend more time compiling. Measure the
resulting ROM before drawing conclusions about runtime performance.

`chromatic_world_dependencies` separates executable effective gameplay dependencies from
conservative structural authored references; commented-out events do not become
active runtime dependencies. Use this genre-neutral relationship graph to
inspect references before changing an actor, scene, script, or authored global
variable.

```text
chromatic_world_dependencies {"node":{"type":"variable","id":"0"},"direction":"incoming","depth":2,"limit":25}
```

Relationship analysis is static authored-resource evidence, not proof that an
actual cartridge was built or played. Semantic query cursors
expire when project revision, selection generation, semantic generation, or the
query itself changes.

Follow the top-level `nextCursor` with `cursor` to page relationships. Coverage
diagnostics have a separate `coverage.pagination.nextCursor`, passed as
`coverageCursor` with the same query. A coverage-cursor request prioritizes
diagnostics and may return no relationships when both streams cannot fit
together. Advance each cursor independently. An empty page may still have
more results in the other stream.

## `chromatic_event_examples`

In a live Guided GB Studio project, look up one to five commands locally. Add `fields:true` for argument
types. Use the example in a revision-checked edit. A GBVM script may reference a UTF-8 file in this
project as `@art/puzzle.gbvm` or `@scratch/puzzle.gbvm` (64 KiB total per edit). The edit embeds the file.

- **Example:** `chromatic_event_examples {"events":["SET_VALUE","GBVM_SCRIPT","switch scene"]}`

## Author native project resources

Create an RPG-style scene and then use its returned ID in the following calls.

```text
chromatic_scene_create {"name":"Moonlit Market","type":"TOPDOWN","width":20,"height":18}
chromatic_actor_create {"sceneId":"<returned-scene-id>","name":"Lantern Merchant","x":8,"y":7,"direction":"down","dialogue":"Fresh lantern oil, traveler?"}
chromatic_actor_update {"sceneId":"<scene-id>","actorId":"<actor-id>","x":9,"y":7}
chromatic_trigger_create {"sceneId":"<scene-id>","name":"North Gate","x":10,"y":0,"width":2,"height":1}
```

Actor and trigger updates preserve the existing resource ID, `_index`, symbol,
filename, unrelated script arrays, and unknown metadata. Scene tile bounds and
trigger rectangle footprints are validated; actor sprite references must refer
to actual registered assets. Deletion rejects detectable authored references.

`chromatic_scene_inspect` returns both the whole-project `revision` for `chromatic_scene_apply` or
`chromatic_scene_delete` and the exact `sceneRevision` for `chromatic_trigger_create` or a scene-owned
script edit. For an actor-, trigger-, or scene-owned script, use that same target's
`chromatic_script_inspect.revision` to guard `chromatic_script_edit`, `chromatic_script_transition`, or
`chromatic_dialogue_update`; a successful dialogue update returns the owner revision for a
subsequent edit. A project revision does not guard an individual script resource.

For related edits, `chromatic_scene_apply` accepts 1–100 ordered typed operations such as
`actor.create`, `trigger.update`, `event.edit`, `collision.edit`, or
`variable.upsert`; later operations can refer to resources created earlier in
the same batch. Use `dryRun` for validation and `expectedRevision` when guarding
against external edits. Its returned `transactionGuarantee` distinguishes
`legacy-single-file-atomic` from `distributed-best-effort-rollback`; distributed
resource edits are not instantaneously atomic across files. An external change
that prevents safe rollback becomes `TRANSACTION_RECOVERY_CONFLICT` instead of
silently replacing authored content.

Update an existing interaction while preserving the actor:

```text
chromatic_dialogue_update {"sceneId":"<scene-id>","actorId":"<actor-id>","text":"The north gate opens at sunrise."}
chromatic_dialogue_analyze {"sceneId":"<scene-id>","actorId":"<actor-id>","includeSuggestion":true}
chromatic_dialogue_update {"sceneId":"<scene-id>","actorId":"<actor-id>","text":"A deliberately longer instruction for the player.","validation":"reject"}
chromatic_dialogue_update {"sceneId":"<scene-id>","actorId":"<actor-id>","text":"A deliberately longer instruction for the player.","wrap":"word","paginate":true}
```

A trigger uses `triggerId` instead of `actorId`. Analysis uses the selected
project font and preserves existing page boundaries. `chromatic_actor_create` and
`chromatic_dialogue_update` accept optional `validation: "warn" | "reject"`,
`wrap: "none" | "word"`, and `paginate: boolean`. By default both preserve the
requested text and pages exactly; when a selected font exists, their successful
response adds at most eight `fitWarnings` plus:

```text
dialogueFit: { valid, confidence, font: { id, name, variableWidth },
               pageCount, lineCount, maximumMeasuredLinePx,
               diagnosticCount, diagnosticCounts }
```

`validation: "reject"` returns `DIALOGUE_OVERFLOW` before creating/updating any
actor or native dialogue resource. Word wrapping/pagination transforms text
only when explicitly requested, preserves original authored page boundaries,
and retains unrelated event arguments. Extension-defined event commands remain
opaque; script editing preserves them without assuming their argument layout.
When no font is selected, omitted options preserve legacy behavior; do not
pretend font-aware validation ran. `chromatic_dialogue_preview` remains a labeled static
authored projection, not a cartridge screenshot. Use actual IDs from inventory;
never invent a reference to a sprite, background, scene, actor, or variable.

Add a native nested event, typed transition, authored global variable, or bounded
hexadecimal byte-run collision edit:

```text
chromatic_variable_set {"name":"gate_open","symbol":"var_gate_open"}
chromatic_script_edit {"action":"insert","target":{"sceneId":"<scene-id>","actorId":"<actor-id>"},"event":{"command":"EVENT_TEXT","args":{"text":"The gate is open."}}}
chromatic_script_transition {"target":{"sceneId":"<scene-id>","triggerId":"<trigger-id>"},"destinationSceneId":"<destination-id>","x":10,"y":13,"direction":"up"}
chromatic_collision_edit {"sceneId":"<scene-id>","edits":[{"shape":"rectangle","x":2,"y":3,"width":4,"height":1,"value":15}]}
```

`chromatic_script_edit` also supports `update`, `delete`, and `move`, including
`branchPath` segments identified by stable event ID and branch name. Preserve
extension-defined custom event commands and unknown event arguments.
`chromatic_variable_set` authors editable global project metadata; it does not write
emulator memory or map a variable name to a hardware address.
Collision edits preserve untouched opaque byte values and support `replace`,
`or`, and `andNot`; native collisions are hexadecimal byte runs, never base64.

Register project-local PNG resources and author scene palettes. The direct
`chromatic_palette_paint` example below is for a background without a bound tilemap recipe:

```text
chromatic_asset_import {"assetPath":"assets/backgrounds/market.png","kind":"background","background":{"autoColor":false}}
chromatic_asset_import {"assetPath":"assets/sprites/merchant.png","kind":"sprite","sprite":{"profile":"directional"}}
chromatic_palette_create {"name":"Market Lanterns","colors":["#071821","#306850","#86c06c","#e0f8cf"]}
chromatic_palette_assign {"sceneId":"<scene-id>","target":"background","slot":0,"paletteId":"<palette-id>"}
chromatic_palette_paint {"backgroundId":"<background-id>","sceneId":"<scene-id>","edits":[{"x":2,"y":3,"width":4,"height":1,"slot":0}]}
chromatic_graphics_analyze_scene {"sceneId":"<scene-id>"}
```

Imports currently support distributed projects and never read outside the same
selected project or overwrite existing PNG/sidecar resources. Standard sprite profiles
must match real 16×16 static, 48×16 directional, 96×16 directional animated, or
compatible existing-template resources. For a complete sprite PNG and animation
metadata pair, use [native sprite import](../../pixel-art/references/native-sprite-import.md)
with `sprite.profile: "native_metadata"`. Background and sprite palette tables
are separate; configured scene slots are not necessarily consumed, and the
UI/font slot is protected by default.

For a bound background, use `chromatic_tilemap_inspect` and then `chromatic_tilemap_edit` with
`replace_cells`, exact preimages and the current revision. A palette-only edit
retains the inspected pixel hash; direct `chromatic_palette_paint` would leave the recipe
out of sync. See [native tilemaps](tilemaps.md#replace-explicitly-selected-pixels-and-palette-bytes).

When replacing background art, import the new PNG first, then preserve the old
palette assignments with a separate revision-checked operation:

```text
chromatic_asset_update {"assetId":"<new-background-id>","copyTileColorsFrom":"<old-background-id>","expectedRevision":"<current-project-revision>","dryRun":true}
```

Review the changed path, then apply with `dryRun:false`. Both backgrounds must
use manual color and have matching PNG and metadata dimensions. The destination
grid must be empty or already identical. This preserves existing UI-slot cells;
it does not authorize painting new ones. Keep later palette edits outside the
preserved UI cells. Scene assignment is a separate edit.

Patch, rather than replace, settings:

```text
chromatic_settings_update {"settings":{"colorMode":"mixed"}}
chromatic_settings_update {"settings":{"defaultFontId":"<existing-font-asset-id>"}}
```

The requested `defaultFontId` must resolve to an actual project font. An invalid
ID returns `FONT_NOT_FOUND` before writing project settings.

`mono` targets original Game Boy; `mixed` supports original hardware with GBC color enhancements; `color` is GBC-only. Inspect project settings and the compiled cartridge header before asserting compatibility.

## Native resource edits

Prefer the scene, script, settings, collision and asset tools. If they lack an option,
inspect the actual native file, for example
`chromatic_project_resource {"resourcePath":"project/settings.gbsres"}`.
Check the returned `editable` fields and the surrounding resource. Send only the changed
fields in `changes` with the same `resourcePath` and its exact `expectedRevision`.
On a stale read, inspect again and reconcile the other edits. Keep identifiers,
references, and unknown fields intact. Verify the result by reading it back and
building the selected project. If a field is unsupported, report that limitation.

To find shared resources after reopening a project, list the relevant folder.
The results include unused definitions. Pass `nextCursor` as `cursor` with
the same folder for another page. Read the chosen file by its returned path.

```text
chromatic_project_resource {"resourcePath":"project/scripts/"}
chromatic_project_resource {"resourcePath":"project/prefabs/actors/"}
chromatic_project_resource {"resourcePath":"project/prefabs/triggers/"}
```

For an existing reusable custom event under `project/scripts/`, inspect the
script and confirm its callers before changing behavior shared by several actors.
For example, if the shop script contains a text event with ID `price`, preview
just the price change.

```text
chromatic_project_resource {"resourcePath":"project/scripts/shop.gbsres"}
chromatic_project_resource {"resourcePath":"project/scripts/shop.gbsres","expectedRevision":"<file revision>","dryRun":true,"changes":{"script":{"action":"update","eventId":"price","patch":{"args":{"text":"Five coins."}}}}}
```

Inspect the proposed resource. Repeat without `dryRun` using the same file
revision if it is still current. For actor or trigger prefabs, inspect the
existing resource under `project/prefabs/actors/` or `project/prefabs/triggers/`.
Choose an existing array from `editable`, such as `script`, `startScript` or
`leaveScript`. Use its field name as the `changes` key. Each script accepts one
`insert`, `update`, `move` or `delete` operation without a separate `target`.
Use `branchPath` to reach nested branches. Update only the intended arguments
and preserve event IDs, child branches and unknown properties. On a scene,
actor or trigger instance, use `chromatic_script_edit` instead.

For a **new** reusable resource, first get the current **project** revision
from `chromatic_project_inspect`. Choose an unused path under `project/scripts/`,
`project/prefabs/actors/` or `project/prefabs/triggers/`. Preview with
`create` and `dryRun:true`, inspect the result, then repeat without `dryRun`.
Refresh the project revision before each new resource. Use the committed
`resource.id` in later calls.

```text
chromatic_project_resource {"resourcePath":"project/scripts/greeting.gbsres","create":{"name":"Greeting"},"expectedRevision":"<project revision>","dryRun":true,"changes":{"script":{"action":"insert","event":{"command":"EVENT_TEXT","args":{"text":"Welcome!"}}}}}
chromatic_project_resource {"resourcePath":"project/prefabs/actors/keeper.gbsres","create":{"name":"Keeper","spriteSheetId":"<registered sprite id>"},"expectedRevision":"<fresh project revision>","dryRun":true,"changes":{"script":{"action":"insert","event":{"command":"EVENT_CALL_CUSTOM_EVENT","args":{"customEventId":"<greeting script id>"}}}}}
```

For a trigger prefab, omit `spriteSheetId`. For a script that needs parameters,
declare `actorParameters` (names in order) and `variableParameters` (objects
with `name` and `passByReference`) in `create`. Bind each declared parameter
on every call, for example `"$actor[0]$":"player"` and `"$variable[V0]$":"0"`.

Create the actors or triggers in their scenes. For each instance, read its
returned `resourcePath` with `chromatic_project_resource`. Assign the matching
prefab with the instance's **file** revision and preview before committing.

```text
chromatic_project_resource {"resourcePath":"project/scenes/start/actors/keeper.gbsres","expectedRevision":"<instance file revision>","dryRun":true,"changes":{"prefabId":"<keeper prefab id>"}}
chromatic_world_dependencies {"node":{"type":"script","id":"<greeting script id>"},"direction":"incoming"}
```

The linked instance keeps its position and local data. Its behavior comes
from the prefab. Edit the shared definition to update all linked instances.
An empty `prefabId` restores local behavior. An instance with overrides
keeps its current link. Leave overridden events in place. Check the callers
again, rebuild and verify each interaction in the emulator.

## Dialogue representation

Upstream resource files represent ordinary dialogue as:

```json
{
  "id": "<stable-event-uuid>",
  "command": "EVENT_TEXT",
  "args": {
    "text": "Meow!"
  }
}
```

Existing interactions may contain a dialogue event followed by flags, conditionals, custom-event calls, or branching child events. Update the existing text event in place when possible. If adding a new event, allocate a unique ID and preserve event order and unrelated branches. Never replace the entire `script` merely to rewrite a sentence.

`chromatic_dialogue_analyze` recursively scans native `EVENT_TEXT` events within scene,
actor, trigger, and nested branch scripts. It resolves the actual
`settings.defaultFontId` rather than assuming any available font. Fixed fonts
use their actual cell width; variable-width fonts use their native
magenta-padding convention. Preserve project-defined custom event commands as
opaque script data; do not claim to understand an unknown extension's text
layout. The supported variable-width font distinguishes narrow `i`/`l`/`.`
glyphs, spaces, and wide `W`/`M`/`A` glyphs; never substitute a blanket
character-count rule for actual font measurement.

The conservative standard fit profile uses 128 pixels, at most three visible
lines, and reserves 24 pixels when an avatar is present. Existing string-array
page boundaries remain separate. Word wrapping, pagination, or replacement
suggestions occur only when explicitly requested; bounded default fit warnings
never silently rewrite authored text. Interpolation/control-token widths and
exact native runtime window/scroll behavior may remain uncertain.

`chromatic_dialogue_preview` writes one static 160 × 144 authored projection or a labeled
static multi-page sheet using available project font/UI resources. Its metadata
must identify `provenance: "static-dialogue-preview"`,
`genuineEmulatorFrame: false`, and `runtimeVerified: false`. Validate actual
runtime text placement by rebuilding the real project and observing genuine
`chromatic_emulator_step` samples or a `chromatic_emulator_observe` framebuffer.

## Scene-mode starting points

Existing templates use these identifiers:

- `TOPDOWN`: grid-based overworlds, towns, and RPG exploration.
- `ADVENTURE`: smoother free-movement adventures and related combat layouts.
- `PLATFORM`: side-view jumping, ladders, and platforming behaviors.
- `SHMUP`: horizontal or vertical scrolling shooters, depending on settings.
- `POINTNCLICK`: cursor-driven scenes and object interactions.
- `LOGO`: title, splash, or transition-style scenes.

These modes are starting behaviors, not hard genre ceilings. Existing project settings can also disable scene modes or register plugin-defined modes. Inspect the project's actual available types before choosing.

## Preservation checklist

Preserve resource IDs, symbols, `_index`, `_version`, `_release`, `backgroundId`, `spriteSheetId`, collision encodings, palette IDs, prefabs, script event IDs, branch ordering, plugin files, and unknown fields. Keep writes restricted to the active selected project. Generated ROMs and emulator captures must not overwrite authored resources or existing tracked cartridges. Check whether the game editor currently has unsaved edits before claiming filesystem changes are visible in its open UI.
