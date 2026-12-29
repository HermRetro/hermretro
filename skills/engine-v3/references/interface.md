# HUD and menus

```python
from hermretro import Game
g=Game(gems=2,sound=1)
g.player(at=(12,64),health=3)
g.hud("GEMS {gems}/3")
g.ui.hearts(3,row=1)
g.menu("options",{"On":"sound=1","Off":"sound=0"},title="Sound",button="start")
g.test("mute","start:8 -:6").expect(dialogue="options",choice="On").then("down:4 -:6 a:10",sound=0,dialogue=0)
g.build()
```

* A HUD row fits 20 cells and hides eight pixels of play. Switch labels with `when="won"`. Use `g.ui.meter("fuel",100,row=1,width=12)` for bars.
* `{score:d}` grows with the value. `{score:04}` keeps four digits with leading zeros. A minus sign takes one space. `{score:4}` reserves four columns and flags overflow (64). Default width fits the initial value. Use `{ticks:timer}` or `{ticks:clock}` for time.
* A confirms. B cancels when enabled. Check original labels even after translation.
* `g.menu("route",["Dock","Tower"],result="picked",button="b")` sets picked to 1 or 2 and clears it on cancel. Handle it once with `g.on("picked","visit(picked); picked=0")`. Choice actions and `on_close` can also call private [helpers](native.md) directly.

[Dialogue and settings](screens.md#dialogue-options)
