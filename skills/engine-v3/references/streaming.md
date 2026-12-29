# Stream artwork into VRAM

Native code can queue `hr_transfer(first,count,data,sprites)` with banked constant data. Keep data valid until
`uploads` reaches zero. Four jobs fit at once, four tiles per frame. `upload_peak`, `upload_wait` and
`upload_rejected` count peak jobs, frames with unfinished jobs and refusals. A refusal returns 0 and sets
overflow bit 1. `uploaded` counts tiles sent in the last frame.

## Stream native artwork

Import `encode_tiles`, `decode_tiles`, `encode_palette` and `preview_tiles` from `hermretro`.
Give indexed rows or an image with `colors=`. Pieces are 8×8, left to right then down.
Use `height=16` for paired sprite tiles. `decode_tiles(data,columns=2)` gives digit rows.
`preview_tiles(data,colors,columns=2,sprite=True)` returns a native-size image with transparent
color zero. `encode_palette(colors)` gives eight cartridge bytes.

```python
from hermretro import encode_tiles
rows=["01233210"]*8
g.data("ribbon", encode_tiles(rows), check_tiles=rows)
```

For custom packers `check_tiles` names the first mismatch. Omit it for raw tables.

For custom frames or large tilesets, put packed bytes in a [banked table](plugin-api.md#banked-tables).
The `tile_stream` plugin activates on use. No staging buffer is needed.

```python
g.data("foil",bytes([85,170])*16)
g.on("pressed & J_A",g.upload("foil",first=32,count=2))
g.data("patch",[32,33,33,32])
g.on("pressed & J_B",g.upload_map("patch",4,6,2,2))
```

* `g.upload` enqueues whole 16-byte Game Boy tiles. Choose VRAM slots outside active artwork.
  Use `sprites=True` for sprite patterns, `bank=1` for the second color bank or `immediate=True`
  to load synchronously. Crossing a page takes two queue slots or the entire request fails.
  For deferred uploads wait for `uploads == 0` before showing the new tiles.
* `g.upload_map` immediately writes a rectangle of tile IDs, row by row. Use `window=True` for the
  window or `attributes=True` for color attributes. The rectangle must fit a 32×32 hardware map.
  A streamed room may repaint it. Use terrain for persistent room edits.
* Both accept a byte `offset` or a C expression like `"frame*256UL"`. Native plugins can require
  `tile_stream` and call `hr_load_tiles` or `hr_load_map`. Invalid requests set overflow bit 1.
  Check `late` for large immediate writes.

## Replace a shared tile

```python
from hermretro import Game, encode_tiles
g=Game(ripple=0)
g.terrain("~",["12121212"]*8)
g.room("pond",["."*20]*8+["~"*20]*10)
g.data("water",encode_tiles(["2222222233333333"]*8))
g.controls(a=g.replace_tile("water",0,8,frames=2,cursor="ripple"))
g.check("step","a:4",ripple=1)
g.build()
```

Choose a world cell in 8px tiles and a source pattern with `index=`.
Every use of the same VRAM slot changes. Terrain, palettes and collision stay in place.
Use `size=16,columns=8` for a 2×2 block from a sheet eight tiles wide.
A sequence advances the cursor field and wraps to the first pattern.
Reapply changes when room art reloads. For just one cell use `hr_put`.

## Change colors

```python
from hermretro import Game
g=Game(sunset=0)
g.palette("sea","101428 2277bb 57dddd ffffff",independent=True)
g.terrain("W",["12121212"]*8,colors="sea")
g.room("bay",["W"*20]*18)
g.controls(a=g.recolor("sea","161327 854870 ffaa77 eeeeff")+";sunset=1",b=g.recolor("sea")+";sunset=0")
g.test("tide","-:12").expect(sunset=0).then("a:6 -:10",sunset=1).prove(
    "a",field="sunset",region=(0,0,80,80),minimum=6000
).then("b:6 -:10",sunset=0,overflow=0).same_as()
g.build()
```

Use `sprite=True` for object colors. By default equal palettes share a slot.
Choose `independent=True` before drawing to let just one change. A later lighting ramp
can replace the colors, so check both together on the cartridge.
