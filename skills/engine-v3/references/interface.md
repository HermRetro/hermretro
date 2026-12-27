# HUD, dialogue and menus

```python
from hermretro import Game
g = Game(gems=2, sound=1)
g.player(at=(12,64), health=3)
g.hud("GEMS {gems}/3")
g.ui.hearts(3,row=1)
g.menu("options", {"Sound on":"sound=1","Sound off":"sound=0"}, title="Setup", button="start")
g.test("mute","start:8 -:6").expect(dialogue=1).then("down:4 -:6 a:10",sound=0,dialogue=0)
g.build()
```

The window covers the bottom of the 160×144 display. Reserve eight pixels per row.
Actors behind the window disappear. Use `when="!won"` for a label you can replace on victory.
Draw a bar with `g.ui.meter("fuel",100,row=1,width=12)` after declaring fuel.

For dialogue, supply one string or a list of pages. Each choice maps a label to a C action.
The result of `g.dialogue` is the C call to display it. Use `button="b"` to bind directly,
or use an event to apply a condition first.

```python
g.ui.style(proportional=True,lines=2)
talk=g.dialogue("offer",["Welcome.","Light the path?"],speaker="Ivy",speed=2,
                choices={"Yes":"--gems","No":""})
g.on("gems && (pressed & J_B)",talk)
```

Pass `portrait="ivy"` for a defined sprite. Use `g.ui.translate({"Yes":"Si"})` for
build-time replacements and `g.ui.glyph(char, rows)` for seven or eight five-bit rows.
While a menu owns input, A confirms, B cancels if enabled, and the D-pad changes selection.
Inspect dialogue, dialogue_page, choice, hr_options and hr_rows in ROM checks.
