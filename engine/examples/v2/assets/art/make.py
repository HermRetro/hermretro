"""A tiny playable scene. Replace any of these drawings with your own images."""

from random import Random

from PIL import Image, ImageDraw

from kit import rgb, rows, scene, songs, sprite, write


def coast():
    image = Image.new("RGB", (320, 144))
    draw = ImageDraw.Draw(image)
    rng = Random(7)
    for y, tone in enumerate(("302858", "483870", "684878", "985878", "d87878", "f8a080", "f8c890")):
        draw.rectangle((0, y * 16, 319, 143), fill=rgb(tone))
    for _ in range(76):
        x, y = rng.randrange(320), rng.randrange(52)
        draw.point((x, y), fill=rgb("f8d8a0"))
    draw.ellipse((96, 34, 130, 68), fill=rgb("fff0b0"))
    for x, y in ((6, 50), (81, 61), (143, 39), (212, 54), (279, 44)):
        for dx, dy, length in ((0, 2, 35), (5, 0, 18), (28, 5, 14)):
            draw.line((x + dx, y + dy, x + dx + length, y + dy), fill=rgb("f8b088"))
    for y, color in ((101, "884870"), (110, "583868"), (121, "303058")):
        for x in range(-16, 322, 16):
            peak = y - rng.randrange(8, 33)
            draw.polygon([(x - 22, y), (x, peak), (x + 5, peak), (x + 26, y)], fill=rgb(color))
        draw.rectangle((0, y, 319, 143), fill=rgb(color))
    draw.rectangle((0, 116, 319, 143), fill=rgb("403858"))
    for _ in range(100):
        x, y = rng.randrange(320), rng.randrange(117, 144)
        draw.line((x, y, x + rng.randrange(2, 12), y), fill=rgb("986888" if abs(x % 144 - 108) < 16 else "584878"))
    return image


def skiff(fin):
    body = rows(
        """
        ................
        ................
        .......###......
        ......#oo##.....
        ..##..#oOo##....
        ..#o###oooO###..
        ...#OooooooOOO#.
        .oo#OOOooooOOO#.
        ...##OOOOOO###..
        .....######.....
        ................
        ................
        """,
        {"#": "181028", "o": "fff8c8", "O": "f06838"},
    )
    draw = ImageDraw.Draw(body)
    draw.line((6, 8, 3, fin), fill=rgb("181028"), width=3)
    draw.line((6, 8, 3, fin), fill=rgb("f06838"))
    return body


scene("coast", coast())
sprite("ship", fly=[skiff(10), skiff(6)])
sprite(
    "star",
    glow=rows("...#.... ..#o#... ..#o#... ##ooo##. ..#o#... ..#o#... ...#....", {"#": "188898", "o": "d8fff8"}),
)
songs("assets/art/music.song")
write()
