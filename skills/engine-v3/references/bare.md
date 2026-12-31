# Bare C

Read `src/main.c`. Compare your global to idle with `chromatic_rom_build {"quickCheck":{"button":"a","variable":"knots"}}` or build with `{}`. Keep generators in `art/`, headers in `src/`.

## ROM checks

Create `play-routes.json` with `write_file`. Read before editing. Anchor patches on route names. Scripts cannot see root files. Check 1–16 non-static integers per step. Read `verification`.

```json
{
  "idle": [["-:60", {"knots":0}]],
  "stitch": [["a:4 -:8", {"knots":1}], ["a:4 -:8", {"knots":2}]],
  "hold": {"steps":[["a:60", {"knots":1}]], "screens":[0]}
}
```

Up to eight steps and two zero-based screens per route. [Pixel checks and search](bare-routes.md) · [Inspect and replay](replay.md)

After rebuilding use `chromatic_emulator_run {"restart":true}`. Add `"scale":3` for a frame or `"recording":{}` to record. With multiple ROMs specify `romPath`.

`chromatic_emulator_step {"route":[{"inputs":"a:4 -:8","expect":{"variables":{"knots":1}}},{"inputs":"a:4 -:8","expect":{"variables":{"knots":2}}}],"feedback":true,"debug":{"variableNames":["knots"]}}`

## GBDK

* `search_files {"path":"gbdk:gb.h","pattern":"set_bkg_tiles"}`. Also `gbdk:cgb.h`, `gbdk:hardware.h`, `gbdk:metasprites.h`. Include `<gb/gb.h>`, `<gb/cgb.h>`, and `<gb/metasprites.h>` for `hide_sprites_range`. GBDK defines `reset()`, `delay()`, `HIDE_WIN` and `SHOW_WIN`. Prefix your functions and inline assembly labels.
* `set_bkg_data` counts tiles, `set_bkg_palette` palettes. `set_bkg_tiles(x,y,w,h,ids)` takes w×h bytes. Use 16-bit counters for 360 cells. Raw map and attribute rows span 32 bytes.
* `uint8_t down=joypad(), pressed=down & ~previous; previous=down;` once per frame.
* New games include `"coordinates.h"`. `hr_coord_t x=HR_Q4(159);` stores signed sixteenths (−2048 to <2048 px). Draw with `HR_PX4(x)`. Large maps use `hr_world_t x=HR_Q8(5000);` and `HR_PX8(x)`. Match velocity scale. Test 127, 128, 159 and both edges.

## Labels and tiles

PNGs use `chromatic_graphics_to_c`. For generators use `chromatic_component_add {"names":["kit:art"]}` (includes `kit:lettering`), then `chromatic_project_script {"script":"art/labels.py"}`.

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

`pack` fits `2*(256-first)` tiles with flips. Get tile IDs and attributes via `bg.region(x,y,w,h)` in tiles.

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

Include `bay.h` after `<gb/gb.h>`. With display off set palette 0 and call `draw_bay()`. IDs 0–31 stay free per bank. Map arrays are `bay_ids` and `bay_attrs`, sized `bg.width` × `bg.height` tiles.

For stable shared IDs use `scene,hud = art.gbatlas.pack_many([pic,label("A+B")],first=32)`. Export `scene.header("scene") + hud.header("hud",load_tiles=False)`. Draw the scene first to upload both banks.

## Sprites

Use whole 8×8 cells. Dots transparent, 1–3 ink. Pad short rows with `grid(rows,size=(24,24),pad=0)`.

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

After `<gb/gb.h>`, set sprite palette 0. With display off use `SPRITES_8x8; load_actors(); SHOW_SPRITES;`. Pair `poses(images,tall=True)` with `SPRITES_8x16`. Upload counts use 16-byte tiles. Draw `show_actors(slot,pose,x,y,0);` at top left. Only raw `move_sprite(i,x+8,y+16)` needs offsets. Reserve `actors_slots` each, 40 total, 10 per scanline. IDs 0–127 per bank avoid default backgrounds.

## Mixed palettes

Ink = `4 * palette + shade`. Check 8×8 cells, tiles and glyphs with `art.gbpalette.preflight(pic,palettes,messages=["A+B"])`. Use `art.gbtiles.rgb8("#d0eaff")` for an RGB tuple.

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

Include after `<gb/cgb.h>`. Call `draw_sky()` with display off. Arrays are `sky_map_ids` and `sky_map_attrs`. Get dimensions from `sky.atlas`. Try `slots=8` if free. Review pixel changes before `approximate=True`.
