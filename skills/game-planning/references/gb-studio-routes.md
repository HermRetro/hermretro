# Routes from the movement code

A jump that needs timing takes many tries by hand. The game's movement is code you wrote, so let a script find the holds.
Save this as `scratch/route.py`, replace the first part with your game's and run it with `chromatic_project_script`.

```python
"""Finds the holds through a level by the game's own movement rules."""
import random
from itertools import groupby
from typing import NamedTuple

# This game: a level, its numbers and one frame of its movement, in the order its C has them.
LEVEL = """
################
#..............#
#..............#
#..........#####
#......##......#
#......##......#
####^^^##^^^####
""".split()
RUN, JUMP, RISE, FALL, FASTEST = 40, -110, 5, 10, 112


class State(NamedTuple):
    x: int  # in 32nds of a pixel, as GB Studio keeps them
    y: int
    vy: int = 0
    ground: bool = True
    held: tuple = ()


def tiles(x, y):
    return {LEVEL[b >> 8][a >> 8] for a in (x, x + 255) for b in (y, y + 255)}


def step(s, frame, held):
    """The state one frame later, None once the attempt fails. Place what moves by itself from `frame`."""
    x = s.x + RUN * (("right" in held) - ("left" in held))
    x = s.x if "#" in tiles(x, s.y) else x
    jumps = s.ground and "a" in held and "a" not in s.held
    vy = JUMP if jumps else min(s.vy + (RISE if s.vy < 0 and "a" in held else FALL), FASTEST)
    y, ground = s.y + vy, False
    if "#" in tiles(x, y):
        y, vy, ground = (y >> 8 << 8) + (0 if vy > 0 else 256), 0, vy > 0
    return None if "^" in tiles(x, y) else State(x, y, vy, ground, held)


def on(left, right, row):
    """Standing on the floor at `row`, between two tile columns."""
    return (left + right) * 128, (row - 1) * 256, lambda s: s.ground and left <= s.x >> 8 <= right and s.y >> 8 == row - 1


# Everything the player can hold at once. Add "up" and "down" where the game uses them and leave out what it ignores.
WAYS = [way + button for way in (("right",), ("left",), ()) for button in ((), ("a",), ("b",), ("a", "b"))]

START, FRAME = State(1 * 256, 5 * 256), 0
ROUTE = {"block": on(7, 8, 4), "exit": on(13, 14, 3)}

# The search, the same for every game.
HOLD, KEPT = 4, 300


def play(s, frame, holds, goal=None):
    for held, frames in holds:
        for _ in range(frames):
            frame += 1
            s = s and step(s, frame, held)
            if goal and s and goal(s):
                return s
    return None if goal else s


def tight(s, frame, holds, goal):
    """The holds that miss the goal when they end two frames early or late. The last one goes on until it is reached."""
    return [name(held) for i, (held, frames) in enumerate(holds[:-1]) for late in (-2, 2)
            if not play(s, frame, [*holds[:i], (held, frames + late), *holds[i + 1:], (holds[-1][0], 8)], goal)]


def find(s, frame, x, y, goal):
    front, seen, found = [(0, s, [])], set(), []
    for turn in range(150):
        grown = {}
        for changes, before, ways in front:
            for held in WAYS:
                after = play(before, frame + turn * HOLD, [(held, HOLD)])
                if after:
                    rough = (after.x >> 6, after.y >> 6, after.vy >> 4, after.ground, held, after.ground and turn // 8)
                    new = (changes + (held != before.held), after, ways + [held])
                    if rough not in seen and (rough not in grown or new[0] < grown[rough][0]):
                        grown[rough] = new
        near = sorted(grown.values(), key=lambda g: abs(g[1].x - x) + abs(g[1].y - y) + 64 * g[0])
        for changes, after, ways in sorted((g for g in near if goal(g[1])), key=lambda g: g[0])[:20]:
            holds = [(held, HOLD * len(list(same))) for held, same in groupby(ways)]
            found.append((len(tight(s, frame, holds, goal)), turn, changes, after, holds))
        if found and (min(found)[0] == 0 or turn > found[0][1] + 8):
            break
        seen.update(grown)
        front = near[:KEPT] + random.sample(near[KEPT:], min(KEPT, len(near[KEPT:])))
    if not found:
        raise SystemExit(f"Found no way there from {s} at frame {frame}")
    return min(found)[3:]


def name(held):
    return "+".join(key.title() for key in held) or "-"


for place, (x, y, goal) in ROUTE.items():
    print(place, end=": ")
    end, holds = find(START, FRAME, x, y, goal)
    print(*(f"{name(held)}:{frames}" for held, frames in holds), *(f"(tight: {held})" for held in tight(START, FRAME, holds, goal)))
    START, FRAME = end, FRAME + sum(frames for _, frames in holds)
print(f"at frame {FRAME}: {START}")
```

- **The first part is the game.** Copy the numbers and the order of `step` from the C, with everything a player can use
  or die from. Take `LEVEL` from the script that draws the map. Give each ledge, bell or pick-up on the main route a line
  in `ROUTE`: a place to aim for and a test of the state. Two states with the same `rough` count as one, so add to it any
  other field that changes what comes next, such as the speed of a run that builds up.
- **Run it before the build.** `tight` on the main route means the map or the tuning asks too much. Change that first. It
  names a hold that fails when it ends two frames early or late. The last hold of a stretch is not tried: it goes on until
  the player is there. Leave a ledge too short to stop on out of `ROUTE`, so the holds across it are tried.
- **`Found no way`** is about this search, which looks ten seconds ahead in steps of four frames. Check `WAYS` and `step`,
  and put a nearer place before that one in `ROUTE`. Change the map when it still finds none.
- **Line it up once.** Build with `captureDebugArtifacts: true` and search the folder beside the ROM, named as the ROM with
  `.debug` added, for `DEF _actors `. The player's `x` and `y` are the 16-bit values one and three bytes after that address
  (`chromatic_emulator_inspect`, `view` `memory`). Read them when the level begins and after the first stretch. The game
  acts on a press one frame later than the script. Any other difference is a mistake in `step` or `FRAME`, not in the game.
- **Then play the route** in one `chromatic_emulator_step` with `inputs` like `a:4 -:8 a:4 right+b:20`.
  Use lowercase and split at 64 holds or 3,600 frames. Each hold replaces all buttons. The final
  frame is sampled. Use the same holds in a capture after those that lead to the level.

## `chromatic_event_examples`

In a live Guided GB Studio project, look up one to five commands locally. Add `fields:true` for argument
types. Use the example in a revision-checked edit. A GBVM script may reference a UTF-8 file in this
project as `@art/puzzle.gbvm` or `@scratch/puzzle.gbvm` (64 KiB total per edit). The edit embeds the file.

- **Example:** `chromatic_event_examples {"events":["SET_VALUE","GBVM_SCRIPT","switch scene"]}`
