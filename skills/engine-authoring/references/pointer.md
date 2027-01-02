# Point and click

```python
from hermretro import Game
g=Game(found=0)
g.room("study")
g.pointer(at=(16,40))
g.hotspot("book","found=1",at=(40,40),size=(16,8))
g.hotspot("key","found=2",at=(40,40),when="found==1",priority=2)
g.test("inspect","right:12 a:5 -:4",sync=True).expect(found=1,focus="key").then(
    "a:4 -:6",found=2,focus="book",overflow=0)
g.build()
```

D-pad moves the tip in world pixels. Hotspots are optional. With targets, A selects once per press
and Select cycles enabled targets.
B runs `on_cancel=`. Remap `confirm`, `cycle` and `cancel`. Use None to disable cycling or cancel.
Use `sprite=` and `hover=` for custom cursors. Add `room=` for other rooms. Switch to ordinary
movement with `g.room(...,controller="topdown")` and spawn the same player there.

Give a marker or pixel pair and optional pixel size, or use `actor="moth"` for the first visible live
instance. Higher priority wins, then declaration order. `enter=` and `leave=` run when focus changes.
Use `hr_focus(HOT_book)` to jump to a selectable center. Check `focus="book"` or `pointer_focus=0`.
