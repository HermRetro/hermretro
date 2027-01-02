# Large machinery and bosses

```python
g.player(at=(36,56)).attack("melee", reach=18)
m = g.machine("mill", ["#"*13]*9, at=(7,4))
m.part("arm", offset=(-8,40), behavior="vertical", distance=12)
m.weakpoint("core", offset=(-4,24), health=2).drop("broken")
m.variant("open", [" "*13]*3 + ["..."+" "*10] + [" "*13]*5)
g.on("broken == 1", "if (" + m.show("open") + ") broken = 2")
```

The body uses terrain symbols at a tile position in the first room, or pass room by name. Components
take pixel offsets and normal actor options. Give weak points their own health, attacks, clips and boxes.
A space in a variant restores the original body cell, a dot clears it. Use `m.show()` to reset the body.
The call returns zero if the room differs or the full change will not fit. Size the persistent tile log
with `g.use("world", changes=32)`. Inspect `machine_writes` and `machine_refused`.
