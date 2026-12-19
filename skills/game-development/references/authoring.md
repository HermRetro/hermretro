# The tools, by job

Use the [tool map](tool-map.md) only to find an unfamiliar tool. Jump directly to the relevant
cards with `skill_view("hermretro:game-development", file_path="references/tools/scenes.md")`.

- [Project](tools/project.md), [scenes and actors](tools/scenes.md),
  [events and dialogue](tools/scripts.md), [settings and variables](tools/variables-and-settings.md)
- [Collision and tilemaps](tools/collision-and-tilemaps.md), [sound and music](tools/sound.md),
  [build](tools/build.md)
- [Check PNGs, import and preview scenes](tools/art.md), [reduce finished pictures](tools/conversion.md),
  [asset metadata](tools/assets.md), [sprites](tools/sprites.md), [palettes](tools/palettes.md)
- [Emulator](tools/emulator.md), [recordings and tests](tools/recordings.md),
  [planning, delivery and publishing](tools/handing-over.md),
  [dependencies](tools/toolchain.md), [device](tools/hardware.md)

For deferred tools, use `tool_describe` with just the names needed now. Skip search for known names.
Reuse schemas already in context. For local tools such as `chromatic_*`, put exactly one entry in
`calls` per `tool_call`, even for repeated uses of the same tool. Independent reads can run in
parallel as separate invocations. Wait for revisions and emulator results before dependent calls. After compaction,
check `hermretroContext` for the project, build, frame and recording. Reload only the rules, pages and
schemas needed next. For sibling references use their skill name and a path inside that skill.

## Select and edit

1. Check `chromatic_session_status {}` if uncertain. For an approved new game,
   `chromatic_project_create {"name":"Lantern","template":"starter","select":true}` starts from the starter.
   Use `chromatic_project_create_blank` for an empty project with chosen game type and colour mode.
   Omit `destinationPath` unless the user named a new folder. For `write_file` and `patch` build absolute
   paths from the returned `projectRoot`. Keep references inside files relative.
   See [selection](project-selection.md) for existing projects.
2. Start with `chromatic_project_inspect {}`, then narrow the inventory. Read and write `.gbsres` and
   `.gbsproj` only through the tools. For `chromatic_scene_apply` use the project revision, for script edits
   the target's `chromatic_script_inspect` revision, for trigger creation the scene's `sceneRevision`.
   Reinspect stale reads. Before a destructive decision that depends on all references, do a
   [strong refresh](revisions.md).
3. For a door, check both scene IDs and the landing collision, use `chromatic_script_transition`, then
   test both directions. Start from the [event cookbook](event-cookbook.md) or
   `chromatic_event_describe`. See [behaviour traps](gb-studio-behaviours.md) when a build
   succeeds but play differs. Choose a [scene type](scene-types.md) or jump to
   [platformer](platformer.md), [top-down](top-down.md),
   [scrolling shooter](shoot-em-up.md) or [projectiles](shooting.md) as needed.
   The [authoring index](authoring-index.md) covers other resources.
4. Keep sources in `art/` mirroring `assets/`. Analyze before `chromatic_asset_import`.
   Keep helpers in `scratch/`.
   Follow [studio conventions](studio.md) for starter cleanup, files and previews.
   Never edit `build/`. When events fall short use a [local extension](extensions-and-build.md). Report any remaining blocker.

## Refusals any writing tool can give

- `GAME_CHAT_ONLY`, `ONE_GAME_PER_CONVERSATION`: another game; tell the user to open it on the hermretro Build page.
- `LEASE_REQUIRED`, `PARENT_ONLY`: called from a delegated subagent, which can only inspect a project; select,
  create, edit, build and play in the main conversation.
- `PROJECT_WRITER_BUSY`: another conversation is editing or building this project; wait for it to finish.
- `IDENTITY_REQUIRED`: called from inside `execute_code`; call the tool directly.
- A stale revision (`STALE_PROJECT_REVISION`, `STALE_RESOURCE`, `REVISION_MISMATCH`): inspect again and retry with
  the new revision.
