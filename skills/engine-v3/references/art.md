# Sprites and tiles

`g.sprite("moth","1......1 21.33.12 23133132 22333322 .213312. ..1331.. .1.33.1. ...11...", "10182e 346483 79ccad ffe7aa")` defines a pose. Give rows separated by spaces, an array of rows or an RGBA PNG path. Pixel zero or a dot is transparent in sprites. Each other digit selects one of three colors. Give a palette a reusable name with g.palette(name, colors). PNGs map to the nearest available colors. Check the result on the ROM.

`g.draw("moth","hrp_drift_x","hrp_drift_y")` draws it at a screen position. Use integer coordinates or short C expressions. Pass S_FLIPX or S_FLIPY as a C expression for the optional flip argument. Native code uses hr_draw(POSE_moth,x,y,0). Select sprite_height=8 or 16 once per game. Empty pieces disappear, mirrored and repeated pieces share patterns. Use g.tile(name, rows, colors) for one 8 by 8 tile.

Call `g.paint("stone",3,4)` to display a previously defined tile at map cell (3,4).
It uses `hr_cell(3,4,TILE_stone,PAL_stone)`. Prefer terrain for whole rooms or collision changes.
For custom overlays use `g.native("draw_garden();", phase="render")` after the world draws.
An update-phase drawing can disappear under the room's first frame. Keep simulation in update
so a paused display can redraw without advancing the game.
`g.art.swap("blue","moth","091427 4967b1 83b3e8 dbffff")` shares sprite patterns across colors.

## Draw exact pixels and reuse scenery

```python
from hermretro import Game
g = Game("Harbor")
sign = g.canvas(48,16,"171830 374875 ec8d56 ffefad")
sign.rect(0,0,48,16,2,outline=True).text(24,4,"PIER",align="center",shadow=1)
wall = g.tiles(sign,material="solid")
coast = g.world.layout(20,18).stamp(7,4,wall).stamp(7,12,wall)
g.room("dock",coast)
g.player(at=(64,64))
g.check("sign","up:25",hero={"y":48},screen=True)
g.build()
```

Canvas coordinates are pixels. Draw with `rect(x,y,w,h,index)`, `line(x,y,x2,y2,index)`,
or `stamp(x,y,".33. 3223")`. The dot leaves the old pixel alone. Zero paints index zero.
Use `flip_x=True` or `flip_y=True` to mirror stamps. Text uses the game font and custom
glyphs. For a full scene use `c=g.canvas()`, set palette bands with
`c.palette("sky",y=0,height=48)`, then `g.background("bay",c,markers=rows)`.
Palettes start and end on tile boundaries. An indexed canvas keeps its exact pixel indices.
For sprites give `g.sprite` the canvas's `rows` and a sprite palette.

Map coordinates are tiles. `g.tiles(pixel_rows,colors,material)` also accepts index rows
such as `["12333321"]*8`. The result fits `layout.stamp` or `g.room`. Repeated patterns
share tile memory, including mirrors on color-only cartridges. Use multiples of 8 for maps.

## Import a picture

```python
r = g.background("yard", "assets/yard.png", markers=rows, materials={"#":"solid", "~":"water"},
                 protect="101820 ffff88", slots=4, proof="assets/yard-fit.png")
g.player(at="@")
```

Use a PNG or Pillow image with dimensions divisible by 8. The optional marker rows give one character per
tile. A 160×144 scene uses 20 columns and 18 rows. Markers can place actors independently of the art.
Name obstacles in `blocked` when calling `r.path`. Conversion tries to reuse tile patterns and
mirrors. The default palette count uses remaining slots. A compatible game uses one palette per picture.
To replace picture cells with named tiles, include `terrain="~e"` with `markers=rows`.
Only ~ and e then use their own `g.terrain` graphics, animation and material. Covered
picture cells consume no tile slots. Other markers still use the image and materials.
Protect important ink across all palettes, up to four colors total. Try `dither=True` for gradients.
Compare the original on the left of the proof with the fitted image on the right. Check
`g.build()["artwork"]["yard"]` for tile cost, lost edges and maximum color error. Fine outlines and
hazard colors need a visual check too.

