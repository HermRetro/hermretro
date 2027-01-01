"""A shared cartridge for the V3 color handheld and SGB probes."""

from hermretro import Game

g = Game(target="compatible", device=0, seen=0)
base = "ffffff aaaaaa 555555 000000"
red = "ffffff ff0000 771111 330000"
green = "ffffff 00ff00 005500 001100"
blue = "ffffff 0000ff 000055 000011"
g.sgb.style("sky", base, red, green, blue, areas=[(1, 0, 18, 3, 1), (4, 2, 2, 3, 2), (19, 17, 1, 1, 3)])
night = g.sgb.style("night", base, blue, areas=[(1, 3, 2, 2, 1)])
spot = g.sgb.area(1, 0, 4, 2, 2)
# More than 128 unique tiles. The top and bottom bands use solid known
# colors. A fourth ink in the patterned band exercises the high planes.
frame = []
for y in range(224):
    row = "1" * 256
    if 8 <= y < 48:
        row = (
            "41111112" * 32 if y % 8 == 0 else "".join(f"{32 * (y // 8) + x:08b}".replace("0", "2") for x in range(32))
        )
    if y >= 208:
        row = "3" * 256
    frame.append(row)
g.sgb.border(frame, palettes="ff0000 00ff00 0000ff ffff00")
g.background("panel", g.canvas(160, 144, base).rect(0, 0, 160, 144, 1))
g.on("1", "device=hr_sgb ? 4 : HR_GBA ? 3 : HR_CGB ? 2 : 1", phase="init")
pools = g.sgb.region(4, 5, 8, 6, fill=1, border=2, outside=3)
exchange = g.sgb.recolor(1, green, red)
single = g.sgb.recolor(3, green)
g.controls(
    a=spot + "; seen=1", b=night + "; seen=2", select=exchange + ";" + pools + "; seen=3", start=single + "; seen=4"
)
g.check("portable", "a:8 -:20 b:8 -:20", device=2, seen=2, hr_sgb=0)
g.build()
