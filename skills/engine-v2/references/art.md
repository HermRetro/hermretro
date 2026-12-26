# Paint at native resolution

The converter runs on demand. Keep the inputs and helper modules in `assets/art/`. Edit `make.py`, then use `chromatic_project_script {"script":"assets/art/make.py"}`. Inspect `assets/preview.png`, `src/baked/art.h` and a real game frame. The preview combines fitted maps and enlarged sprite frames. The ROM adds lighting, scroll, HUD, sprite priority and the ten-object scanline limit.

## A painted room with collision

Use Pillow, a character grid, imported images or any combination. Each grid character covers 16×16 pixels. This example creates a floor, a ledge, a collectable with scenery behind it and a spawn marker. Give `scene` a picture whose size matches the entire grid.

```python
from PIL import Image
from kit import bricks, ground, rgb, rows, scene, write

grid = [
    "..........",
    "..........",
    "..........",
    "..........",
    "......*...",
    ".....===..",
    "..........",
    ".H........",
    "##########",
]
sky = Image.new("RGB", (160, 144), rgb("404088"))
stone = bricks(16, 16, ["201838", "403068", "604878", "c88890"])
ground(sky, grid, "#=", stone)
gem = Image.new("RGBA", (16, 16))
gem.paste(rows(".o. o#o .o.", {"o": "ffe858", "#": "ffffff"}), (6, 6))
scene("ridge", sky, grid, kinds={"#":"SOLID", "=":"LEDGE", "*":"GEM"},
      things={"*":gem}, spots="H")
write()
```

In C, load `scene(&ridge)`. Check `at(x,y) & GEM` and remove the item with `block_clear(x>>4,y>>4)`. `ridge.spots` contains character, column and row triples ending in a zero byte. Keep data-driven encounters distinct by varying their positions, timing or rules. For an arch in front of the player use a transparent overlay in `things` and include its character in `front`. Colour zero lets the player show through. For special blocks, pass `extra={"OPEN": (image, "")}` and call `block_put(column,row,OPEN)`. Keep extra IDs in the same order in each scene.

## Budgets and detail

* Each scene can use 416 distinct 8×8 patterns, seven palettes of four colours, 254 distinct blocks and six custom collision flags beyond SOLID and LEDGE. Use at most 254 columns and 128 rows with `(width+1)*height <= 3840`. Wide scenes and small interiors can share a game.
* Repeating motifs, flipped tiles and large flat shapes leave room for detailed landmarks. The converter reports reductions. Check the result for lost outlines and illegible lettering. Keep crucial details within four colours per tile. `reserve(tiles=4,palettes=1)` before all scenes leaves space for animated water or light. Use the generated `FREE_TILE`, `FREE_AT` and `FREE_PALETTE`.
* Try `ramp`, `tones`, `bricks`, `stones`, `ground` and `noise` from `kit`. For lettering try `logo` on a scene or `icon` to replace one HUD glyph. Edit `font.py` or `kit.text_colors` for the game's voice. Use an explicit seed for procedural details.
* Add `sprite("pilot", run=[a,b,c], idle=d)` before `write()`. Each picture is at most 40×40 with transparent pixels. Use `spr(pose(pilot_run,tick,5),x,y,0)`. Fit a strong silhouette first. Try a held pose, anticipation, fast contact and a longer recovery. Let clothing lag behind a turn. `rows`, `outline` and `step` are editable helpers.
* For crowded rows, use `sprite_flat("pilot", run=[a,b,c], idle=d)` in place of `sprite`. It fits three opaque colours across all poses and uses at most one object per 8×16 cell. Check the silhouette and replay the crowd.
* All poses of a character share at most six opaque colours. More than three can cost two layers. Each nonempty 8×16 piece costs one hardware object per layer. Keep within 40 on screen, ten per line, 128 unique pieces and eight sprite palettes at once. Declare common sprites first. After `sprite_set("cave")`, subsequent characters belong to a swappable set. Load it with `sprite_set(&set_cave)` before drawing them.

Keep `write()` last. The converter owns generated C under `src/baked/`. If replacing all drawings, change the code that still refers to the starter's symbols in the same edit. To drop the converter entirely, replace those references and remove its inputs and generated folder together.
