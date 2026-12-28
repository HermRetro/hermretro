# Bare C checks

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
