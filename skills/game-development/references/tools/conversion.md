# Reduce a finished picture

For a native PNG, [check the source colours and tile count](art.md) before import or conversion.

## `chromatic_graphics_reduce`

Redraws a finished picture as a PNG the Game Boy Color can show as a background: cropped about its centre to the
shape asked for and scaled to it, every 8 × 8 tile in at most four colours, in palettes as GB Studio groups them,
within the tile budget. Returns the result's graphics analysis. The same picture always gives the same result.

- **Use it:** on a painted or generated picture for a title screen, an ending or a story still, then
  `chromatic_asset_import` the output with `background.autoColor: true` and set it on the scene. `sourcePath` is a
  PNG, JPEG or WebP file in the game or returned by image_generate in this session, at most 4096 pixels a side; one outside the
  game, not a PNG, or not named `.png`, is kept in the game as `<outputPath without .png>.source.png`. Default 160 × 144 and 7
  palettes, which leaves the scene's eighth to text; `width` and `height` in multiples of 8 for a wider scene.
  `mergedTiles` above 0 means detail was lost to the tile budget: ask for a smaller size or a plainer picture.
  Flat areas of colour come out cleaner than smooth gradients. Look at the output before importing it, and reduce
  again after changing the picture rather than editing the output. A PNG from outside the game above 20 MB is too
  large to publish as the kept copy: give that call an `outputPath` under `scratch/`.
- **Refusals:** `ASSET_ALREADY_EXISTS`: nothing is written over, the output or the `.source.png` beside it; choose
  another `outputPath`. `INVALID_REDUCE_PATH`: `outputPath` is a `.png` in the game outside `assets/`, `project/`
  and `build/`. `INVALID_REDUCE_SIZE`: multiples of 8, at most 512 × 256 pixels in all, and `maxTiles` within the
  project's budget. `REDUCE_NEEDS_COLOR`: a monochrome project has no automatic palettes. `PICTURE_IS_A_LINK`:
  download it first, as `hermretro:pixel-art`'s painted-art page says. `PICTURE_FORMAT`, `PICTURE_TOO_LARGE`,
  `PICTURE_NOT_FOUND`: pass a PNG, JPEG or WebP file of at most 24 MB, 4096 pixels a side and 4194304 pixels.
- **Example:** `chromatic_graphics_reduce {"sourcePath": "scratch/title-painting.png", "outputPath": "art/backgrounds/title.png"}`
- **More:** [native source images](../../../pixel-art/references/hardware-and-imports.md#native-source-images).
