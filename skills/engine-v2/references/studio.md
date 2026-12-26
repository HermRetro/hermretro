# From rules to C

Import from `studio` in `assets/art/make.py`. Define pictures, construct `g=Game(x=20,y=60,hp=3,score=0)` and finish with `g.write()`. Use Python loops and helpers to make any number of interactions from data. No genre, win condition or movement is required.

## World and input

* `g.state(combo=0)` adds signed 16-bit globals. `g.keep("score")` carries named fields across room changes and retries. A fresh game resets everything.
* `g.room("dock",x=12,fish=[(40,70,-1)])` picks a declared scene and overrides starting values or actor rows. Order gives the zero-based `stage`. Reuse a scene for different challenges. One declared scene alone gives one implicit room.
* The game draws immediately and waits for the first button. Every active tick increments `age` from 0, wrapping after 32767, then runs rules in order. `g.on("tapA and fuel>0","fuel-=1; vy=-4")`. Earlier assignments affect later rules. `g.on(1,...)` always runs. `Right Left Up Down A B Select Start` are held. Prefix `tap` for new presses. `dx dy` give signed pad axes, positive right and down.
* Read globals, `age stage won lost`, `it.field` in groups or `fish[0].x`. Expressions take integer literals, `+ - * & | ^ ~`, `%` and `//` by a positive constant, comparisons, `and or not` (0 or 1), `a if condition else b`, `abs sign min max clamp(v,lo,hi) near(x,y,u,v,r)`. Near means both distances strictly below r. Arithmetic wraps as signed 16-bit. Use a single comparison per term.
* `g.walk(2,bounds=(8,8,151,124))` moves x,y on both axes. Supply an expression for speed or implement your own physics in rules or C.
* `go(n)`, `next()`, `retry()`, `restart()`, `win()` and `lose()` stop this tick. Next wins after the final room. A or Start retries after a loss or starts a new game after a win. Handle intermediate states in your own fields. Import `songs` and call `songs("assets/art/music.song")` before writing to use `music(afterglow)` and `sound(blip)` or your own declared sounds.

## Interactions

```python
g.pool("fish",4,"x y vx",rows=[(80,32,1)])
g.triggers("bells",[(32,80),(126,48)],"bell_sleep",lit="bell_ring",
           radius=10,when="A",hit="score+=1; spawn(fish,it.x,it.y,1)")
g.on(1,"it.x+=it.vx",each="fish")
g.on("it.x<6 or it.x>154","it.vx=-it.vx",each="fish")
g.on("near(x,y,it.x,it.y,7)","hp-=1; it.active=0",each="fish")
g.on("hp<=0","lose()")
g.on("not bells_left and x>140","next()")
g.draw("fish_swim","it.x","it.y",each="fish",flip="it.vx<0")
```

Pools have fixed capacity. Each rule scans active rows in order, with `i` the zero-based index. Spawn fills the first free slot and does nothing when full. Use `size=` on triggers for the largest room. Each contact sets `it.taken` once and updates `bells_left`. Supply different `bells=[(x,y),...]` in each room. Both poses are optional. Pass `x=` and `y=` to test another point.

## Drawing

`g.draw("hero_run", "x", "y", when="hp>0", delay=6, flip="dx<0", mirror=0)` uses pose centres in world pixels. Singles draw before groups, then triggers. Override with `priority=`, low first. A pose can be a sequence of pictures. `burst(star_fade,x,y,4)` emits four particles using a four-picture pose. `g.follow()` centres on x,y. Pass any two camera expressions. `g.strips((0,0,0),(80,"age%4",0))` offsets the water from line 80. Use 1–8 bands starting at line 0, two lines apart or more. Give the scenery a margin.

`g.status(hp=1,score=4)` spaces counters across 20 cells. `g.hud("AIR {air:2}  HEAT {heat:3}")` sets your own spacing. Values use 1–5 digits, clamped at zero. Last matching strip wins, e.g. `g.hud("DUSK",when="won")`.

## Control over generated code

* `g.native("x = ride(x);",when="B")` inserts C, optionally `each="fish"` (locals `hr_i` and `hr_it`) or `draw=True`. Put prototypes in `g.declarations` and custom functions in `src/`. Include `"baked/art_hr.h"` for the game's structs and globals.
* To take over the loop, copy `src/baked/art_hr*.c` and `art_hr.h` into `src/` first. Change the script to `g.write(detached=True)` and convert again. This leaves the copies yours, keeps art and checks, and retires only unchanged generated files. Supply your own `game() BANKED` in these copies. Keep the starter guarded in `src/main.c` or replace it.
* Fixed layouts live in `art_hr_map*.c`. Put frequently tuned constants in initial fields or room settings. A position edit can reuse every other compiled unit. `art_hr_rules.c` owns logic, `art_hr_draw.c` owns rendering. Keep each bank below 16 KiB. Split large custom code into ordinary banked C files.

See [play](play.md) for fast previews, searched goals and recorded verification.
