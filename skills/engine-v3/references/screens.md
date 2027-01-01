# Reusable screens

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

## Dialogue options

```python
g.ui.style(proportional=True,lines=2)
talk=g.dialogue("offer",["Welcome.","Light the path?"],speaker="Ivy",speed=2,
                choices={"Yes":"--gems","No":""})
g.on("gems && (pressed & J_B)",talk)
```

Pass one string or a list of pages. Choices map labels to C actions. Set `button="b"` for direct binding. Test `dialogue=0` for closed.

Use `box=g.ui.box(retain=True,inset=(2,1),rows=4)` to write over the last message in this room.
Set `frame=False` to keep its border. Retention costs 20 bytes per window row, one flag and one blank tile.
Position labels with `"!P:2,1!HP!R:1,0!{hp:2}"`. P uses zero-based window tiles, R moves from
the end of the last run. Newlines return to the last anchor. Place explicit pages by hand,
keep spans separate and use fixed-width values before R. Backward jumps use a byte per packed tile.
Set `speed=0` to show the full page or set the frames per nonblank tile.
Inside a line use `"GO!W:30f!NOW!K:a!OK"` to pause for 30 ticks, then wait for a fresh A press.
`!K:a+b!` accepts either button in modal dialogue. `!W:1s!` waits 60 ticks.
`!S0!` is instant. `!S1!` through `!S7!` take 1, 2, 4, 8, 16, 32 or 64 ticks per tile.
`!T:rate!` reads a field at runtime. Values 0–6 select speeds 1–7 and 7 selects instant.
Each cue starts a new tile. Use up to 32 per page.

Use `!F:signs!` after registering `g.ui.font("signs", ...)` to change the rest of a paragraph.
`!V:style!` chooses a sheet by a field. Index 0 is the default, then registration order.
Use one font field per line. Wrapping fits the widest variant. A bad index shows the default and sets overflow 64.
A or B reveals the rest of a page. B cancels first if enabled.
Use a sprite as `portrait="ivy"` or pass `portrait=g.ui.portrait("ivy",pixels)`
for window art without sprite costs. Both use the `g.ui.style` palette. Use `g.ui.translate({"Yes":"Si"})` for
build-time replacements and `g.ui.glyph(char, rows)` for seven or eight five-bit rows.
While a menu owns input, A confirms, B cancels if enabled, and the D-pad changes selection.
In checks, use the message name and original choice label, even after translation.
Page and choice numbers start at zero. Message IDs start at one. `dialogue=0`
means closed. Inspect hr_options and hr_rows for layout.

For a top message pass `box=g.ui.box(position="top",rows=4,close="b")`. Choose A, B or
`close="any"` in lowercase. Use `delay=30` to close 30 ticks after reveal. Set `fast=False`
to prevent skipping. `inset=(1,1)`, `lines=3` and `width=10` use tile units. Narrow boxes sit on the right.

For a menu pass `box=g.ui.box(layout="list",width=10,initial="picked")`. The field holds a
one-based option. Left and right jump to the ends. Use `layout="columns"` for groups of four,
`"choice"` for two vertical options or the default `"grid"` with `columns=2` on the menu.

## Frames, languages and notices

```python
from hermretro import Game
g=Game(taken=0)
g.ui.frame("brass")
blue=g.ui.frame("ice",color=1)
es=g.ui.locale("es",{"Take?":"Tomar?","Yes":"Si"})
g.menu("offer",{"Yes":"taken=1","No":""},title="Take?",button="a")
found=g.dialogue("found","KEY",modal=False,duration=45)
g.controls(start=blue,select=es,b=found)
g.test("key","b:4 -:8").expect(dialogue="found",hr_locks=0).then(
    "start:4 -:48 select:4 -:8 a:6 -:16",dialogue="offer",choice="Yes",hr_locale=1,dialogue_frame=2
).then("a:4 -:12",taken=1)
g.build()
```

The first frame is the default. Set `frame="ice"` or `frame=False` per message. For custom borders
give `g.ui.frame` a 24×24 PNG or pixel grid. The center is reserved for text. Change all framed
pages with `hr_set_frame(FRAME_ice)` or restore their defaults with `hr_set_frame(0)`.

