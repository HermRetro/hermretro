# HUD and menus

```python
from hermretro import Game
g=Game(gems=2,sound=1)
g.player(at=(12,64),health=3)
g.hud("GEMS {gems}/3")
g.ui.hearts(3,row=1)
g.test("score","-:16").expect(gems=2).reads("GEMS 2/3",row=16)
g.menu("options",{"On":"sound=1","Off":"sound=0"},title="Sound",button="start")
g.test("mute","start:8 -:6").expect(dialogue="options",choice="On").then("down:4 -:6 a:10",sound=0,dialogue=0)
g.build()
```

* Each HUD row covers 20 cells, eight pixels high. Try `when="won"` or `g.ui.meter("fuel",100,width=12)`.
* `reads` checks the two-color fixed font at screen tiles. One HUD row starts at 17, two at 16.
* Field width defaults to the initial value. `{score:d}` grows, `{score:04}` pads zeros, `{score:4}` reserves four cells including sign (overflow 64). Time uses `{ticks:timer}` or `{ticks:clock}`.
* A confirms. B can cancel. Test original choice labels after translation.
* `g.menu("route",["Dock","Tower"],result="picked",button="b")` sets 1 or 2 (cancel 0). Use `g.on("picked","visit(picked); picked=0")`. Choices and `on_close` can call [helpers](native.md).

[Dialogue and settings](screens.md#dialogue-options)
