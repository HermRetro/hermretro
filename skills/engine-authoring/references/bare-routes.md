# Bare C routes

In [play-routes.json](bare.md#rom-checks) a search such as `{"solve":{"moves":["a:4 -:8","b:4 -:8"],"expect":{"knots":2}}}` checks 1–8 globals. It reserves 3,600 frames plus setup. File and generated checks share the limits.

A third item on a fixed step checks the picture or proves an input.

* `["a:4 -:8",{"lit":1},{"without":"a","region":[32,56,8,8],"audio":true}]` compares against no A.
* Repeat the opening expectations with `{"sameAs":0}` for a reset.
* `{"nonblank":true,"region":[32,56,96,16],"minimum":12,"changedFrom":0}` requires 12 pixels outside the dominant color and 12 changed since step zero. Omit `changedFrom` for just the panel.
* For exact two-color shapes use up to eight binary rows. `{"nonblank":true,"region":[40,56,3,3],"mask":["010","101","111"]}` expects one color at every 1 and another at every 0.

[Read results and replay](replay.md)
