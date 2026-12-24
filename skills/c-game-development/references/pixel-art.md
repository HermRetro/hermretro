# Optional pixel_art

For rooms, motion, HUD text and resource counts jump to [rooms and animation](#rooms-and-animation).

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

## Rooms and animation

`chromatic_component_add {"names":["kit:tilemaps","kit:art_preview"]}` also copies `pixel_art`.
Take only the parts you need. The Python stays in the game project. Only exported data costs ROM space.

```python
from art.gbart import blank, grid
from art.gbmap import Room
from art.gbpreview import animation, budget, scene, sheet
from art.gbexport import png

colors = [(12,12,32), (48,85,98), (243,168,93), (255,254,202)]
stone = grid(["11111110", "10000000", "00000000", "00000000"] * 2)
room = Room(20, 18, {"air":blank(8,8), "rock":stone}, "air",
            motifs={"arch":[["rock"]*3, ["rock",None,"rock"]]})
ops = [{"fill":"rock", "area":[0,16,20,2]}, {"collision":1, "area":[0,16,20,2]},
       {"stamp":"arch", "at":[4,14]}, {"place":"rock", "at":[10,15]}]
print(room.apply(ops, dry_run=True))
room.apply(ops)
png("art/walls.png", *room.render([colors], overlay=True))

frames = [grid(["........"]*y + ["...2....", "..232...", "...2...."] + ["........"]*(5-y))
          for y in (1, 2, 3, 2)]
png("art/poses.png", sheet(frames), colors, scale=4)
actors = [("spark", 40, 120, frames[0], 0)]
print(budget(actors, room=room))
png("art/scene.png", *scene(room.render([colors]), actors, [colors]))
source = room.export("cave") + animation("spark", frames, [6, 4, 6, 4])
```

- `Room` uses 8×8 cells. Each edit has one action plus `at:[x,y]` or `area:[x,y,w,h]`. Place at a point,
  fill a rectangle, stamp named rows at their top left. Holes (`None`) leave cells intact. Paint
  `{"palette":2,"at":[3,4]}` or set `collision` (your byte) on points or rectangles. Layers are independent.
  `room.protect(x,y,w,h)` reserves cells. A bad edit rejects the whole batch. Dry runs only report counts.
- `room.data(first=0)` returns bytes by key. `room.export("cave",first=0)` defines `cave_tiles` (identical patterns
  shared), `cave_map` (tile IDs), `cave_attrs` (palette slots) and `cave_collision` (row-major, like `room.collision`).
  Re-export together when layouts change. Load palettes separately. `compact(palettes)` in `art.gbpreview` returns
  distinct hardware palettes and old-to-new slots. Remap before painting. Preview quantized colors with
  `png("art/colors.png", *swatches(palettes))`. Use [asset batches](components.md) to publish generated
  source without replacing hand edits.
- `animation` defines `spark_tiles` (frame order) and `spark_ticks` (durations in updates). Pass `tall=True`
  for 8×16. With the C `animation` component, `clip=True` emits `spark_frames` and `spark_clip` instead
  of ticks. Use `loop=False` for a one-shot. Keep clips in accessible memory and load tiles separately.
- `sheet(grids,columns=4,gap=1)` works for frames or rooms sharing colors. `scene` layers (name, pixel x,
  pixel y, frame, palette slot) back to front, ignoring hardware priorities. `budget(actors,tall=False)`
  estimates full rectangles without tile sharing, including transparent and offscreen X slots.
  With `room=room,bg_first=0,sprite_first=0` it also checks overlapping tile IDs (inclusive) assuming
  contiguous sets in one bank under GBDK signed background addressing.
  Inspect the peak row and affected names. Confirm motion and sprite visibility on a real ROM.
- For a custom font, map characters including spaces to pixel grids. `dialogue(text,font,width,height)`
  in `art.gbpreview` reports pixel widths per line, zero-based wide lines and vertical overflow in pixels.
  `hud(image,x,y,text,font)` returns an annotated copy or rejects clipping. Both accept `spacing` between
  glyphs and `leading` between rows. Pad glyphs to their actual advances.

## Optional drawing helpers

`chromatic_component_add {"names":["kit:lettering","kit:illustration","kit:sprite_sheet"]}`
copies editable Python. Take any subset. No runtime code or built-in art style.

- `art.gbfont` has `glyphs({"A":[2,5,7,5,5]},width=3,ink=1,scale=1)` for custom bit rows.
  Start with `glyphs()` for 5×7 uppercase, digits, space and !?:-./ or use `glyphs({**HUD,"A":[14,17,31,17,17]})`.
  Use `text(font,"AA",gap=1)` with newlines or draw glyphs directly.
- `art.gbpaint` has `rect(dst,x,y,w,h,ink,fill=True)` and `disc(dst,x,y,radius,ink)`.
  Use `compose(w,h,[(sky,0,0,None),(hills,0,48,0)])` to layer grids with a transparent index or None.
  `background(pixels,palettes,slots,first=0)` returns tile data, map, attributes and palette bytes.
  Supply 1–8 four-color RGB8 palettes and one palette slot per tile in row order.
- `art.gbsheet.animation(poses,tall=True,first=0)` packs shared 8×16 objects and skips blank ones.
  Returns tile bytes and one list of (x,y,tile) per pose. Omit tall for 8×8.
  Set palettes, flips, anchors and timing in your own code.
