# Timing and damage

```python
from hermretro import Game
g=Game(taps=0)
g.room("dock",["#@..*.....D.......#"])
g.player(at="@",health=4)
g.pickup("charge",at="*")
g.door("gate",at="D",requires={"charge":1})
g.controls(a="++taps")
g.response("button","a","taps",within=6,offsets=8)
g.timing("reach","right:$run -:5",vary={"run":[2,8,32,64,90]},expect={"charge":1},minimum=3)
g.measure("cross","right:100",observe={"event":"charge"},expect={"won":1},
          max_gap=95,max_damage=0,max_late=0)
g.build()
```

* Response compares a press with neutral. Timing varies one delay up to 32 increasing counts. Zero skips the input. Check the longest passing run and first miss.
* Measure tracks camera, health, checkpoints, late updates, overflow and landing x. Gap includes both ends. Use `enemy="guard"` for alert to damage or `observe={"attack":"fired"}`. Set `room="pier"` once for enemy and expected actors.
* Twelve distinct fields include expectations. Disable unused roles with None. Use a fixed or solved route for delivery.

[Cold boots](saves.md) · [Debug frames](diagnostics.md)
