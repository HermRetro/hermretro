# Simulate terrain

```python
g.room("yard", ["s..~..ftt.", "..........", "##########", "!www.ww..."])
g.simulate(sand="s", water="~", fire="f", fuel="t", wire="w", live="W", source="!")
g.on("pressed & J_A", "hr_put(0,24,TERRAIN_empty)")
```

Supply only the materials you need. Define their tiles first for custom art. Otherwise
the simulation provides them. Use wire, live and source together. Fire burns out and
ignites adjacent dry fuel. Water quenches fire. Sand can sink through water. Power only
reaches connected wires. Test live wires with `hr_at(x,y) & MAT_TRIGGER` using the default art.

Set `room="yard", area=(2,3,8,4)` for a tile rectangle within a larger room. The default
is the whole room. One rectangle per room, a shared legend and up to 128 cells total.
Each cell may need one persistent change. Set g.use("world",changes=...) to leave extra
space for other edits. An exhausted log refuses a whole patch and sets material_blocked.
Enter another room to suspend this pass. Re-enter to continue from the actual map.

`pause=2` waits two updates after each pass. A pass reads, resolves and publishes
over multiple updates. An outside edit cancels stale work. Set `g.use("materials",work=6,writes=6)`
to tune the per-update work and the maximum patch size. Watch material_steps,
material_changes, late and overflow. Use five or more writes with fire.

[Plates and gates](puzzles.md) · [Room buffers](buffers.md)
