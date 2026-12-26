---
name: game-development
description: "Create or edit ModRetro games with GB Studio or GBDK."
version: 1.0.35
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gb-studio, authoring]
    related_skills: [hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment, hermretro:setup]
---

# ModRetro Chromatic authoring

Work in the creator's genuine `.gbsproj` / `.gbsres` project so the result stays editable in the game editor and builds to a real cartridge.

If the plugin needs setup or its tools cannot start, use hermretro:setup first.
Creating or iterating a playable game needs runtime and build support. Add the
emulator for local stepped play. Carry authorized setup through to working
tools and return to the requested game.

## Browser previews

Use `chromatic_web_preview` for an early playable GB Studio build in Build It.
Use `chromatic_present_game` with `unfinished` for a requested level review. Keep it visible while working. Update after meaningful
successful builds at a safe point without interrupting human play, saves or recordings.
Resolve unknown outcomes first. Do not arbitrarily reload or autoplay.

If the player is unavailable, retain its URL and state and report the limitation.
Continue headlessly with `chromatic_emulator_run`, `chromatic_emulator_step` and `chromatic_emulator_observe` on the exact ROM.

## Select the intended project

Confirm the intended project with `chromatic_session_status {}`. Select this game's absolute
`.gbsproj` path with `chromatic_project_select` if needed. Create a blank game with
`chromatic_project_create_blank` or a sample with `chromatic_project_create {"name":"My Game","template":"starter","select":true}`.
The studio supplies the destination. Use `select:true` to continue in the new project.
`chromatic_project_discover {}` inspects the selection without changing it.
For standalone GBDK or a single C file, see [C builds](references/standalone-c.md).

## Author native resources

- Start with `chromatic_project_inspect {}` and narrow `chromatic_project_inventory` or focused scene/script reads to the part being changed. `chromatic_scene_apply` uses the project `revision`; script edits use the exact target's `chromatic_script_inspect.revision`, and `chromatic_trigger_create` uses `chromatic_scene_inspect.sceneRevision`. Restart after `STALE_CURSOR`. For concurrent editor changes or a destructive global reverse-reference decision, see [revisions and the world index](references/project-authoring.md); the latter needs `chromatic_project_refresh {"mode":"strong"}`.
- Prefer semantic tools such as `chromatic_scene_apply`, `chromatic_script_edit`, `chromatic_script_transition`, and `chromatic_collision_edit`. Preserve unknown fields, stable resource/event IDs, script branches, collision bytes, plugins, and format versions. When a focused tool cannot express a change, read `chromatic_project_resource` and make the smallest supported edit with its revision. Import artwork with `chromatic_asset_import`. A distributed `chromatic_scene_apply` has best-effort rollback, not cross-file atomicity.
- Use the project's actual `mono`, `mixed`, or `color` mode. Actor coordinates are normally gameplay tiles; scene `x`/`y` are editor-canvas positions. Keep assets inside the selected project, preserve authored PNGs/sidecars and the reserved UI palette, and keep generated outputs separate from authored resources and existing tracked cartridges.
- Preserve native `EVENT_TEXT` wording and page boundaries by default; request wrapping or pagination only when the user wants a rewrite. Guard `chromatic_dialogue_update` with the same owner's `chromatic_script_inspect.revision`; use `validation:"reject"` when overflow must block the write. Unknown custom events remain opaque. See [dialogue and resource examples](references/project-authoring.md#dialogue-representation).

For example, to make a door go to another room: find both scene IDs, inspect the trigger and destination collision, insert a typed `chromatic_script_transition` using a valid landing tile, then build and directly check that entering and leaving the door works if gameplay verification is in scope.

## Choose the relevant detail

- [Native resource layout and tool examples](references/project-authoring.md): scenes, actors, events, variables, collision, palettes, settings, and focused edits.
- [Native tilemaps](references/tilemaps.md): fixed-size rooms built from named 8 × 8 tiles. Capture exact existing patterns or deliberately fill; mutations need the current revision. Ordinary edits preserve protected cells; exclusive replacement operations require inspected preimages. Decoration must not infer or clear collisions.
- [Extensions and builds](references/extensions-and-build.md): custom events, scene modes, project-local plugins, official CLI and GBDK. Use existing visual events and scene modes when they express the mechanic; engine ejection needs authorization.
- Use hermretro:pixel-art for images and palettes, hermretro:rom-debugging for compilation, input-driven bugs and framebuffer evidence.

Verify the change at the level the request needs: reread the native resources, build the actual project when compilation matters, and inspect genuine emulator frames when behavior matters. A static preview or compiler probe does not show that the game was built or played; state any missing evidence.
