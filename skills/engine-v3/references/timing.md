# Timing and damage

```python
from hermretro import Game
g=Game(taps=0)
g.room("dock",["#@..*.....D.......#"])
g.player(at="@",health=4)
g.pickup("charge",at="*")
g.door("gate",at="D",requires={"charge":1})
g.controls(a="++taps")
g.test("reachGate","right:90").until(charge=1).then("right:90").until(won=1)
g.response("button","a","taps",within=6,offsets=8)
g.milestones("order","a:3 right:100",(1,6,{"taps":1}),(7,20,{"charge":1}),
             (26,48,{"won":1}),presses={"a":1},screen=True)
g.timing("reach","right:$run -:5",vary={"run":[2,8,32,64,90]},expect={"charge":1},minimum=3)
g.measure("cross","right:100",observe={"event":"charge"},expect={"won":1},
          max_gap=95,max_damage=0,max_late=0)
g.build()
```

## Stop at a change

`.until(...)` ends a step on the first video frame when all its fields become true together.
The input gives a maximum. A condition already true must become false and true again.
Use `.expect(...)` for an existing state or an exact duration. Up to four resolved fields,
without `sync=True`. The result lists `reached` times. Button comparisons and recording
replay the same input lengths. Allow a few neutral frames for release and drawing.

* Response compares a press with neutral. Timing varies one delay up to 32 increasing counts. Zero skips the input. Check the longest passing run and first miss.
* Milestones require changes in order. Give up to eight (first, last, fields) windows in video frames from 1 after optional setup. Combine simultaneous changes. A state already true must clear and return. Presses count taps delivered to gameplay after locks and buffering, using one field per button. Screen shows the frame before and at failure.
* Measure tracks camera, health, checkpoints, late updates, overflow and landing x. Gap includes both ends. Use `enemy="guard"` for alert to damage or `observe={"attack":"fired"}`. Set `room="pier"` once for enemy and expected actors.
* Twelve distinct fields include expectations. Disable unused roles with None. Use a fixed or solved route for delivery.

[Cold boots](saves.md) · [Debug frames](diagnostics.md)
