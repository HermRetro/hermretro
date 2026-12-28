# ROM checks

`chromatic_rom_build {}` reports `success` for compilation and `verification` for tests. Every named check boots the built ROM. Keep the first failure and its inputs. After fixing the cause, convert and build again. Compare the result with a nearby input and inspect the frames.

```python
from hermretro import Game
g = Game()
g.player(at=(16,56))
g.pickup("key",at=(48,56))
g.door("gate",at=(88,56),requires={"key":1})
g.test("leave","right:20",screen=[0,1]).expect(key=1,actors={"key":{"alive":False}}).then(
    "right:35",won=1,lost=0,overflow=0)
g.check("wait","-:90",key=0,won=0,screen=True)
g.build()
```

* **Input** — `right+a:4 -:8` holds both buttons for four video frames then releases for eight. Use `sync=True` for exact ticks after the first draw, e.g. `g.test("step","right:1",sync=True).expect(hero={"x":18})`. Ticks include pauses, `updates` counts simulation. Video checks capture the end with `screen=True` or up to two steps with `screen=[0,2]` (first and third). A failure includes its own frame.
* **Expectations** — Use counters, unique actors, `inventory={"cell":1}`, `room="dock"`, `dialogue="shop"` or `choice="Buy"` (original label). Use explicit RAM selectors like `{"actors[2].enabled":0}` in a route for duplicate actors. Each step reads 1–8 globals. Count each actor property separately. Up to 32 checks share 14,400 frames.
* **Idle** — A winning door adds a 300-frame no-win check. Set `g.idle("won",frames=600,policy="require")` for a passive win, `"allow"` for either outcome or `"forbid"` to reject even a single win frame.
* **Replay** — `routeChecks.fixedPassed` groups passing fixed routes in chat. Other rows stay in `results`. Use `detail:"full"` for all inputs. Pass the built `romPath` and `verify:"leave"` to `chromatic_emulator_run` for a fresh replay. Use `savedRoute` on `chromatic_emulator_step` from the current state.

[Timing and damage](timing.md) · [Sprite and bank limits](diagnostics.md#sprite-and-bank-budgets) · [Inspect a paused frame](diagnostics.md#inspect-a-paused-frame)

## Bare C

Write play-routes.json in the game root. Build directly. Each step pairs held inputs with 1–8 integer expectations on visible globals.

```json
{
  "idle": [["-:60", {"knots":0}]],
  "stitch": [["a:4 -:8", {"knots":1}], ["a:4 -:8", {"knots":2}]],
  "hold": {"steps":[["a:60", {"knots":1}]], "screens":[0]}
}
```

Use up to eight sequential steps and two screens by step index. A search such as `{"solve":{"moves":["a:4 -:8","b:4 -:8"],"expect":{"knots":2}}}` reserves 3,600 frames plus setup. File and generated checks share the limits.
