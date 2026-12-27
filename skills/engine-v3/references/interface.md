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

The window covers the bottom of the 160×144 display. Reserve eight pixels per row.
Actors behind the window disappear. Use `when="!won"` for a label you can replace on victory.
For numbers reserve the widest value you expect, including any sign, e.g. `{score:4}`.
Without a width, a declared game field gets room for its starting value. Other fields get one column.
Overflow shows # and sets bit 64 of overflow. Use `{ticks:timer}` for MM:SS or
`{ticks:clock}` for MM:SS.hh with an unsigned count of 60 ticks per second. Dialogue accepts both.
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

Set `speed=0` to show the full page or set the frames per nonblank tile.
A or B reveals the rest of a page. B cancels first if enabled.
Pass `portrait="ivy"` for a defined sprite. Its four ink indices use the window
palette set with `g.ui.style(palette=...)`. Use `g.ui.translate({"Yes":"Si"})` for
build-time replacements and `g.ui.glyph(char, rows)` for seven or eight five-bit rows.
While a menu owns input, A confirms, B cancels if enabled, and the D-pad changes selection.
In checks, use the message name and original choice label, even after translation.
Page and choice numbers start at zero. Message IDs start at one. `dialogue=0`
means closed. Inspect hr_options and hr_rows for layout.

## Reusable screens

```python
g.inventory.add("vest",initial=1,slot="coat",defense=1)
g.save.enable(slots=2)
gear = g.inventory.menu("gear",action="equip",button=None,stay=True)
toggles = g.ui.settings("setup",{"Hints":"hints","Sound":"sound"})
write = g.save.menu("write",action="store")
read = g.save.menu("read")
g.ui.pause({"Gear":gear,"Setup":toggles,"Save":write,"Load":read})
```

Start opens the pause menu. Use a different button for `g.pause()` if also needed.
Settings toggle zero or one in ordinary game fields. Act on those values in your rules or
supply `on_change`. Equip menus show only gear and mark worn items. Use `stay=True` on any
menu to retain the selection until B. Use `marks={"Vest":"worn"}` to mark a row.

For two rooms named port and cape use
`g.travel.map("chart",["P---C"],{"P":"port","C":"cape"},button="select")`.
The current room shows @. Unknown rooms show a dot. Configure here, unknown, title and
the individual glyphs as needed. Pass the same room names to `g.travel.menu` through
`g.travel.add` before making the map for custom arrival positions.
