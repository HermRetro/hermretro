# Sequences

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

The skip button runs `finish` immediately. Put required changes there, including any final actor positions.
Use `skip=None` to disable it. `hr_cancel_scene()` runs `cancel` instead. A scene owning a dialogue
releases both locks on cancellation. Inspect `scene`, `scene_frame` and `scene_result` (1 done, 2 skipped, 3 cancelled).
