# Bare C checks

Include `"coordinates.h"` in new V3 games. `hr_coord_t x=HR_Q4(159);` stores signed
sixteenths from −2048 to just under 2048 pixels. Use `HR_PX4(x)` for drawing.
For a large map use `hr_world_t x=HR_Q8(5000);` and `HR_PX8(x)`.
Keep the scale consistent when adding velocity. Check 127, 128, 159 and both offscreen edges.

For a PNG use `chromatic_graphics_to_c`. For hand-packed graphics, pair low then high
bytes **on every row**. Bit 7 is the left pixel. Test an asymmetric glyph before
generating the full font. This converter takes eight rows of eight palette indices.

```python
def tile(rows):
    if len(rows) != 8 or any(len(row) != 8 or set(row) - set("0123") for row in rows):
        raise ValueError("Use eight strings of eight digits from 0 to 3")
    data = bytearray()
    for row in rows:
        for bit in (0, 1):
            data.append(sum(((int(c) >> bit) & 1) << (7-x) for x, c in enumerate(row)))
    return bytes(data)

assert tile(["10000002","30000000"] + ["00000000"]*6) == bytes([128,1,128,128]) + bytes(12)
```

Write play-routes.json in the game root. Build directly. Each step pairs held inputs with 1–8 integer expectations on visible globals.

```json
{
  "idle": [["-:60", {"knots":0}]],
  "stitch": [["a:4 -:8", {"knots":1}], ["a:4 -:8", {"knots":2}]],
  "hold": {"steps":[["a:60", {"knots":1}]], "screens":[0]}
}
```

Use up to eight sequential steps and two screens by step index. A search such as `{"solve":{"moves":["a:4 -:8","b:4 -:8"],"expect":{"knots":2}}}` reserves 3,600 frames plus setup. File and generated checks share the limits.

[Interpret the result or replay](replay.md)

For a [display or input check](replay.md#prove-an-interaction), add a third item to a fixed step.
Use `["a:4 -:8",{"lit":1},{"without":"a","region":[32,56,8,8],"audio":true}]`.
To match the opening fields and picture repeat those expectations and use `{"sameAs":0}`.
To check an ending panel, use `{"nonblank":true,"region":[32,56,96,16],"minimum":12}`.
Add `"changedFrom":0` to also require 12 changed pixels since step zero.
For exact two-color shapes add `mask` with one binary string per row (up to eight). For example, `{"nonblank":true,"region":[40,56,3,3],"mask":["010","101","111"]}` expects the same color at every 1 and a second color at every 0.
