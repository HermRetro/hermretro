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

* `g.states` declares one normal integer field. Labels start at 0 in order. Set the initial
  label with `initial="grow"`. For existing saves, preserve numbers with a mapping such as
  `{"pick":0,"grow":1,"bloom":3}`. Use `battle.value("grow")` in Python or
  `HR_STATE_round_state_grow` in C. Use `battle.is_("grow")` as a condition and
  `battle.set("grow")` as an action. Checks can name the label or use its number.
* `g.controls` handles fresh presses in the events phase. The first eligible button listed
  wins. A pair gives a condition and an action. If all pressed actions are ineligible,
  nothing happens. Otherwise `after` runs once and the group consumes its pressed buttons
  until release. If a group gated by `battle.is_(...)` changes that state, it consumes all
  new presses so they cannot trigger the next state. Set `consume=False` to pass them on.
  Separate groups for simultaneous actions, such as steering and firing.
* Use `a`, `b`, `start`, `select`, `left`, `right`, `up` and `down`.
  For continuous input use `g.on("held & J_A","++power")`. Use `released` for release.
  Use `phase="update"` to handle input before movement. Pause and modal menus run first.
  With a player, Start resets the game unless you pass `restart=False` to `g.player`.
  Check conversion warnings for button conflicts.
* For a handoff, the summary shows named values and control groups in declaration order.
  Within a group `priority` is the order of evaluation. `guarded` lists conditional actions.
  Plain `g.on` press handlers can all run. Read the source for compound conditions,
  custom C and plugin input. The summary describes the last conversion.
