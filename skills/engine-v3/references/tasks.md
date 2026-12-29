# Concurrent scripts

```python
from hermretro import Game
g=Game(laps=0)
g.room("hall")
g.actor("guard", at=(16,40))
go=g.task("patrol", ("walk","guard",48,40,16), ("wait",5),
    ("walk","guard",16,40,16), ("do","laps=++local->count"),
    local={"count":0}, room="hall", start=False, loop=True)
g.controls(a=go, b="hr_task_stop(TASK_patrol)", phase="input")
g.test("round","a:1 -:37",sync=True).expect(laps=1,tasks={"patrol":{"count":1}}).then(
    "b:3 -:40",laps=1,tasks={"patrol":"stopped"})
g.build()
```

Each task runs one step per gameplay update, in declaration order. Define up to 128 tasks.
Auto-start on room entry unless `start=False`. Omit `room` for every room. A new start resets
locals, a loop keeps them. Starting an active task returns zero. Tasks started by tasks wait one tick.

Use `hr_task_start`, `hr_task_pause`, `hr_task_resume`, `hr_task_stop`, `hr_task_active` with `TASK_patrol`.
Finish runs `finish=` once. Stop, room exit (even paused) or a failed walk runs `cancel=` once.
Inspect `tasks={"patrol":"running"}` or a dict of `state`, `step`, `frame` and locals. States are
idle, running, paused, done, stopped and failed. Rewind restores tasks. Loading reenters the room.
Use `("stop",)` to cancel the current task, including a repeating one.
Use `("require",g.camera.limit(0,0,80,0))` to fail a task if an operation returns zero.
For a persistent camera mark, `("focus",184,72,0.5)` moves the center half a pixel per
update, then holds. Use 0 to jump. Dynamic coordinates are C strings sampled once.
Release with `("track",)`.

* `("move","guard",56,24,{"order":"vertical","speed":1.5,"collide":"walls actors"})`
  sweeps to world pixels. Omit the dictionary for horizontal first, wall checks and the
  actor's speed. Use `"diagonal"` to move both axes together or `"lock":"x y"` to keep facing.
* `("move_by","guard",-8,0)` is relative. A collision stops that axis and sets the actor's
  `hits` bits. With `"collide":"actors"`, add `"stop_on_actor":True` to stop the whole path on contact.
  `"bounds":"visible"` lets a body cross the room edge while keeping a pixel inside. Wall checks still apply.
  `("cancel_move","guard")` releases it and lets the previous task continue.

* Bind a press with `g.listen("open",("do","++keys"),button="a b")`. The button stays consumed
  until release unless `consume=False`. Detach with `hr_unlisten(J_A)`.
* Use `arm=g.listen("bell",("do","++rings"),timer=(1,60),start=False)` then `g.controls(a=arm)`.
  Timers 1–4 repeat every 1–65535 updates. `hr_reset_timer(1)` restarts the countdown.
  `hr_cancel_timer(1)` disarms it. Busy callbacks skip a firing.
* Both forms bind on room entry unless `start=False`. Run the returned action to rebind.
  Rebinding leaves a running callback alone. Use `room=` to limit the listener to one room.

Use `("label","retry")` and `("jump","retry")` for named branches within one script.
Labels are unique and cost no step. Each jump yields once. Prefer `if` and `while` for simple branches.

Use [sequence steps](scenes.md) except parallel. Add `("join","patrol")` to wait while active or
`("press","a")` to consume a press once. Avoid circular waits. A busy walk or pan waits its turn.
Use `("track",)` to release the camera. Pause holds ownership. A dialogue suspends gameplay.
A cutscene can borrow the camera, and cancels if its actor is already walking for a task.
Read `camera_task`, `dialogue_task` and `input_task` (consumed this update). Zero means unowned.

Use `("lock",)` and `("unlock",)` around a cutscene to hold player movement and other tasks.
For a locked opening use `g.task("intro", *steps, locked=True)`. Its first step runs on the same tick as the lock.
A join yields to other tasks while keeping movement blocked. Locks nest and release on exit or
cancellation. For player controls alone use `("controller",False)`, then `("controller",True)`.

A task with `handle="worker"` stores its ID there until finished or stopped, then sets the high bit.
Another task can use `("terminate","worker")`. Each task runs once at a time. To limit a repeating
action use `g.state(ready=0)` and `("rate","ready",30,[("do","++hits")])`. The field stores the
next allowed tick, with delays up to 32767.

With `g.save.enable()`, add `("save","bridge",0,[("do","++written")],[("do","++loaded")])` to a
task without locals. Reusing the slot with `hr_restore(0)` runs the load branch and continues
after the bookmark. Keep the label stable across edits. Other room tasks start fresh.
Use saved fields for progress. A failed write fails the task and keeps the old record.
