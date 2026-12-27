# From rules to C

In a runtime project, import from `studio` in `assets/art/make.py`. Construct `g=Game()` with any named initial fields, declare the pieces you want and finish with `g.write()`. Pictures, rooms, actors, motion, outcomes and input are optional. A bare project uses plain GBDK.

## One example with a controllable wind

```python
from studio import Game,Paint,scene,motif,sprite_flat
p=Paint(160,144,"241737 583855 feb669")
scene("dusk",p.sky([0,1,2]).image)
sprite_flat("moth",fly=motif("1..1 1221 .11.","fff393 ff7052",scale=2))
g=Game(x=16,y=72,wind=1)
g.on("tapA","wind=-wind")
g.on(1,"x=clamp(x+dx,4,155); y=clamp(y+wind,6,128)")
g.on("x>142 and y<32","win()")
g.draw("moth_fly",mirror="wind<0")
g.hud("SUNRISE",when="won")
g.check("turn","a:4",wind=-1,screen=True)
g.write()
```

## World and input

* `g.state(combo=0)` adds signed 16-bit globals. `g.keep("score")` carries named fields across room changes and retries. A fresh game resets everything.
* `g.room("dock",x=12,fish=[(40,70,-1)])` picks a declared scene and overrides starting values or actor rows. Order gives the zero-based `stage`. Reuse a scene for different challenges. One scene gives an implicit room. With no scene the canvas starts clear. Use `g.room(None)` for a blank canvas when mixing with named scenes.
* By default the generated loop draws immediately and waits for the first button. `g.loop(start="immediate")` begins on its own. Add `restart="manual"` to keep stepping even with `won` or `lost` set and bind reset yourself if desired. The defaults are `start="input"` and `restart="button"`.
* Every active tick increments `age` from 0, wrapping after 32767, then runs rules in order. `g.on("tapA and fuel>0","fuel-=1; vy=-4")`. Earlier assignments affect later rules. `g.on(1,...)` always runs. `Right Left Up Down A B Select Start` are held. Use `tapA` for a new press and `released(A)` for the frame it lifts. Combine buttons with `and`, count held ticks in a field or implement any other input grammar in C. `dx dy` give signed pad axes, positive right and down.
* Read globals, `age stage won lost`, `it.field` in groups or `fish[0].x`. Expressions take integer literals, `+ - * & | ^ ~`, `%` and `//` by a positive constant, comparisons, `and or not` (0 or 1), `a if condition else b`, `abs sign min max clamp(v,lo,hi) near(x,y,u,v,r)`. Near means both distances strictly below r. Arithmetic wraps as signed 16-bit. Use a single comparison per term.
* `g.walk(2,bounds=(8,8,151,124))` moves x,y on both axes. Supply an expression for speed or implement your own physics in rules or C.
* `go(n)`, `next()`, `retry()`, `restart()`, `win()` and `lose()` stop this tick. Next wins after the final room. With automatic restart, A or Start retries after a loss or starts a new game after a win. Handle intermediate states in your own fields. Import `songs` and call `songs("assets/art/music.song")` before writing to use `music(afterglow)` and `sound(blip)` or your own declared sounds.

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
* `g.write(own_loop=True)` exports the parts and leaves timing to you. Define `game()` in `src/main.c` outside any `#ifndef HR_STUDIO`. For example, include `"baked/art_hr.h"`, call `hr_enter(0,1)` and `fade(4)` once, then call `hr_paint()`, `frame()` and `hr_step()` in your order. Each step advances age and runs rules. Call paint only when needed. `frame()` samples held, pressed and hr_released. Your loop decides when to start, stop or reset. Verify timing on the ROM.
* To own all the generated code, copy `src/baked/art_hr*.c` and `art_hr.h` into `src/` first. Change the script to `g.write(detached=True)` and convert again. This leaves the copies yours, keeps art and checks, and retires only unchanged generated files. Supply your own `game() BANKED` in these copies. Keep the starter guarded in `src/main.c` or replace it.
* Fixed layouts live in `art_hr_map*.c`. Put frequently tuned constants in initial fields or room settings. A position edit can reuse every other compiled unit. `art_hr_rules.c` owns logic, `art_hr_draw.c` owns rendering. Keep each bank below 16 KiB. Split large custom code into ordinary banked C files.

See [play](play.md) for fast previews, searched goals and recorded verification.
