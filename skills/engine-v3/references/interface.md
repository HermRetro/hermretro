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
* `{score:4}` reserves four columns including sign. Default width matches the initial value or one digit. An oversized value shows `#` and sets overflow bit 64. Use `{ticks:timer}` for minutes and seconds or `{ticks:clock}` for hundredths too.
* A confirms. B cancels when enabled. Check original labels even after translation.
* `g.menu("route",["Dock","Tower"],result="picked",button="b")` sets picked to 1 or 2 and clears it on cancel. Handle it once with `g.on("picked","visit(picked); picked=0")`. Choice actions and `on_close` can also call private [helpers](native.md) directly.

[Dialogue and settings](screens.md#dialogue-options)
