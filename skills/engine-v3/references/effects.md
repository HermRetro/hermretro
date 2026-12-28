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
