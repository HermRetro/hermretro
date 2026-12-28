# Private C and the frame loop

## Private game code

Use `g.native("step_board();")` for a statement called each update.
Define small functions and tables before the game loop with `g.helper(code)`.
For a larger file, put it under assets/art and use a path relative to that folder.

```python
from hermretro import Game
g = Game(stones=0)
g.helper("#define STEP 5")
g.helper(file="logic/board.c")
g.controls(a="place()")
g.check("place","a:6 -:4",stones=5)
g.build()
```

In assets/art/logic/board.c

```c
static void place(void) { stones += STEP; }
```

Keep simulation in update. For custom drawing after the room and camera, use
`g.native("draw_board();",phase="render")`. Render also runs during a pause.
A render hook in a plugin that draws over the world should list `"world"` in requires.

Helpers share the bank of the game rules and see earlier declarations in order.
Conversion tracks the file. Compiler errors point to its original lines.
Use a plugin with separate banked functions to share code across games or split a large bank.

## Change the frame loop

`ticks` counts presented frames. `updates` counts completed gameplay updates. Set `slow=3` for one
update per three frames, `stopped=6` for hit stop, or `paused=1` to suspend gameplay. Input edges
are merged across skipped updates. Modal locks and pause consume pending edges. Rendering continues.

* `g.pause("start",step="select")` consumes Start and lets Select advance one tick while paused.
  It holds music by default. Omit step for a normal pause toggle. Give menus a different button.
* `g.freeze("encounters",when="frozen")` suppresses that plugin's simulation hooks only.
  Supply `phases=["update"]` to choose specific frame hooks.
* `g.replace("before_movement","my_walk();",system="motion")` swaps just that hook in place.
  Omit system to replace a whole frame phase's plugin calls. Native rules and lifecycle hooks still run.

[Take ownership of a generated unit](plugins.md#own-generated-c) · [Publish a game plugin](plugins.md#add-a-capability)

## Temporary room memory

Use `room.buffer` for work arrays needed in one room. Give each a unique name.
Use `u8` (default), `i8`, `u16`, `i16` or `bool`. The return value is the C name.

```python
dock = g.room("dock")
loft = g.room("loft")
dock.buffer("ripples", 240)
loft.buffer("sparks", 96, "i16")
g.on("stage == ROOM_dock && (pressed & J_A)", "BUF_ripples[0] = 32")
```

These share 240 bytes. Only access each array in its own room. It starts at zero
on every entry, including loads. Rewind restores it. Use game fields or plugin state
for values that should survive a visit to another room.
