---
name: game-development
description: "Create or edit native Game Boy and Game Boy Color games."
version: 1.0.35
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gb-studio, authoring]
    related_skills: [hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment, hermretro:setup]
---

# ModRetro Chromatic authoring

Work in the creator's genuine `.gbsproj` / `.gbsres` project so the result stays editable in the game editor and builds to a real cartridge.

If the plugin needs setup or its tools cannot start, use the [setup skill](../setup/SKILL.md) first. Creating or iterating a playable game needs runtime and build support, including its browser preview. Use runtime alone only for source inspection or edits that do not require a build. Add the emulator for local stepped play. Carry necessary authorized setup through installation and callable tools, then return to the requested game. Do not stop at a passive doctor report or ask the user to install Node/npm manually.

## Browser previews

Open `chromatic_web_preview` builds only in **the studio player**. If it is unavailable or blocked, retain the URL and report the concrete limitation. Never launch or fall back to an external browser.

A missing, locked or unreachable player does not block gameplay checks. Retain
its state and continue with PyBoy `chromatic_emulator_run`, `chromatic_emulator_step` and
`chromatic_emulator_observe` on the intended exact ROM. Follow the [headless fallback](../rom-debugging/references/stepped-playtesting.md#when-browser-play-is-unavailable)
for setup, retained evidence and the separate browser/physical acceptance limits.

For new or iterated GB Studio projects in Build It, use `chromatic_web_preview` to show a successful playable
build early. Keep the appropriate owned preview visible and open while
working so the user can follow. Update it after meaningful successful builds
at a safe point. Do not interrupt human play, saves or recordings, and resolve
unknown outcomes first. Do not arbitrarily reload or autoplay.
Use `chromatic_present_game` with `unfinished` for a requested level review.

## Select the intended project

`chromatic_session_status {}` reports the current selection without granting access. Confirm it is the project the user intends. If needed, use `chromatic_project_select` with this game's absolute `.gbsproj` path before reading or editing project resources. To start a game, use `chromatic_project_create_blank` for a minimal Start scene or `chromatic_project_create {"name":"My Game","template":"starter","select":true}` for the included sample. The studio supplies the destination. Use `select:true` when continuing in it. Never edit the source template. `chromatic_project_discover {}` inspects the selection without changing it. Neither creation nor selection expands an existing authorization boundary. See [project selection](references/project-authoring.md#semantic-tool-calls) or [standalone C builds](references/standalone-c.md).

## Author native resources

- Start with `chromatic_project_inspect {}` and narrow `chromatic_project_inventory` or focused scene/script reads to the part being changed. `chromatic_scene_apply` uses the project `revision`. Script edits use the exact target's `chromatic_script_inspect.revision`, and `chromatic_trigger_create` uses `chromatic_scene_inspect.sceneRevision`. Restart after `STALE_CURSOR`. For concurrent editor changes or a destructive global reverse-reference decision, see [revisions and the world index](references/project-authoring.md#inspect-efficiently-and-manage-revisions). The latter needs `chromatic_project_refresh {"mode":"strong"}`.
- Prefer semantic tools such as `chromatic_scene_apply`, `chromatic_script_edit`, `chromatic_script_transition`, and `chromatic_collision_edit`. Preserve unknown fields, stable resource/event IDs, script branches, collision bytes, plugins, and format versions. If a tool cannot express the change, inspect neighboring resources with `chromatic_project_resource` and make the [smallest compatible native edit](references/project-authoring.md#native-resource-edits) with the file revision. Import artwork with `chromatic_asset_import`. A distributed `chromatic_scene_apply` uses best-effort rollback across files.
- Use the project's actual `mono`, `mixed`, or `color` mode. Actor coordinates are normally gameplay tiles. Scene `x`/`y` are editor-canvas positions. Keep assets inside the selected project, preserve authored PNGs/sidecars and the reserved UI palette, and keep generated outputs separate from authored resources and existing tracked cartridges.
- Preserve native `EVENT_TEXT` wording and page boundaries by default. Request wrapping or pagination only when the user wants a rewrite. Guard `chromatic_dialogue_update` with the same owner's `chromatic_script_inspect.revision`. Use `validation:"reject"` when overflow must block the write. Unknown custom events remain opaque. See [dialogue and resource examples](references/project-authoring.md#dialogue-representation).

To make a door go to another room, find both scene IDs, inspect the trigger and destination collision, insert a typed `chromatic_script_transition` using a valid landing tile, then build and directly check that entering and leaving the door works if gameplay verification is in scope.

## Choose the relevant detail

- [Native resource layout and tool examples](references/project-authoring.md) cover scenes, actors, events, variables, collision, palettes, settings, and focused edits.
- [Native tilemaps](references/tilemaps.md) cover fixed-size rooms built from named 8 × 8 tiles. Capture exact existing patterns or deliberately fill. Mutations need the current revision. Ordinary edits preserve protected cells. Exclusive replacement operations require inspected preimages. Decoration must not infer or clear collisions.
- [Extensions and builds](references/extensions-and-build.md) cover custom events, scene modes, project-local plugins, official CLI and GBDK. Use existing visual events and scene modes when they express the mechanic. Engine ejection needs authorization.
- [Packaged setup](../setup/SKILL.md) covers dependency details. `chromatic_toolchain_doctor` metadata readiness does not prove executable health.
- [Pixel art](../pixel-art/SKILL.md) for image/palette work. Use [ROM debugging](../rom-debugging/SKILL.md) and [stepped playtesting](../rom-debugging/references/stepped-playtesting.md) for compilation, input-driven bugs, and real framebuffer evidence.

Verify the change at the level the request needs. Reread the native resources, build the actual project when compilation matters, and inspect genuine emulator frames when behavior matters. A static preview or compiler probe does not show that the game was built or played. State any missing evidence.
