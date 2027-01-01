# Sprites and tiles

160×144, 20×18 tiles. Eight palettes each for backgrounds (including HUD) and sprites. Four colors per palette. Sprite `0` and `.` are transparent. Check slots with `g.art.palette_budget(["ffd350","b8eaff"],sprite=True)`.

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

`markers` locates cells. `materials` adds collision. Check silhouettes on ROM.

* Rows, spaced pixels or [RGBA PNG](images.md). `g.draw("moth","x","y")` accepts C expressions.
* 40 OAM pieces, 10 per scanline. Full 80×64 uses 40 at `sprite_height=16` (default 8).
* GBC fits 256 sprite tiles across two banks. DMG and dual fit 128. Use [g.shades](devices.md) for contrast.

[Palettes](canvas.md) · [Poses](animation.md) · [Effects](effects.md) · [Limits](diagnostics.md)
