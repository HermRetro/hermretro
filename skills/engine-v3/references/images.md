# Import pictures and illustrations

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
