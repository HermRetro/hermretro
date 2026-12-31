# Bare C

Read `src/main.c` and implement one interaction. Test a tap against idle before polishing. Substitute your global for `knots` in `chromatic_rom_build {"quickCheck":{"button":"a","variable":"knots"}}`. Use `{}` to build without a tap. Keep generators in `art/`. Leave `src/baked/` to the converter.

## ROM checks

Create `play-routes.json` with `write_file`. If it exists, read it and patch by unique route name. Scripts cannot see root files. Each build checks 1–16 visible integer globals per step from boot. Read `verification`.

```json
{
  "idle": [["-:60", {"knots":0}]],
  "stitch": [["a:4 -:8", {"knots":1}], ["a:4 -:8", {"knots":2}]],
  "hold": {"steps":[["a:60", {"knots":1}]], "screens":[0]}
}
```

Up to eight steps and two zero-based screens per route. [Pixel checks and search](bare-routes.md) · [Inspect and replay](replay.md)

Start the ROM with `chromatic_emulator_run`. Batch inputs, screen and audio changes and final globals.

`chromatic_emulator_step {"route":[{"inputs":"a:4 -:8","expect":{"variables":{"knots":1}}},{"inputs":"a:4 -:8","expect":{"variables":{"knots":2}}}],"feedback":true,"debug":{"variableNames":["knots"]}}`

## GBDK

* `search_files {"path":"gbdk:gb.h","pattern":"set_bkg_tiles"}`. Also `gbdk:cgb.h`, `gbdk:hardware.h` and `gbdk:metasprites.h`. Include `<gb/gb.h>` and `<gb/cgb.h>`.
* `set_bkg_data` counts tiles, `set_bkg_palette` palettes. `set_bkg_tiles(x,y,w,h,ids)` takes w×h bytes. Use 16-bit counters for 360 cells. Raw map and attribute rows span 32 bytes.
* `uint8_t down=joypad(), pressed=down & ~previous; previous=down;` once per frame.
* In new games include `"coordinates.h"`. `hr_coord_t x=HR_Q4(159);` stores signed sixteenths (−2048 to <2048 px). Draw with `HR_PX4(x)`. For large maps use `hr_world_t x=HR_Q8(5000);` and `HR_PX8(x)`. Match velocity scale. Test 127, 128, 159 and both edges.

## Labels and tiles

Use `chromatic_graphics_to_c` for PNGs. For generators add `chromatic_component_add {"names":["kit:art"]}` (includes `kit:lettering`). Save `art/labels.py` and run `chromatic_project_script {"script":"art/labels.py"}`.

```python
from pathlib import Path
from art.gbart import blank, blit
from art.gbfont import glyphs, text
from art.gbtiles import tilemap
from art.gbexport import c_array

line = "GO GO!"
row = blank(8*len(line), 8)
blit(row, text(glyphs(ink=3), line, gap=3), 1, 0)
data, ids = tilemap(row, first=32)
Path("src/label.h").write_text(c_array("letters",data) + c_array("label",ids))
```

Include `label.h` once. Use `set_bkg_data(32,sizeof letters/16,letters)` then `set_bkg_tiles(0,0,sizeof label,1,label)`. Reserve IDs. Repeats share tiles. Fit 20 cells. Extend `art/gbfont.py` for extra glyphs. For 8×8 grids call `tiles(grid(rows))` from `art.gbtiles` and `art.gbart`. Bit 7 is left. Pair low and high bytes per row.

For GBC, `pack` reuses mirrored tiles and spills into VRAM bank 1.

```python
from pathlib import Path
from art.gbatlas import label, pack
from art.gbart import blank, blit

pic = blank(160,144)
blit(pic, label("SCORE 120"), 8, 8)
bg = pack(pic, first=32)
print(bg.counts)
Path("src/bay.h").write_text(bg.header("bay"))
```

Include once after `<gb/gb.h>`. Call `draw_bay()` with display off. Supply palette 0. IDs 0–31 stay free in both banks. Account for shared sprite VRAM. Use capitals, digits and punctuation or `font=glyphs(rows,width=5)`.

## Sprites

One sheet, whole 8×8 cells. Dots transparent, 1–3 ink. Pass `pad=0` for short rows.

```python
from pathlib import Path
from art.gbart import grid
from art.gbactors import poses

gem = grid(["...11...", "..1221..", ".122221.", "12233221",
            ".123321.", "..1221..", "...11...", "........"])
sheet = poses([gem, gem[::-1]])
print(sheet.counts, sheet.slots)
Path("src/actors.h").write_text(sheet.header("actors"))
```

Include once after `<gb/gb.h>`. Set sprite palette 0. While off use `SPRITES_8x8; load_actors(); SHOW_SPRITES;`. Draw `show_actors(0, pose, x, y, 0);` (slot, pose, left, top, palette). Only raw `move_sprite(i,x+8,y+16)` needs offsets. Reserve `actors_slots` per instance, 40 total, 10 per scanline. Tile IDs 0–127 per bank avoid default backgrounds. Each tile takes 16 bytes.

## Mixed palettes

Use ink `4 * palette + shade`. Fit the final layers once per 8×8 cell in RGB555.

```python
from pathlib import Path
from art.gbart import blank
from art.gbpaint import disc
from art.gbpalette import fit

night, snow = (0,0,0), (255,255,255)
pic = blank(160,144)
disc(pic, 47, 72, 15, 1)
disc(pic, 112, 72, 15, 5)
sky = fit(pic, [[night,(255,0,0),(128,0,0),snow],
                [night,(0,0,255),(0,0,128),snow]])
print(sky.conflicts)
sky.preview("art/sky.png")
Path("src/sky.h").write_text(sky.header("sky"))
```

Include after `<gb/cgb.h>` and call `draw_sky()` with display off. With eight available slots use `fit(pic, palettes, slots=8)` for exact combinations. Review changed pixel counts per tile and preview before `approximate=True`.
