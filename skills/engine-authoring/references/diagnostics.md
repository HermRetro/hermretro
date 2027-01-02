# Diagnose a ROM

## Sprite and bank budgets

* `peak` counts the most sprites submitted, `dropped` rejected pieces, `late` extra VBlanks. Check `overflow` and moving poses. Even 11 pieces on one line can hide a sprite.
* `g.inspect()` estimates before writing. In the profile, `pressure` names costly systems and fixes. `rooms[name]` estimates linePeak (10), spritePeak (40) and actorsOnLine at initial placement.
* `chromatic_c_check {}` gives linked `budget` and `objectBytes.largestFiles`. Limit to `{"files":["src/atlas.c"]}` to study one file. Check gaps, libraries, stack, absolute addresses and unmeasured objects separately.

## Inspect a paused frame

```python
g.debug("power",room="dock",actors=["player","cell",2],tiles=[(32,64)],read=["score"])
```

Up to four views show the failing step or final success. `debug.image` marks contacts in cyan, pink and yellow, bodies in lavender, solids in blue, hazards in orange and triggers in green. Terrain comes from the expected room and live edits. A room mismatch leaves it blank. Use `terrain=False` to hide terrain or `screen=True` on the route for an unmarked copy.

Choose eight actors by slot or unique name, twelve screen points and eight variables. Room mismatch keeps numeric slots. Compare the last displayed camera with live fields, queues and audio. Simulation can be ahead.

[Return to a game](replay.md#after-an-edit) · [Measure timing](timing.md)
