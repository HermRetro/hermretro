# Sprites and tiles

160×144 pixels, 20×18 tiles. Eight background palettes including HUD, eight sprite palettes. Four colors each. In sprites `0` and `.` mean transparent.

Check `g.art.palette_budget([gold, ice], sprite=True)` before adding poses. Pass palette names or color sets. `first_overflow` indexes the first excess set from zero. Omit `sprite` for backgrounds.

```python
from hermretro import Game
g=Game()
c=g.canvas(160,144,"171830 374875 ec8d56 ffefad")
c.rect(0,88,160,56,1).text(80,96,"PIER",align="center")
rows=["."*20]*11 + ["#"*20]*7
g.background("bay",c,markers=rows,materials={"#":"solid"})
g.sprite("moth","1......1 21.33.12 23133132 22333322 .213312. ..1331.. .1.33.1. ...11...")
g.player(at=(64,64),sprite="moth")
g.check("pier","down:20",hero={"y":80},overflow=0,screen=True)
g.build()
```

`markers` labels painted cells. `materials` adds collision. Check silhouettes on ROM.

* Use rows, spaced pixels or [RGBA PNG](images.md). Put scenery on the background.
* Sprites share 40 OAM pieces, 10 per scanline. A full 80×64 canvas takes all 40 at `sprite_height=16`. Default height is 8.
* GBC-only games fit 256 sprite tiles across both VRAM banks. Dual-mode and DMG fit 128. Set [contrast](devices.md) with `g.shades`.
* `g.draw("moth","x","y")` takes pixels or C expressions.

[Stamps and palettes](canvas.md) · [Poses](animation.md) · [Effects](effects.md) · [Limits](diagnostics.md)
