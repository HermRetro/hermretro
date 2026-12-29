# Sprites and tiles

160×144 pixels, 20×18 tiles. Eight background palettes including HUD, eight sprite palettes. Four colors each. In sprites 0 and dots are transparent.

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

On a painted background, `markers` labels cells. `materials` sets collisions without repainting them.

Use rows, space-separated pixels or an [RGBA PNG](images.md). A sprite fits 64×64 pixels. Put larger scenery on the background. Set `sprite_height=8` or 16 per game. `g.draw("moth","x","y")` takes screen pixels or C expressions. Check the silhouette against scenery on the ROM. Set [monochrome contrast](devices.md) with `g.shades` on dual-mode or DMG builds.

[Stamps, tile collisions and palettes](canvas.md) · [Poses](animation.md) · [Effects](effects.md) · [Limits](diagnostics.md)
