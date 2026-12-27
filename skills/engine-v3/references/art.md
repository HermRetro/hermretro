# Sprites and tiles

`g.sprite("moth","1......1 21.33.12 23133132 22333322 .213312. ..1331.. .1.33.1. ...11...", "10182e 346483 79ccad ffe7aa")` defines a pose. Give rows separated by spaces, an array of rows or an RGBA PNG path. Pixel zero or a dot is transparent in sprites. Each other digit selects one of three colors. Give a palette a reusable name with g.palette(name, colors). PNGs map to the nearest available colors. Check the result on the ROM.

`g.draw("moth","hrp_drift_x","hrp_drift_y")` draws it at a screen position. Use integer coordinates or short C expressions. Pass S_FLIPX or S_FLIPY as a C expression for the optional flip argument. Native code uses hr_draw(POSE_moth,x,y,0). Select sprite_height=8 or 16 once per game. Empty pieces disappear, mirrored and repeated pieces share patterns. Use g.tile(name, rows, colors) for one 8 by 8 tile.