Switch between messages with `hr_language(LANG_es)` or `hr_language(LANG_base)`. It returns zero
while a message is open. Omitted strings fall back to the base layout's text. Every language
is checked and wrapped separately. Define any missing glyphs.

`modal=False` shows one page without claiming controls. Give a duration in ticks or close
explicitly with `hr_close_dialogue()`. Either runs `on_close`. Replacement or leaving cancels it.

## Window placement

Add `g.ui.overlay(x=8,y=0,cutoff=16)` to move the HUD. Coordinates are screen pixels.
It extends to the right edge and stops before the cutoff or after the last row, whichever comes first.
Use `hr_overlay(x,y)`, `hr_overlay_slide(x,y,frames)` and `hr_overlay_cutoff(line)` in actions.
For a solid panel use `g.ui.fill(2, rows=4)` before the labels. For constant speed use
`hr_overlay_move(x,y,speed)` and wait on `!HR_OVERLAY_MOVING`. Speed 0 moves two pixels per
tick, 1 moves one, 2–7 double the interval at each step.
Cutoff 0 hides it, 144 restores all rows. Dialogues use the bottom unless `messages=True`.
Scrolling bands share the same interrupt. A separate LCD interrupt owner requires a standard HUD.
Check `hr_window_left`, `hr_window_top`, `hr_window_bottom` and an image. Hidden top is 144.

For scripted fades use `g.transition(automatic=False)`. In a task use
`("until","hr_screen_fade(HR_FADE_WHITE,1)"), ("until","!HR_FADING")`.
Choose `HR_FADE_BLACK` for black and `HR_FADE_CLEAR` to reveal, including after a room swap.
Speeds 0–6 wait 1–64 ticks per step. Use 255 for an immediate change.

## Switch fonts

```python
from hermretro import Game
g=Game()
bold=g.ui.font("bold",["33333333"]*8,first=65)
g.hud("A")
g.controls(a=bold,b="hr_set_font(FONT_base)")
g.test("ink","-:8").expect(hr_font=0).then("a:4 -:8",hr_font=1).prove("a",field="hr_font").then("b:4 -:8",hr_font=0).same_as()
g.build()
```

Give `g.ui.font` rows or a PNG of 8×8 cells. Start at character 32 unless `first=` selects another byte.
Use 0–3 for ink. Dots or the green and magenta edge markers in a Studio sheet trim unused columns.
Use `mapping={"★":65}` to give a cell another key. A key can map to several codes.
Mark the first sheet `default=True` to replace the built-in face. Missing characters fall back
to available built-in glyphs. Select fonts and locales between messages.

Use `g.hud("{initial:c}")` for a changing letter. Store its byte code, e.g. 65 for A.
By default this loads available printable ASCII. `g.ui.charset("ABC")` limits variable
letters to three glyphs. Supply a string of codes 32–255 for other alphabets.
An unavailable letter shows a blank and sets overflow bit 64.

## Write on a map

```python
from hermretro import Game
g=Game(score=0)
g.room("plaza")
note=g.ui.draw("BEST {score:d}",4,2)
g.controls(a="++score;"+note,b=g.ui.erase())
g.check("score","a:5 -:5",score=1)
g.build()
```

Draw takes a snapshot in tile coordinates. Each line can span 20 cells.
Write over cells, erase the layer or change rooms to clear the ink. Collisions stay intact.
Use `layer="overlay"` on a window or `g.hud` for a value that updates automatically.

## Dialogue timing

```python
from hermretro import Game
g=Game()
g.sfx("tick","11>6 2 v3-1")
pace=g.ui.pacing(3,enter=0,exit=1,fast=False)
g.dialogue("log","ARRIVED")
g.task("arrival",("do",pace),("do",g.ui.voice("tick")),("say","log"),
       ("do",g.ui.voice()),start=True)
g.check("read","-:60 a:4 -:36",dialogue=0)
g.build()
```

Pacing sets ticks per reveal step (0 is instant). Slide speeds range from 0 (fastest)
to 7 (slowest). Omit either for instant movement. Override a single box with
`g.ui.box(slide=(0,1))`. Use a short effect to hear each step. Reset it with `g.ui.voice()`.

Imported text uses `g.ui.box(studio_timing=True)`. The default slide moves two pixels per tick.
A blank text cell takes one reveal step. Page turns keep the window open.
