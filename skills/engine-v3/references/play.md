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

* `right+a:4 -:8` holds both for four video frames then releases for eight. `screen=True` captures the end. Or pick two steps, starting at zero.
* `sync=True` counts ticks from first draw, including pauses. `updates` counts simulation. With `screen=True` a miss shows the last pass and first failure. Check `lastPassed`, `input` and `hint`. Pixels can lag logic by a draw.
* Use 1–8 fields per step. Count actor properties separately. Scope actors with `room="dock"`. For duplicates use `{"actors[2].enabled":0}`. Up to 32 checks share 14,400 frames. Use unique ASCII identifiers (letter first, 32 characters max).
* Each check boots afresh. `success` covers compilation. Read `verification` for gameplay. Winning doors add a 300-frame idle check.
* Append `.prove("a",region=(32,56,8,8))` to compare with no A. Add `audio=True` on video-frame routes. Use `.same_as(0)` to check a reset. [Examples](replay.md#prove-an-interaction)

[Goals, idle rules and replay](replay.md) · [Vary the wait before a jump or distraction](timing.md) · [Hitboxes and limits](diagnostics.md) · [Bare C](bare.md)
