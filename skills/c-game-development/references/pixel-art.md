# Optional pixel_art

For custom art scripts, `chromatic_component_add {"names":["pixel_art"]}` copies three editable Python modules into art/.
Use any subset, modify them, or keep your own pipeline. Existing PNGs can also go through
[graphics_to_c](art.md). No Pillow or runtime library needed.

Write your own generator, e.g. scratch/draw.py. Run `chromatic_project_script {"script":"scratch/draw.py"}`.
It starts at the project root. Choose fresh output names to preserve hand edits.

```python
from pathlib import Path
from art.gbart import blank, grid, blit, line
from art.gbtiles import tiles, tilemap, palette
from art.gbexport import png, c_array

colors = [(8, 12, 24), (85, 70, 150), (240, 128, 70), (255, 240, 170)]
star = grid([".3.", "323", ".3."])
image = blank(16, 16)
line(image, 0, 15, 10, 5, 1)
blit(image, star, 9, 4, transparent=0)
png("art/star.png", image, colors, scale=4)
data = tiles(image, tall=True)
Path("src/star.c").write_text(c_array("star_tiles", data) + c_array("star_rgb", palette(colors)))
print(len(data) // 16, "tiles")
```

- Grids are rows of indices, origin top left. `grid(rows, key)` accepts a character dictionary.
  `blank(w,h,ink=0)`, `blit(dst,src,x,y,transparent=None,flip_x=False,flip_y=False)` and
  `line(dst,x,y,x2,y2,ink)` use integers. Drawing clips at edges. PNG previews are opaque RGB8.
- `tiles(image)` gives row-major 8×8 2bpp bytes, 16 bytes per tile. For 8×16 sprites use
  `tall=True`, start on an even tile ID. Pairs are top then bottom, left to right. Index 0 is transparent on sprites.
- `data, ids = tilemap(image, first=0)` deduplicates identical background tiles and offsets IDs.
  Supply attributes separately. Split large maps or banks. `palette(colors)` converts four RGB8 triples
  to eight little-endian GBC bytes. `c_array(name,data)` returns a C definition. Choose banks and headers yourself.
- [GBC on Chromatic](cartridge.md) has a 160×144 view, 8 palettes each for BG and objects,
  40 objects total and 10 per scanline. Budget the busiest row including offscreen X and effects.
  Watch shared BG/object slots 128–255 per bank. Load large sets with LCD off, stream changes within VBlank.
  Check the actual ROM at gameplay speed for flicker, missing objects and missed input.
