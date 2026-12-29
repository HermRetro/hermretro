"""The camera crosses tile 31 and both VRAM banks contribute to the sheet."""

from hermretro import Game

g = Game()
view = g.canvas(320, 144, "000000 ff0000 0000ff ffffff").rect(0, 0, 320, 144, 1)
for row in range(18):
    for col in range(40):
        x, y = col * 8, row * 8
        n = row * 20 + (col - 18) % 20
        view.pixel(x, y, 3)
        for k in range(9):
            if n & (1 << k):
                view.pixel(x + 1 + k % 3, y + 1 + k // 3, 3)
g.background("chart", view, local=True)
g.ui.fill(1, rows=4)
g.ui.font("bars", ["01230123"] * 8, first=65, default=True)
ink = g.ui.draw("A" * 20, 0, 1, layer="overlay")
g.native("camera_x=144;" + ink + ";", phase="enter")
# Mirror the first physical cell vertically and horizontally.
g.native(
    """VBK_REG=VBK_ATTRIBUTES;
set_vram_byte((uint8_t *)0x9812, get_vram_byte((uint8_t *)0x9812) | 0x60);
VBK_REG=VBK_TILES;""",
    phase="render",
)
g.controls(a=g.printer.capture(margin=4), start=g.printer.capture("overlay", y=1, height=2, invert=True))
g.check("absent", "-:18 a:5 -:100", print_state=5, print_strips=0, camera_x=144, overflow=0)
g.build()
