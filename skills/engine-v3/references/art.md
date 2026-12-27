# Sprites and tiles

`g.sprite("moth","1......1 21.33.12 23133132 22333322 .213312. ..1331.. .1.33.1. ...11...", "10182e 346483 79ccad ffe7aa")` defines a pose. Give rows separated by spaces, an array of rows or an RGBA PNG path. Pixel zero or a dot is transparent in sprites. Each other digit selects one of three colors. Give a palette a reusable name with g.palette(name, colors). PNGs map to the nearest available colors. Check the result on the ROM.

`g.draw("moth","hrp_drift_x","hrp_drift_y")` draws it at a screen position. Use integer coordinates or short C expressions. Pass S_FLIPX or S_FLIPY as a C expression for the optional flip argument. Native code uses hr_draw(POSE_moth,x,y,0). Select sprite_height=8 or 16 once per game. Empty pieces disappear, mirrored and repeated pieces share patterns. Use g.tile(name, rows, colors) for one 8 by 8 tile.

Call `g.paint("stone",3,4)` to display a previously defined tile at map cell (3,4).
It uses `hr_cell(3,4,TILE_stone,PAL_stone)`. Prefer terrain for whole rooms or collision changes.
`g.art.swap("blue","moth","091427 4967b1 83b3e8 dbffff")` shares sprite patterns across colors.
