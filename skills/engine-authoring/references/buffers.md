# Temporary room memory

Use `room.buffer` for work arrays needed in one room. Give each a unique name.
Use `u8` (default), `i8`, `u16`, `i16` or `bool`. The return value is the C name.

```python
dock = g.room("dock")
loft = g.room("loft")
dock.buffer("ripples", 240)
loft.buffer("sparks", 96, "i16")
g.on("stage == ROOM_dock && (pressed & J_A)", "BUF_ripples[0] = 32")
```

These share 240 bytes. Only access each array in its own room. It starts at zero
on every entry, including loads. Rewind restores it. Use game fields or plugin state
for values that should survive a visit to another room.
