# Prompting Image Generation for recoverable pixel grids

Use this route for a **new static sprite** when Image Generation should design
it and a deterministic process should recover individual native pixels. There
are two generation steps. Make a coarse ungridded design, then rebuild it on an
exact blank chart. Review and recovery follow. The guides are extraction aids, never part of the sprite.

## Start with one small asset

- A user-requested size or an existing project's asset/profile size takes
  precedence. Otherwise prefer a standalone **32 × 32** character. Use a
  matching exact chart. Surface any mismatch between requested design and native
  profile before treating the result as a project-ready sprite.
- Choose the facing, an approximate occupied footprint, important identity cues,
  and three high-contrast artwork colors. A simple control may fit 20 × 28.
  The more complex fox used about 26 × 29. Use these footprints as examples.
- For edits to already-authored pixels, go to [manual authoring and native
  tools](#other-routes) instead. For motion, use the separate [animation
  route](chromatic-grid-animation.md).

## Prompt recipes

Before step 1, inspect `image_generate`. Continue only when it supports editing the blank grid
and accepting a separate reference image in that same call, in the order below.
If the tool is unavailable or supports only one image or a style reference,
use [native pixel tools](native-pixel-tools.md) without a paid trial.
Save both original outputs and their prompts.
The tested [blank 32 × 32 chart](../assets/keyed-grid-32x32.png)
is 1024 × 1024 with origin `(32,32)`, 30-source-pixel pitch, 33 pure-black guides
per axis, 4-source-pixel guides, white margin, and magenta cell interiors.
Copy it into the selected project with
`chromatic_graphics_grid {"action":"template","outputPath":"art/blank.png"}`.
Use the returned path as the edit target and the coarse design as the second
image. To preserve a local `image_generate` result, call `chromatic_graphics_grid`
with `action:"stage"`, its exact `image` path as `sourcePath`, and a new
`outputPath` such as `art/design.png` or `art/chart.png`. Only this chat's own
unchanged output can cross into the project. Never guess a cache path.

### Step 1: Generate a coarse design without a grid

Ask for visible native-scale square blocks, large flat color clusters, and a
readable silhouette. Create richness through asymmetry, overlaps, and whole
one-pixel accents. Avoid a polished portrait, texture, or marks smaller than one
logical pixel. Named cues can be numerous if they fit the actual resolution.

```text
Create one [subject/facing] game sprite without a visible grid. It should look
like a native [32 by 32] design enlarged with nearest-neighbor square blocks;
the figure, including [important equipment], fits roughly [26 by 29] cells.
Preserve [silhouette and priority identity cues]. Use three flat colors:
[navy #22303A, green #86C06C, cream #E0F8CF], on opaque magenta #FF00FF.
Use large connected clusters and whole single-pixel accents. No subpixel marks,
smoothing, gradients, material texture, rendered lighting, or ground shadow.
```

Review the effective feature size **before** moving on. If the smallest steps
suggest a finer canvas than requested, ask for fewer, larger contour steps and
give feature budgets (e.g. a six-pixel head or one-pixel staff). A stated image
size alone does not enforce a native pixel grid. This output is a design
reference. Generated alpha may also differ from the
request.

### Step 2: Rebuild on the exact blank grid

Attach **Image 1: exact blank chart, edit target** and **Image 2: accepted
design, content reference only**, in that order. Ask Image Generation to
reconstruct the design by recoloring whole existing cells. Never overlay the
illustration beneath the grid. Keep black exclusive to guides and use a
visibly different dark artwork color. Empty cells are opaque chart magenta.
Avoid painted checkerboards and verify native transparency separately.

```text
Edit Image 1, the blank [32 by 32] chart. Image 2 is the character reference
only. Rebuild [subject and key cues] by recoloring existing squares. Each square
gets exactly one flat color across its entire interior, up to all four black
boundaries. Preserve the white margin and all [33] horizontal and [33] vertical
guides, continuous and equally spaced. Use only [three artwork swatches] or
magenta #FF00FF for empty cells; pure black is reserved for the guides. Make
the chart opaque. Express even eyes, outlines, overlaps, and equipment as whole
squares; omit a detail if necessary. Never paste the design under the grid, move
a guide, split a square, add tiny marks, or blend colors.
```

