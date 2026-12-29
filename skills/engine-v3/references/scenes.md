# Sequences

For independent guards, timers or input listeners during play, use [tasks](tasks.md).

```python
from hermretro import Game
g = Game(answer=0, gate=0, met=0)
g.room("port", ["."*36]*18)
g.player(at=(16,64))
g.actor("guide", at=(80,48))
g.dialogue("offer","Open?",choices={"Yes":"answer=1","No":"answer=2"})
cue = g.sequence("welcome",
    ("parallel", ("pan",116,72,20), ("walk","player",48,64,15), ("walk","guide",68,48,6)),
    ("say","offer"), ("if","answer==1",[("do","gate=1")],[("wait",8)]),
    ("track",), finish="met=1", skip="start")
g.on("!met && (pressed & J_A)",cue)
g.check("offer","a:4 -:48",dialogue=1,scene=1)
g.build()
```

A sequence returns a C action. Put it in an event, trigger or room entry. The game clock keeps running.
The scene owns input until completion. Wait for a button or clock with `("until","held & J_B")`.
Walk names select the first enabled instance in the room. Positions and camera centers use world pixels.
Scripted motion bypasses walls. A missing actor or out-of-room walk cancels the sequence.
Parallel steps accept up to eight walks, pans or waits with distinct targets. Duration is in updates.

Both tasks and sequences accept `("while","turns<4",[("do","++turns")])`. Tests and steps
yield between updates. Use `("break",)` or `("continue",)` for the innermost loop.
Dispatch on signed integers with `("switch","answer",{1:[("do","gate=1")]},[("wait",8)])`.
The last list is the fallback.

The skip button runs `finish` immediately. Put required changes there, including any final actor positions.
Use `skip=None` to disable it. `hr_cancel_scene()` runs `cancel` instead. A scene owning a dialogue
releases both locks on cancellation. Inspect `scene`, `scene_frame` and `scene_result` (1 done, 2 skipped, 3 cancelled).

## Room transitions

For a variable destination use `clear=g.world.clear("shop","px","py",8,16)` after defining
the room. `g.on(f"(pressed & J_A) && {clear}","hr_go(ROOM_shop,px,py)")` checks a box
in pixels against bounds and solid terrain, including earlier edits. Actors and one-way faces
do not block this test.

`g.door("inn",at="D",to="shop",push=True)` remembers room, position and facing. Use `to="return"` to pop one visit, with `pop_all=True` to return to the oldest. Step off an arrival door before reentering.

Set capacity with `g.use("world",stack=4)`. `hr_remember_room()` saves a return without leaving. Call `hr_push(ROOM_shop,-1,-1)`, `hr_pop()` or `hr_pop_all()`. A full push, empty pop or competing trip sets overflow bit 8 without changing the stack. `hr_drop_return()` discards one visit (0 if empty) and `hr_clear_returns()` discards all. Neither moves the player.

`g.transition(fade=8,hold=4,reveal=8)` fades doors, `hr_go`, `hr_push` and `hr_pop` through black.
Set fade and reveal to 1–255 frames and hold to 0–255. Omit reveal to match fade.
Game updates stop and held buttons must be released. A large map can add frames under black.
For a long camera jump on restart, set `retries=True` to reset under black. Restoring a save stays immediate.
Inspect `transition_phase` (0 idle, 1 darken, 2 hold, 3 reveal) and `transition_light` (0–8).

## Independent clocks and scoring

* `g.timer("bell",60,"++rings",repeat=True)` triggers every 60 gameplay updates. Declare rings first.
  Omit repeat to run once. The return value restarts the countdown, so
  `g.on("pressed & J_B",g.timer("fuse",12,"++hits",start=False))` arms it on B.
  Use `when="live"` to gate counting and `ready="free_slot"` to hold at one until the action can run.
* `g.tween("lift",108,20,48,curve="smooth",repeat="yoyo")` creates the field lift and a clock time_lift.
  Use linear, in, out or smooth. Omit repeat to stop at the destination or use True to loop.
  Both helpers pause with gameplay. Set room=True to restart on entry.
* `g.scoring(window=30,maximum=5,limit=32767)` adds score, combo and combo_left.
  Call `hr_award(10)` for a hit. Consecutive hits within the window raise the multiplier to
  maximum. Call `hr_break_combo()` for a miss. Include score in a HUD or save as any other field.
