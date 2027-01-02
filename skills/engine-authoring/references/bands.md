# Moving backdrop bands

```python
g.terrain("c", clouds, colors="sky")
g.band(0, ["c...", ".c.."], parallax=4, drift=1, every=8)
g.band(96, ["c...", ".c.."], parallax=4, reflect=True, wave=3)
```

Give the starting screen y in multiples of 8 and non-overlapping rows of 1, 2, 4, 8, 16 or 32
terrain symbols. A band draws scenery in place of the map on those rows. It leaves collision alone.
Use parallax 0 for fixed, 1 for camera speed, or 2, 4, 8, 16 for slower scrolling. Drift adds pixels every
interval. Reflect mirrors the supplied scenery vertically. Wave varies its horizontal offset by up to eight
pixels for water or heat. A false `when` restores the underlying world. The HUD and bands share 32
tile rows. Color bands and full-screen stills each need the LCD interrupt, so choose one per game.
