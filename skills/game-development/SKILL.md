---
name: game-development
description: "Build and edit GB Studio games. Find HermRetro tools."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gb-studio, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:game-planning, hermretro:c-game-development, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment, hermretro:setup]
---

# Build a GB Studio game

Use for `.gbsproj` projects. For `gbdk.json` use [C development](../c-game-development/SKILL.md).
Follow the active approval stage and keep the selected project.

In Standard, preserve the requested mechanics. Prefer native scenes and events where they fit.
Use a [local extension](references/extensions-and-build.md) for gaps. For precise timing, motion or
rendering beyond built-in scenes, implement a [custom C scene](references/custom-scene-types.md)
under `plugins/` in this project. Playtest that mechanic in the ROM. Engine ejection requires authorization.

- For an approved new game use `chromatic_project_create {"name":"Lantern","template":"starter","select":true}`
  or `chromatic_project_create_blank`. Inspect the project with `chromatic_project_inspect {}`.
  After a context gap use `chromatic_project_inspect {"summary":true}` for IDs, diagnostics and open checks.
- For edits, use `chromatic_project_inventory` to find unknown IDs. Inspect just the resource you
  need, then use its editor. For instance, pair `chromatic_script_inspect` with `chromatic_script_edit`.
- Read and edit `.gbsproj` and `.gbsres` only with the chromatic tools. Use the current
  `projectRevision` for `chromatic_scene_apply` and the owner's `resourceRevision` for `chromatic_script_edit`.
  [Inspect again on conflict](references/revisions.md).
  Never write under `build/`. Keep PNG sources in `art/` and import art and audio with `chromatic_asset_import`.
- See [authoring and common errors](references/authoring.md), the [tool map](references/tool-map.md),
  [scenes](references/tools/scenes.md), [events](references/event-cookbook.md) and [genre guides](references/authoring-index.md).
  Load individual pages with `skill_view("hermretro:game-development", file_path="references/tools/scenes.md")`.

## Browser previews

Use the emulator tools for your checks. Present at a safe point, preserving the user's play, saves and
recordings. Use the [actual player URL](references/studio.md#browser-previews) only when the player is missing.
A preview cannot prove a ROM works. Open a screenshot the user sent to inspect what they saw.

## In hermretro

Build with `chromatic_rom_build`. Use hermretro:game-design for mechanics, hermretro:pixel-art for assets,
hermretro:rom-debugging for tests and hermretro:game-delivery for handover.