## Measure before trusting extraction

- Confirm the actual row/column count and every enclosing guide. Check the
  **entire usable cell interior**, excluding measured guide bands and at most
  one source pixel of raster fringe at their edges. Inspect occupied, boundary/spill, and empty cells
  separately. A large clean background cannot hide split character cells.
- Visually reject every intentional subdivision, even when a center or majority
  sampler yields a plausible pixel. Inspect flagged source crops for guide-edge
  antialias versus artwork inside the cell. Retain raw flags and record any
  manual adjudication separately. Unscored guides are not an automatic pass.
  Revise a failed grid edit or use native authoring. Do not average away a split.
- Recover one declared palette index per cell. Do not downscale the whole chart.
  Inspect the recovery at 1× and enlarged for silhouette, cues, gaps, and anchor.
  If the chart has the wrong count, record it. Separately cropping only wholly
  empty border cells or adding empty padding may preserve a target-sized sprite.
  Never resize or remove occupied cells, or call that an exact generated chart.
- Chart swatches are **Image Generation source colors**. The tested navy
  differs from native darkest `#071821` and
  chart magenta `#FF00FF` is not the conventional sprite marker `#65FF00`.
  Map explicitly to the project's three visible native shades plus its alpha or
  chromakey convention. See [sprite import rules](hardware-and-imports.md#sprites).
  A 32 × 32 recovery needs a compatible template or a complete
  [native metadata pair](native-sprite-import.md). Keep the candidate pending
  native setup if neither is available.

### Run the grid diagnostic

For an unscaled edit of the supplied 1024 × 1024 template, run
`chromatic_graphics_grid` with a new output name.

```json
{
  "sourcePath": "art/chart.png",
  "outputPath": "art/review/sprite.png",
  "cells": 32,
  "grid": "32,32,30,30",
  "guide": "black",
  "palette": "transparent=#ff00ff,ink=#22303a,green=#86c06c,cream=#e0f8cf",
  "transparent": "transparent",
  "spritePalette": ["#071821", "#86c06c", "#e0f8cf"]
}
```

Use the actual input dimensions and declared colors. Scale the origin and pitch
with the image if Image Generation changed its resolution. Existing files
are preserved and cause an error. Optional `phaseSearch` and `pitchSearch`
bounds must be finite, nonnegative and within the largest source or crop
dimension. Correct the expected grid or narrow the search if it exceeds
25,000 candidates per axis.

Inspect `sprite.json`, the source-size `sprite-strict-overlay.png`, the native
strict-majority candidate `sprite.png` and its zoom. The tool writes candidates
even for failed or incomplete grids. Check `strict.status`, all 1,024 acquired
cells, flagged coordinates, palette and alpha measurements. Visually review
the source and recovery before import. Preserve raw flags and record any
manual adjudication separately. For fully acquired grids, `spritePalette` maps
visible entries in order to native shades, skips the transparent entry and
writes a separate `spritePath` with true alpha. Verify dimensions against the
intended sprite profile before using it.

Two 32 × 32 fox reconstructions from one design required manual review and
differed in 11 native cells. That experiment established useful prompts and
failure checks. Native import and gameplay still need direct verification.

## Other routes

- **Manual or native authoring:** use [native pixel tools](native-pixel-tools.md)
  for explicit PNG/cel edits and compatible import. The plugin's sprite tools
  edit metadata and do not provide a general pixel painter. Use [editable pixel
  sources](authoring-and-interchange.md#aseprite) when working in an editor.
- **Animation:** see [motion reference and native frame authoring](chromatic-grid-animation.md).
- **Environments or ordinary bitmap conversion:** use [authoring and
  interchange](authoring-and-interchange.md#generated-images-to-native-assets).
