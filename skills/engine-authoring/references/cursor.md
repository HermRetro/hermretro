# Grid selection

```python
from hermretro import Game
g=Game("Signals",lit=0)
g.sprite("dot",".1. 131 .1.")
g.sprite("ray","..2.. .232. 23332 .232. ..2..")
g.sprite("hand","1.....1 ....... ....... ....... ....... ....... 1.....1")
g.cursor("pick",3,2,sprite="hand",at=(57,57),step=20)
g.controls(a="lit^=1<<pick",start="lit=pick=0")
for i in range(6):
    x,y=60+i%3*20,60+i//3*20
    g.draw("dot",x,y,when=f"!(lit & {1<<i})")
    g.draw("ray",x-1,y-1,when=f"lit & {1<<i}")
g.hud("A LIGHT  START RESET")
g.test("tap","right:30").expect(pick=1).then("a:15",lit=2).prove("a",field="lit")
g.check("bounds","left:12 up:12 a:8 start:6",pick=0,lit=0)
g.build()
```

The new field counts from zero across rows. For a four-column board use `pick%4` for column and `pick/4` for row. Keep assignments inside the grid. Use `start=3` for the fourth cell.

Each new press selects once. The first valid direction wins in left, right, up, down order. Blocked directions pass through. Use `wrap=True` to loop within a row or column. A single row leaves vertical presses free.

`when="open"` gates input and drawing. `after="++turns"` runs only on movement. Supply a screen position and pixel spacing such as `step=(16,24)` or omit the sprite to draw your own selection. Bind actions after the cursor to use the new cell on simultaneous presses.

[Controls](controls.md) · [Undo](turns.md)
