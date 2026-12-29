# ROM checks

```python
from hermretro import Game
g=Game()
g.player(at=(16,56))
g.pickup("key",at=(48,56))
g.door("gate",at=(88,56),requires={"key":1})
g.test("leave","right:20",screen=[0,1]).expect(key=1,actors={"key":{"alive":False}}).then(
    "right:35",won=1,lost=0,overflow=0)
g.check("wait","-:90",key=0,won=0)
g.build()
```

* `right+a:4 -:8` holds both for four video frames then releases for eight. `screen=True` captures the end. Choose up to two steps from zero. A failure includes its frame.
* For exact ticks from the first draw use `sync=True`. Ticks include pauses. `updates` counts simulation.
  With `screen=True`, a miss shows the last passing checkpoint and the failing one. The display
  can lag logic. Wait for the draw before checking pixels. Read `lastPassed`, `input` and `hint` before editing.
* Use 1–8 fields per step, counting each actor property. `room="dock"` scopes named actors. Duplicates need selectors like `{"actors[2].enabled":0}`. Up to 32 checks share 14,400 frames. Name each with a distinct ASCII identifier like `first_run` (letter first, 32 characters max).
* Each check boots afresh. `success` covers compilation. Check `verification` for gameplay and replay the first failure. Winning doors add a 300-frame idle check.
* Append `.prove("a",region=(32,56,8,8),audio=True)` to compare with no A. Use `.same_as(0)` to check a reset. [Examples](replay.md#prove-an-interaction)

[Goals, idle rules and replay](replay.md) · [Vary the wait before a jump or distraction](timing.md) · [Hitboxes and limits](diagnostics.md) · [Bare C](bare.md)
