# Runtime goals and proofs

```python
g.player(at=(8,48))
g.pickup("gem",at=(40,48))
g.goal("reach",["right:8","up:8"],{"gem":1},depth=4,screen=True)
```

Use up to twelve moves and depth 1–32. A goal reserves 3,600 frames plus `setup`. Search tries a prior solution first. Verify the actual result and keep useful inputs as a fixed check.

* Probe inventory with `inventory={"cell":1}`, a menu with `dialogue="shop",choice="Buy"` (original label), a room with `room="dock"`.
* `g.idle("won",frames=600,policy="require")` tests passive success. Choose `"allow"` for either outcome or `"forbid"` for no winning frames.

## Prove an interaction

```python
from hermretro import Game
g=Game(lit=0)
g.sprite("lamp",["33333333"]*8,"000000 11aaee 0055dd ffea44")
g.draw("lamp",32,56,when="lit")
click=g.sfx("click","12>3 8 v8-1")
g.controls(a="lit=1;"+click,b="lit=0")
g.test("toggle","-:12").expect(lit=0).then("a:3 -:15",lit=1).prove(
    "a",field="lit",region=(32,56,8,8),minimum=64,audio=True).then(
    "b:4 -:8",lit=0).same_as(0)
g.build()
```

* `prove` replays from boot through this step, removing the chosen button only here. One expected field must change. Name it with `field=`. Both runs count toward the frame budget. With `sync=True` they stop at the same logic tick.
* `region=(x,y,width,height)` requires at least `minimum` changed pixels at step end. Crop tightly and allow time to draw. On video-frame routes `audio=True` requires changing stereo audio and a different mix from the control. Music also counts.
* After drawing a panel append `.nonblank((32,56,96,16),minimum=12,changed_from=0)`. Inside the border 12 pixels must differ from the dominant color. Optional `changed_from=0` also requires 12 changed since step zero. The minimum defaults to 1 and must be below the crop's pixel count.
* `same_as(0)` rechecks step zero's fields and pixels. Pass `fields=False` to assert different values while comparing pictures. Restrict `region`, mask motion with `ignore=[(x,y,w,h)]` or set a pixel `tolerance`. A miss shows both frames.
* Delivery recordings recheck frame numbers, measured pixels and audio on the passing ROM.

[Read results and replay](replay.md)