Use `poses=g.art.sheet("run","assets/run.png",width=16,height=16,colors="coat")` to slice a
uniform sprite sheet in reading order. Pass `frames=[2,5]` to load only `run_2` and `run_5`.
Use the returned names in a clip. Repeat a name in the clip to reuse that pose.

For a large sheet use `poses=g.art.sheet("run","assets/run.png",lazy=True)`.
Only indices you read in Python become poses. Use `poses[2]`, `poses[-1]` or a
slice like `poses[6:9]`. Repeated reads reuse the same pose. Native code can
use `POSE_run_2` after the recipe reads `poses[2]`.

## Full-screen color stills

```python
show = g.illustration("harbor", "assets/harbor.png", duration=180)
g.on("pressed & J_SELECT", show)
```

Use a 160×144 image and a GBC target. Each 8-pixel band gets four palettes. A, B or Start resumes sooner.
Omit duration to wait for input. The still takes over the LCD interrupt and pauses game updates.
For moving scenes, collisions or a compatible cartridge, use a background.

## Animated scenery

```python
g.animated_tile("lamp", [off, on], speed=8, when="powered")
g.terrain("L", "lamp", "solid")
```

Each frame is an 8×8 pattern. All lamps share one update and retain their collision. Choose up to four
animated tiles. The starting image can match a static tile without changing it.
Native code can queue `hr_transfer(first,count,data,sprites)` with banked constant data. Keep data valid until
`uploads` reaches zero. Four jobs fit at once, four tiles per frame. `upload_peak`, `upload_wait` and
`upload_rejected` count peak jobs, frames with unfinished jobs and refusals. A refusal returns 0 and sets
overflow bit 1. `uploaded` counts tiles sent in the last frame.

## Stream native artwork

For custom frames or large tilesets, put packed bytes in a [banked table](plugins.md#banked-tables).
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

## Weather, trails and light

```python
g.weather("rain",count=6,wind=-1,when="stage == ROOM_pier")
g.trail(when="dashing",interval=2,duration=6)
g.on("pressed & J_B", g.burst("sparks","hero.x","hero.y",count=4))
g.lighting.tint("dusk","321850",strength=5,scope="background")
g.on("pressed & J_SELECT",g.lighting.fade("dusk",every=3))
g.on("pressed & J_START",g.flash(duration=4))
```

Weather uses one sprite piece per drop. Try snow, dust, ash or clouds. Choose speed, wind, interval and
optional sprite or colors. Bursts also support smoke and explosion. Positions are world pixels.
`g.use("particles",slots=12)` resizes the shared burst and trail pool. Watch `particles`,
`particle_drops`, `weather_count`, `peak` and the emulator's per-line sprite report.

Color lighting accepts strength 1 through 8 and scope background, sprites or both. A fade takes eight
steps through the original palette, or use every=0 for an instant switch. Fade to "base" to restore
the original. For a repeating day use `g.lighting.cycle([("base",1200),("dusk",600)],every=8)`.
Flashes take precedence and the interrupted fade resumes afterwards.

## Moving backdrop bands

```python
g.terrain("c", clouds, colors="sky")
g.band(0, ["c...", ".c.."], parallax=4, drift=1, every=8)
g.band(96, ["c...", ".c.."], parallax=4, reflect=True, wave=3)
```

Give the starting screen y in multiples of 8 and non-overlapping rows of 1, 2, 4, 8, 16 or 32
terrain symbols. A band draws scenery in place of the map on those rows. It leaves collision alone.
Use parallax 0 for fixed, 1 for camera speed, or 2, 4, 8, 16 for slower scrolling. Drift adds pixels every
interval. Reflect mirrors the supplied scenery vertically. Wave varies its horizontal offset by up to eight
pixels for water or heat. A false `when` restores the underlying world. The HUD and bands share 32
tile rows. Color bands and full-screen stills each need the LCD interrupt, so choose one per game.
