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

* `right+a:4 -:8` holds both for four frames then releases for eight. `screen=True` captures the end or a miss and preceding pass. Use screen=0 for the first step or [0,2] for two. A fixed route fits 16 steps.
* `sync=True` counts ticks from first draw including pauses. `updates` counts simulation. Check `lastPassed`, `input` and `hint`. Pixels can lag a draw.
* Use 1–16 fields per fixed step. Count actor properties separately. Scope actors with `room="dock"`. For duplicates use `{"actors[2].enabled":0}`. Up to 32 checks share 14,400 frames. Use unique ASCII identifiers (letter first, 32 characters max).
* Each check boots afresh. `success` covers compilation. Read `verification` for gameplay. Winning doors add a 300-frame idle check.
* `.prove("up",field="gy")` compares the latest fixed step with no Up. Chain after `g.check`, `g.route` or a test step. Add `audio=True` on video-frame routes. Use `.same_as(0)` to check a reset. [Examples](proofs.md#prove-an-interaction)

[Goals and idle](proofs.md) · [Replay](replay.md) · [Timing](timing.md) · [Diagnostics](diagnostics.md) · [Bare C](bare.md)
