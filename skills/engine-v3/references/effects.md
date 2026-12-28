# Scenery in motion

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
