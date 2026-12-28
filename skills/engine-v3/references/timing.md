# Measure the cartridge

```python
from hermretro import Game
g=Game(taps=0)
g.room("dock", ["#@..*.....D.......#"])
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

* Response compares each button press with neutral from the same state. Use a changing game field.
* Timing reports successful frame counts, the longest run of adjacent tested cases and the first miss. Use one increasing list of up to 32 delays. Zero skips that input.
* Measure watches the player's origin against the camera, health losses, checkpoints, landings, late updates and overflow. A landing interval checks the x coordinate on each landing. Use `enemy="guard"` for alert to first health loss, or map an attack signal with `observe={"attack":"fired"}`.
* In multi-room games, set `room="pier"` once. Both `enemy="watch"` and `expect={"actors":{"watch":{"x":64}}}` use that room.
* Map your own meaningful event counter with `observe={"event":"switches"}` and set `max_gap=90` for the longest quiet stretch including both ends. These measurements are design signals. They do not determine whether the game is fun. Up to twelve distinct fields including `expect`. Set an unused observation to None to make room.
* In a game with [saves](saves.md), `g.reboot("remember","a:30 -:40",expect={"score":99})` plays the save path, copies cartridge RAM and powers on from scratch. Set `after="start:10 -:40"` for manual load or `corrupt=0` to invert one byte on the copy.

Use a fixed route or a solved goal for delivery recordings. Experiments run on separate copies.
