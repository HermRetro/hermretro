# Bare C checks

Include `"coordinates.h"` in new V3 games. `hr_coord_t x=HR_Q4(159);` stores signed
sixteenths from −2048 to just under 2048 pixels. Use `HR_PX4(x)` for drawing.
For a large map use `hr_world_t x=HR_Q8(5000);` and `HR_PX8(x)`.
Keep the scale consistent when adding velocity. Check 127, 128, 159 and both offscreen edges.

## Labels and tiles

For PNGs use `chromatic_graphics_to_c`. For offline art, add `chromatic_component_add {"names":["kit:lettering"]}`.
Save this as `art/labels.py` and run `chromatic_project_script {"script":"art/labels.py"}`.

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

Include `label.h` once. Use `set_bkg_data(32,sizeof letters/16,letters)` and
`set_bkg_tiles(0,0,sizeof label,1,label)`. Reserve those IDs. Repeated tiles share one ID.
Fit 20 cells per line. Edit `art/gbfont.py` for extra glyphs. For custom art use
`tiles(grid(rows))` from `art.gbtiles` and `art.gbart` on 8×8 blocks of dots or 0–3.
Bit 7 is left. Pair low and high bytes **on every row**.

For GBC maps use the same kit. It shares mirrored tiles and spills into VRAM bank 1.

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

Include once after `<gb/gb.h>`. Call `draw_bay()` with the display off. Supply palette 0.
IDs 0–31 stay free in both banks. Allow for sprite tiles sharing VRAM.
Labels use capitals, digits and punctuation. For custom fonts pass `font=glyphs(rows,width=5)`.

## Routes

Write play-routes.json in the game root. Build directly. Each step pairs held inputs with 1–8 integer expectations on visible globals.

```json
{
  "idle": [["-:60", {"knots":0}]],
  "stitch": [["a:4 -:8", {"knots":1}], ["a:4 -:8", {"knots":2}]],
  "hold": {"steps":[["a:60", {"knots":1}]], "screens":[0]}
}
```

Use up to eight sequential steps and two screens by step index. A search such as `{"solve":{"moves":["a:4 -:8","b:4 -:8"],"expect":{"knots":2}}}` reserves 3,600 frames plus setup. File and generated checks share the limits.

[Interpret the result or replay](replay.md)

For a [display or input check](replay.md#prove-an-interaction), add a third item to a fixed step.
Use `["a:4 -:8",{"lit":1},{"without":"a","region":[32,56,8,8],"audio":true}]`.
To match the opening fields and picture repeat those expectations and use `{"sameAs":0}`.
To check an ending panel, use `{"nonblank":true,"region":[32,56,96,16],"minimum":12}`.
Add `"changedFrom":0` to also require 12 changed pixels since step zero.
For exact two-color shapes add `mask` with one binary string per row (up to eight). For example, `{"nonblank":true,"region":[40,56,3,3],"mask":["010","101","111"]}` expects the same color at every 1 and a second color at every 0.
