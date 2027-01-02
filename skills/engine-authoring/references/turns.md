# Undo an action

```python
from hermretro import Game
g=Game("Switches",lamps=0,moves=0)
mark=g.undo("lamps","moves")
g.controls("!undone",a=f"{mark}; lamps^=5; ++moves",right=f"{mark}; lamps^=3; ++moves")
g.hud("BITS {lamps}   TURNS {moves:3}")
g.hud("A OR RIGHT   B UNDO",row=1)
g.test("turn","a:6 -:6 right:8 -:60").expect(lamps=6,moves=2).then(
    "b:5 -:3 b:5",lamps=5,moves=1,undo_depth=0)
g.build()
```

Record a move only after accepting its guard. `steps=4` keeps four moves. Select exactly the fields to restore. `!undone` gives undo priority over simultaneous presses.

[Controls](controls.md) · [Crate puzzles](puzzles.md)
