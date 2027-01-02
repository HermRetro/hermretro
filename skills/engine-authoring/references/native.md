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

Use `g.use("numbers")` for `hr_min16`, `hr_max16`, `hr_abs16`, `hr_root16` (unsigned),
`hr_byte` (clamp to 0–255), `hr_div16`, `hr_mod16` and seeded `hr_roll16(limit)` below limit.
A zero divisor or limit gives zero. `hr_heading(dy,dx)` returns a clockwise angle from up (0)
in 256 steps, with Studio tile deltas clamped to ±17 vertically and ±19 horizontally.

Use `read=g.lookup("shop","item",["cost","power"],[[4,1],[9,3]])`, then `g.controls(a=read)`.
Declare all three fields first. Row zero sets cost to 4 and power to 1. Each signed row
is copied from banked ROM. An invalid index returns zero and leaves every field unchanged.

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

Menu actions and `on_close` can call private helpers directly. For a function in a different switchable bank, mark both declaration and definition `BANKED`. `CROSS_BANK_CALL` reports direct C jumps between known banks after linking. Indirect calls and hand-switched banks need separate testing.

[Temporary room memory](buffers.md)
