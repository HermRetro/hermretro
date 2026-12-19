# Drawing in C games

- **C**. Put runtime PNGs under `assets/sprites/` or `assets/backgrounds/`. Omit `colorMode` in analysis.
  Use `chromatic_graphics_to_c` and its returned drawing instructions.
  Reconvert after edits and check the running ROM.

- **C background.** Keep the painting and reduced source together in a folder such as `art/backgrounds/`
  or `art/title/`. Copy only the checked, reduced PNG into `assets/backgrounds/`, analyze with
  `kind:"background"` and no `colorMode` and use
  `chromatic_graphics_to_c`.

## `chromatic_graphics_to_c`

Makes a PNG in a game written in C into C source with GBDK's `png2asset`: `<name>.c` and `<name>.h` under `src/`,
named after the file. A background becomes tiles, a tile map, its colour attributes and palettes; a sprite sheet
becomes tiles, metasprites (one a frame) and palettes. Returns the files, `tiles`, `palettes`, the map's size or the
frames and `objects` (the most OAM slots a frame takes), the `symbols`, the `include` line and `use`, the GBDK calls
that load it (for a banked background, a function `show_<name>` to define once in a file without `#pragma bank` and
call from anywhere). A sprite sheet's `use` is two functions to define once: `load_<name>(first_tile, first_palette)`
puts its `tiles` tiles and `palettes` palettes there and sets the sprite size (call it once, not every frame), and
`show_<name>(frame, first, x, y)` draws the frame from OAM slot `first` with them and hides the rest of the sheet's
slots, `first` to `first + objects - 1`, so a frame of fewer objects leaves nothing of the last one; it draws nothing
when `first + objects` passes 40. For several sheets on screen, give each its own tiles, palettes and slots: the next
sheet's first tile is this one's plus its `tiles` (an even one for 8×16 sprites), its first palette this one's plus its `palettes` (eight in all), its
first slot this one's plus its `objects` (40 in all). The sprite size is one setting for the whole screen: convert
every sheet on screen with the same `spriteMode`.

- **Use it:** after drawing a picture (or fitting one with `chromatic_graphics_reduce`) and before writing the code
  that shows it; then `chromatic_rom_build`. Convert again after changing the picture: it replaces its own earlier
  output of that name. `frameWidth`, `frameHeight` and `spriteMode` are for a sprite sheet (frames in reading order;
  default one frame of the whole sheet, `8x8` sprites). `banked: true` puts the data in a switchable bank for a game
  with many pictures; its `show_<name>` (and a sheet's `load_<name>`) sits in the fixed bank (`NONBANKED`), switches
  to the picture's bank and back to the caller's, so banked code can call it through a declaration (`void show_<name>(void);`, a sheet's
  `void load_<name>(uint16_t first_tile, uint16_t first_palette);` and
  `void show_<name>(uint16_t frame, uint8_t first, uint8_t x, uint8_t y);`), the same as the definition in the `use` it pasted: after converting again, update every such declaration to match. Define it in a file
  without `#pragma bank`: in a banked file GBDK may move that file's `const` data into the fixed bank. A background wider or taller than the hardware's 32 by 32 map
  (`mapWidth`, `mapHeight`) has its first 32 by 32 drawn; draw the rest in strips with `set_bkg_submap` as the camera
  moves. A picture's tables (a background's take 2 bytes a map tile and 16 a distinct tile) all go in one bank when
  banked, in the fixed bank beside the game's other unbanked files when not; past 16 KiB its build fails with
  `BANKED_FILE_TOO_LARGE` or `ROM_BANK_OVERFLOW`: convert it in pieces.
- **Refusals:** `PICTURE_DOES_NOT_FIT`: tiles in more than four colours (a sprite's three and transparency), more than
  eight palettes, transparency in a background, more than 256 tiles, or a background over 255 tiles (2040 pixels) a
  side, as far as `set_bkg_submap` reaches (split it), or a sprite frame of more than 40 objects, one for each 8×8
  or 8×16 piece with anything drawn (draw smaller frames); it names the tiles or the count and what to do.
  `PICTURE_EMPTY`: a sheet with nothing drawn.
  An 8×16 sprite's two tiles share one palette, so together they hold three colours and transparency. A sprite's
  transparent pixels are fully transparent ones or GB Studio's transparent green, `#65ff00`.
  `OUTPUT_EXISTS`: the `.c` or `.h` is a file this tool did not make; choose another `outputPath`.
  `OUTPUT_NAME_TAKEN`: another picture made C under `src/` has that name, even renamed since, and both would define
  its symbols; name this one differently. `EARLIER_SOURCE_KEPT`: the new pair could not be moved in nor the earlier
  `.c` put back; it names where the earlier one is kept, to move back. `INVALID_OUTPUT`: `outputPath` is a `.c` under `src/`, outside a folder the build skips (a
  leading `.` or `__pycache__`), named in letters, digits and `_`. `NOT_C_GAME`: a GB Studio project brings
  pictures in with `chromatic_asset_import`. `CONVERTER_FAILED`: nothing was written; `chromatic_graphics_analyze`
  the picture. `CONVERSION_CANCELLED`, `CONVERSION_TIMEOUT`: png2asset was stopped and nothing was written; run it
  again.
- **Example:** `chromatic_graphics_to_c {"sourcePath": "assets/hero.png", "outputPath": "src/art/hero.c", "kind": "sprite", "frameWidth": 16, "frameHeight": 16}`
- **More:** [source colours](hardware-and-imports.md#native-source-images).
