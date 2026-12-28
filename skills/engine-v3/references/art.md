# Sprites and tiles

A color screen is 160×144 pixels or 20×18 tiles. Use `Game(target="compatible")` to support monochrome too. Use four colors per tile or sprite. The default, scenery and HUD share eight background palettes. Sprites have eight more. In sprites index 0 and dots are transparent.

```python
from hermretro import Game
g = Game("Harbor")
sign = g.canvas(48,16,"171830 374875 ec8d56 ffefad")
sign.rect(0,0,48,16,2,outline=True).text(24,4,"PIER",align="center",shadow=1)
wall = g.tiles(sign,material="solid")
coast = g.world.layout(20,18).stamp(7,4,wall).stamp(7,12,wall)
g.room("dock",coast)
g.sprite("moth","1......1 21.33.12 23133132 22333322 .213312. ..1331.. .1.33.1. ...11...",
         "10182e 346483 79ccad ffe7aa")
g.player(at=(64,64),sprite="moth")
g.check("sign","up:25",hero={"y":48},screen=True)
g.build()
```

* **Sprites** — Pass space-separated rows, an array of rows, a canvas's `rows` or an RGBA PNG path. Set `sprite_height=8` or 16 once per game. Reuse ink with `g.palette(name,colors)`. `g.art.swap("blue","moth","091427 4967b1 83b3e8 dbffff")` reuses the same patterns.
* **Pixels** — `c=g.canvas()` fills a screen. Use `c.pixel(x,y,index)`, `c.line(x,y,x2,y2,index)` or `c.stamp(x,y,".33. 3223",flip_x=True)`. In stamps a dot preserves the old pixel, zero paints 0. Set bands on tile boundaries with `c.palette("sky",y=0,height=48)`. Use `g.background("bay",c,markers=rows)`.
* **Tiles** — `g.tile(name,rows,colors)` defines an 8×8 tile. `g.paint(name,3,4)` draws at map cell (3,4). `g.tiles` accepts indexed rows in multiples of eight. For collision use [terrain](worlds.md).
* **Overlays** — `g.draw("moth","x","y")` takes screen pixels or C expressions and an optional flip such as `"S_FLIPX"`. Draw native overlays in `phase="render"` with `hr_draw(POSE_moth,x,y,0)`. A paused game can redraw, so change state in update.

Check pose and background contrast on actual ROM frames. Watch a transition for missing pieces.

[Import a picture](images.md) · [Animate a sprite](combat.md#damage-and-animation) · [Animate scenery, light or weather](effects.md) · [Sprite limits](diagnostics.md#sprite-and-bank-budgets)
