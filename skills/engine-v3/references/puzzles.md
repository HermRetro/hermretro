# Plates, gates and undo

For turns use `mark=g.undo("lamps","moves",steps=1)` then `g.controls(a=f"{mark}; lamps^=5; ++moves")`. Run the mark only on a valid move. B restores the named fields. Waiting costs nothing. Read `undo_depth` and `undone`. Set `button=None` for manual `hr_undo()`. Call `hr_clear_undo()` on custom resets. Entry, load and restart clear this history.


```python
from hermretro import Game
g=Game()
g.room("lab",["############","#@.Bp..X...#","############"])
g.player(at="@",controller="grid").ability("push")
g.crate(at="B")
g.puzzle.undo(steps=16)
g.puzzle.plate("pad",at="p",roles="crate")
g.puzzle.switch("lever",at=(3,1),reach=4)
g.puzzle.connect("both","pad","lever",delay=3,hold=6)
g.puzzle.gate("shutter","both",at="X")
g.test("unlock","right:8 -:8").expect(pad=1,shutter=0).then(
    "a:6 -:8",lever=1,shutter=1).then("b:5 -:12",pad=0,shutter=0,push_depth=0)
g.build()
```

Path review assumes gates with a passable open tile can open. Verify the puzzle on the ROM.
Use marks or tile coordinates and optional room names. A plate counts centers of visible
players and crates by default. Set roles and minimum to change that. Switches toggle
with A within eight pixels by default. Use `g.puzzle.signal("power","hr_at(24,40) & MAT_TRIGGER")`
for a custom condition. Combine with `how="any"`, "all", "one" or "not". Delay filters
short pulses. Hold extends release. Both count updates. Use `latch=True` to stay on until reset.

For a warehouse puzzle, `g.puzzle.undo(steps=16, button="b", fields=["bags"])`
restores the player, the last pushed crate and the named game fields. Omit fields to
restore just the positions. Use a grid player and still crates of the same cell size.
Walking and waiting spend no history. A tap during a push cancels it. Read
`push_depth` or use `g.on("push_started", ...)` and `g.on("push_undone", ...)` for effects.
Gates resample the plates. Room entry, reset and save loading clear push history.
For world changes, carrying, throwing or pulling use `g.rewind` instead.

Each named output is a game field. A gate uses solid # and empty . by default. Set
size=(width,height), closed and opened to customize it. Check puzzle_waiting for
obstructions, puzzle_refused for a full change log. Include switches and latches
in save fields to keep their state. Gate collision follows saved terrain.

## Doors and visits

Use `push=True` on a door into a temporary room and `to="return"` on the way back. Place one start per room with the same marker or `g.spawn("player",room="hill",at=(24,24))`. For a scripted finale set `ending=True` on the room.

On a locked door use `open_sprite="lit"` for its unlocked pose and `g.on("refused",knock,edge="rise")` for a single knock. Use `edge="fall"` for release.

Check both lock states. Override path inputs with `speed=3` or `body=(16,12)`. `g.world.strict=True` rejects warnings. A near_ledge warning flags a jump up to three pixels short. The 20×18 room cache defaults to 4,096 ROM bytes. Set `g.world.screen_cache` from 0 to 12,000.
