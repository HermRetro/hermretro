# HUD, dialogue and menus

```python
from hermretro import Game
g = Game(gems=2, sound=1)
g.player(at=(12,64), health=3)
g.hud("GEMS {gems}/3")
g.ui.hearts(3,row=1)
g.menu("options", {"Sound on":"sound=1","Sound off":"sound=0"}, title="Setup", button="start")
g.test("mute","start:8 -:6").expect(dialogue="options",choice="Sound on").then("down:4 -:6 a:10",sound=0,dialogue=0)
g.build()
```

Reserve eight pixels per window row at the bottom. Actors behind the window disappear. Replace labels with `when="!won"` and `when="won"`. Use `g.ui.meter("fuel",100,row=1,width=12)` for a bar.

Reserve the widest number with `{score:4}`, sign included. Otherwise a game field gets its initial width and other fields get one column. Overflow shows # and sets bit 64 of overflow. Use `{ticks:timer}` for MM:SS or `{ticks:clock}` for MM:SS.hh at 60 ticks per second.

```python
g.ui.style(proportional=True,lines=2)
talk=g.dialogue("offer",["Welcome.","Light the path?"],speaker="Ivy",speed=2,
                choices={"Yes":"--gems","No":""})
g.on("gems && (pressed & J_B)",talk)
```

Pass one string or a list of pages. Choices map labels to C actions. Use `button="b"` for direct binding. A confirms, B cancels when enabled. Test original labels, even after translation. Check `dialogue=0` for closed.

[Screens and settings](screens.md) · [Text speed, glyphs and portraits](screens.md#dialogue-options)
