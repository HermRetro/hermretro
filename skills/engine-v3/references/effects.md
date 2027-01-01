# Scenery in motion

## Animated scenery

```python
g.animated_tile("lamp", [off, on], speed=8, when="powered")
g.terrain("L", "lamp", "solid")
```

Each frame is an 8×8 pattern. All lamps share one update and retain their collision. Choose up to four
animated tiles. The starting image can match a static tile without changing it.
For large tilesets see [VRAM transfers](streaming.md).

## Weather, trails and light

```python
g.weather("rain",count=6,wind=-1,when="stage == ROOM_pier")
g.trail(when="dashing",interval=2,duration=6)
g.on("pressed & J_B", g.burst("sparks","hero.x","hero.y",count=4))
g.lighting.tint("dusk","321850",strength=5,scope="background")
g.on("pressed & J_SELECT",g.lighting.fade("dusk",every=3))
g.on("pressed & J_START",g.flash(duration=4))
```

* Each drop costs a sprite. Try snow, dust, ash or clouds. Set speed, interval, sprite or colors. Bursts also support smoke and explosion at world coordinates.
* `g.use("particles",slots=12)` sizes the burst and trail pool. Watch `particles`, `particle_drops`, `weather_count`, `peak` and sprites per scanline.
* Tint strength is 1–8 for background, sprites or both. Fade in eight steps, switch instantly with `every=0` or restore `"base"`. Try `g.lighting.cycle([("base",1200),("dusk",600)],every=8)`. A flash pauses the fade until it ends.

[Parallax, drift and reflections](bands.md)
