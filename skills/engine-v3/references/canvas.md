# Drawing on a canvas

```python
sign=g.canvas(48,16,"171830 374875 ec8d56 ffefad")
sign.rect(0,0,48,16,2,outline=True).text(24,4,"PIER",align="center",shadow=1)
wall=g.tiles(sign,material="solid")
coast=g.world.layout(20,18).stamp(7,4,wall).stamp(7,12,wall)
g.room("dock",coast)
g.player(at=(64,64))
g.check("sign","up:25",hero={"y":48},screen=True)
```

* A canvas uses pixels. `c.pixel(x,y,ink)`, `c.line(x,y,x2,y2,ink)` and `c.stamp(x,y,".33. 3223",flip_x=True)` edit indexed rows. A dot preserves a pixel, zero paints 0.
* Define `g.palette(name,colors)`. Use bands on tile boundaries with `c.palette("sky",y=0,height=48)`. For [painted walls](art.md), use `g.background("bay",c,markers=rows,materials={"#":"solid","=":"ledge"})`.
* Use multiples of eight. A room canvas fits up to 65,535 cells, 4,096 pixels per side. Map stamps with `g.tiles` fit 4,096 cells. `g.tile(name,rows,colors)` defines one 8×8 tile. `g.paint(name,3,4)` draws it at cell (3,4).
* Use `c.rows` as sprite pixels. `g.art.swap("blue","moth","091427 4967b1 83b3e8 dbffff")` shares patterns. `g.draw` accepts `flip="S_FLIPX"`. Draw native overlays in `phase="render"` with `hr_draw(POSE_moth,x,y,0)`. Pause still redraws.

[Terrain](terrain.md) · [Art imports](images.md)
