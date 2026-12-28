# States and button actions

```python
from hermretro import Game
g = Game("Dew", dew=0, charge=1, turns=0)
battle = g.states("round_state", "pick grow bloom")
g.controls(battle.is_("pick"), a=battle.set("grow"))
g.controls(battle.is_("grow"), b="++dew", a="dew+=2",
           select=("charge", "charge=0;dew+=3"), after="++turns")
g.on("dew>=4", battle.set("bloom"))
g.check("start", "a:10", round_state="grow", turns=0)
g.check("priority", "a:4 -:4 b+a:6", dew=1, turns=1)
g.check("flower", "a:4 -:4 select:6 -:4 b:6", round_state="bloom", turns=2)
g.build()
```

* `g.controls` tests fresh presses in events. The first eligible button wins. A pair means (condition, action). Only a valid action runs `after` and consumes the group's presses until release. State transitions consume all new presses. Use separate groups for simultaneous actions, `consume=False` to pass input on, or `phase="update"` before movement.
* Buttons are a, b, start, select, left, right, up, down. For continuous input use `g.on("held & J_A","++power")`. Use `released` for release. Pause and menus act first. With a player, Start resets unless `restart=False`.
* `g.states` assigns integers from zero. Choose `initial="grow"` or keep save IDs with `{"pick":0,"grow":1,"bloom":3}`. Check by label or number. Use `battle.value("grow")` in Python and `HR_STATE_round_state_grow` in C.
* The project summary lists controls, priority and guards from the last conversion. Read source for custom C or overlapping `g.on` handlers. Check conversion warnings for conflicts.
