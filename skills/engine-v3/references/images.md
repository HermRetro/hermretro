# Import pictures and illustrations

## Import a picture

```python
r = g.background("yard", "assets/yard.png", markers=rows, materials={"#":"solid", "~":"water"},
                 protect="101820 ffff88", slots=4, proof="assets/yard-fit.png")
g.player(at="@")
```

Use an 8-pixel grid. A 160×144 picture takes 20×18 markers. Place actors independently.
Pass obstacles to `r.path` with `blocked`. Mirrored patterns share storage on color-only games.
Detailed pictures load per room automatically. Set `local=True` to reserve space for later
rooms or fonts. Shared tiles and local art together fit 512 patterns on GBC, 256 on compatible.
Use an indexed [canvas](canvas.md) above 262144 pixels. A compatible picture has one palette.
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

## Aseprite animation

Export one PNG and its JSON array or hash under `assets/`. Keep hash entries in export order.
Packed and trimmed frames retain their offsets on the original canvas. Turn off rotation.

```python
atlas = g.art.aseprite("bird", "assets/bird.json", colors="000000 346483 79ccad ffe7aa")
p = g.player(at=(24,64), sprite=atlas[0])
p.animation("idle", **atlas.clip("Idle"))
g.state(steps=0)
p.animation("run", **atlas.clip("Run"), events={1:"++steps"})
```

Read `atlas.tags` for exact names. `clip()` uses the entire timeline. Each call returns
`frames` and `speed` in playback order. Events use zero-based positions in that order.
Reverse and ping-pong tags reuse poses. The [animation](animation.md) controls repeats.
Use `loop=False` to play once or `then="idle"` to switch clips. Durations round to 60 ticks per second,
at least one tick per pose. Keep each hold within 4250 ms and each expanded clip within 64 frames.
Only accessed poses are packed. Pass `image="assets/bird.png"` if the PNG is elsewhere.
For an in-memory export pass the dictionary as `source` and a Pillow image as `image`.

## Layered sprites

Use `g.art.metasprite("cape",(12,8),[dict(x=4,pixels=badge,colors="gold"),dict(pixels=cloth,colors="sky")])`.
Each piece uses sprite pixels and a top-left offset. Put the front piece first. Transparent pixels reveal lower layers.
On a monochrome Game Boy, the leftmost hardware sprite wins overlaps. Set `dmg=1` for OBP1.
Set `behind=True` to hide ink under nonzero background colors. Both flags work on `g.sprite` too.
Each visible piece costs hardware sprites even when overlapping. Check the busiest row in the ROM.

## Full-screen color stills

```python
show = g.illustration("harbor", "assets/harbor.png", duration=180)
g.on("pressed & J_SELECT", show)
```

Use a 160×144 image and a GBC target. Each 8-pixel band gets four palettes. A, B or Start resumes sooner.
Omit duration to wait for input. The still takes over the LCD interrupt and pauses game updates.
For moving scenes, collisions or a compatible cartridge, use a background.
