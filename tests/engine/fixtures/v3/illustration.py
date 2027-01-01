from hermretro import Game
from PIL import Image

g = Game(back=0)
pic = Image.new("RGB", (160, 144))
for y in range(144):
    for x in range(160):
        c = (x // 40) * 4 + (x % 4)
        pic.putpixel((x, y), (c * 16, y // 8 * 12, 248 - (c * 16)))
g.background("base", Image.new("RGB", (160, 144), "#912414"))
g.player(at=(36, 48))
show = g.illustration("bands", pic)
g.on("pressed & J_SELECT", show + "; back=1")
g.check("detail", "select:10 -:72", screen=True, picture=1)
g.check("return", "select:12 -:25 a:8 -:32", screen=True, picture=0, back=1, overflow=0)
g.build()
