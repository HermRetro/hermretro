# Color models and Super Game Boy

* `Game()` builds Color-only. `Game(target="compatible")` runs in color or grayscale. Both write `build/game.gbc`.
* `Game(target="dmg")` writes a monochrome `build/game.gb`. Check `late` during the busiest scene at single speed.
* Set monochrome contrast with `g.shades(background="0123",sprites="0013",alternate="0023")`.
  Each digit maps a source index to white (0) through black (3). Sprite index 0 stays transparent.
  Use `g.sprite(...,dmg=1)` for the alternate row. Fades restore all three. Color hardware uses RGB palettes in color mode.
* `HR_CGB` means color registers are enabled. `HR_GBA` also requires Advance hardware. Both are false in monochrome mode.

```python
from hermretro import Game
g=Game(target="compatible",system=0,lit=0)
sky="ffffff 77bbff 3355aa 111122"
light="ffffff ffd544 884422 111122"
g.background("dock",g.canvas(160,144,sky).rect(0,0,160,144,1))
g.sgb.style("dock",sky,light,areas=[(0,0,20,2,1)])
mark=g.sgb.area(8,8,4,2,1)
g.sgb.border(["1"*256]*224,palettes="233355")
g.on("1","system=hr_sgb ? 4 : HR_GBA ? 3 : HR_CGB ? 2 : 1",phase="init")
g.controls(a=mark+"; lit=1")
g.check("tap","a:4 -:12",lit=1,system=2)
g.build()
```

* SGB features beyond pad 1 enable detection. Use `g.sgb.detect()` alone for the condition `hr_sgb`. Other models skip SGB transfers. Playtests boot according to the header.
* Read a second SGB controller with `g.on(g.sgb.pad(2,"pressed")+" & J_A","++hits")`.
  Use `held`, `pressed` or `released`. Pad 1 reads ordinary input. Requesting pad 2, 3 or 4
  enables a two- or four-player adapter on a compatible build. Check `hr_pad_count` for the
  detected count. Handhelds return zero for additional pads. Use [link](peripherals.md) for two handhelds.
* A style supplies 1–4 palettes in shade order. Share color zero. Areas use (x, y, width, height, palette) in 8-pixel cells, zero-based. Later rectangles win. The first style loads at boot. Use a returned style action to replace the palettes and reset all areas. Transfers take several frames on SGB. Use them at transitions.
* Use `g.sgb.recolor(1,light)` to change one palette without clearing the regions. The first style supplies the starting colors for each pair. `g.sgb.region(4,5,8,6,fill=1,border=2,outside=3)` sets three areas in one transfer. Omit parts to keep them unchanged.
* One 256×224 border PNG can use three banks of 15 visible colors. The center 160×144 is cut out. Transparent pixels and the center use index zero. An indexed drawing uses one palette and digits 1–f, with dots for empty pixels. Reuse shapes to stay within 256 tiles including the blank. Flipped tiles share storage.

[Link, infrared and printer](peripherals.md)
