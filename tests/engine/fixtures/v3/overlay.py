"""Probe a moving cutoff with and without existing raster boundaries."""

import sys

from hermretro import Game

g = Game()
g.terrain("g", ["11111111"] * 8, colors="000000 00ff00 777777 ffffff")
g.terrain("b", ["11111111"] * 8, colors="000000 0000ff 777777 ffffff")
g.room("bay", ["g" * 20] * 18)
if sys.argv[1] == "bands":
    g.band(0, ["b"] * 3, drift=1)
    g.band(32, ["b"] * 3, wave=2)
g.ui.style(palette="ff0000 333333 777777 ffffff")
for i in range(5):
    g.hud(" ", row=i)
g.ui.overlay(x=16, y=16, cutoff=21)
g.controls(
    a="hr_overlay_cutoff(24)",
    b="hr_overlay_cutoff(37)",
    select="hr_overlay_slide(0,0,6); hr_overlay_cutoff(6)",
    start="hr_overlay_cutoff(0)",
)
g.check("cut", "-:40", hr_window_top=16, hr_window_bottom=21)
g.build()
