# Buttons and named states

```python
from hermretro import Game
g=Game(ink=2,marks=0)
page=g.states("page", "shut open")
g.controls(page.is_("shut"),a=page.set("open"))
g.controls(page.is_("open"),b=("ink","--ink"),a="++ink",after="++marks")
g.check("open","a:6",page="open",marks=0)
g.check("priority","a:4 -:4 b+a:6",ink=1,marks=1)
g.build()
```

* First eligible press wins. A pair means (C condition, action). Only valid actions run `after`. A state change consumes new presses. Menus and pause act first.
* Bind a, b, start, select or directions. Use separate groups for simultaneous actions. `consume=False` passes presses on. `phase="update"` runs before movement instead of in events.
* For continuous input use `g.on("held & J_B","++marks")`. Add `edge="rise"` or `edge="fall"` to fire only when a condition becomes true or false. Use `released` for release. With a player, Start resets unless `restart=False`.
* States count from zero. Use `initial="open"`, fix IDs with `{"shut":0,"open":3}`, read `page.value("open")` or `HR_STATE_page_open`. Inspect the project summary for bindings and conflicts.
