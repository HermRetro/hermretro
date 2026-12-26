# ModRetro Chromatic pixel art

Choose the workflow from the request and the existing artwork. Read the matching
reference. Load other details when the task needs them.

If the plugin tools are unavailable, follow the [setup skill](../../setup/SKILL.md).
Native asset work needs the runtime. A compiler or emulator is needed only for
requested build or gameplay checks.

## Browser previews

Open every `chromatic_web_preview` build only in **the studio player**.
If it is unavailable or blocked, retain the URL and report the concrete
limitation. Never launch or fall back to an external browser.

## Choose a workflow

| Need | Route |
| --- | --- |
| **A new static sprite** | Start with the [two-step Image Generation workflow](chromatic-recoverable-grids.md) to generate a deliberately coarse design, then reconstruct it as whole filled grid cells. Use the requested or existing project size. Otherwise start at 32 × 32. |
| **A background, tileset, or reusable room** | Use [native artwork and tile tools](native-pixel-tools.md#new-native-artwork), with [hardware and import guidance](hardware-and-imports.md) for palette and tile budgets. Use [native tilemaps](../../game-development/references/tilemaps.md) for rooms built from authored tiles. |
| **Exact pixel edits, manual art, palettes, or tile composition** | Use [native pixel authoring and plugin tools](native-pixel-tools.md). Author PNG/cel pixels directly. Use the plugin for supported palette, tilemap, and sprite-metadata edits. Prefer this route when existing pixels must stay exact. |
| **Animation from an approved still** | Use [native animation guidance](chromatic-grid-animation.md) for optional generated motion reference, deliberately authored native frames, then timed review. Preserve the approved still and working motions. |
| **A complete sprite PNG and animation metadata** | Use the [native sprite import](native-sprite-import.md) with the exact source hashes, a current project revision and a dry run. |
| **Editor files, existing raster art, or import/conversion** | Use [authoring and interchange](authoring-and-interchange.md). Preserve editable sources and check the available conversion/import tools. |

Honor a requested method. When the user is choosing, explain the relevant
tradeoff. Image Generation explores designs and native authoring provides
exact pixel control. A generated grid still requires cell and visual review.

## Work in the right context

Source-art exploration can stay in the workspace. Before changing a game,
select the intended `.gbsproj` and inspect the actual asset, style, and
compatibility mode. Follow the [project operating guide](../../game-development/SKILL.md)
for selection and revision safeguards. Keep original and editable artwork
under `art/`. Run project-local Python drawing scripts with
`chromatic_project_script`. Check tool availability before requesting image generation.

- For source colors, dimensions, import profiles, and budgets, read
  [hardware and imports](hardware-and-imports.md).
- For silhouette, genre, and scene readability, read
  [art direction](genre-art-direction.md).
- For recipe-backed rooms, protected cells, and exact collision edits, read
  [native tilemaps](../../game-development/references/tilemaps.md).

Inspect the result at native size. Review animation in motion and keep user
feedback authoritative. Passing pixel checks does not establish visual quality.
When integrating into a game, use [stepped playtesting](../../rom-debugging/references/stepped-playtesting.md)
for actual scene behavior. Distinguish source previews from verified gameplay.
