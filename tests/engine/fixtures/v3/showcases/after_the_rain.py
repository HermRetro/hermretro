"""After the Rain. Hold A to feed the mountain spring or B to drain the pool."""

from hermretro import Game
from PIL import Image, ImageDraw


def valley():
    ink, teal, fern = "#111b37", "#224358", "#3e7876"
    night, lilac, pink, gold, sun = "#353962", "#816a94", "#d67e87", "#f5af74", "#ffe8aa"
    paper = Image.new("RGB", (160, 144), night)
    pen = ImageDraw.Draw(paper)

    # The low sun and long, broken banks of cloud.
    for y, tone in [(12, lilac), (28, pink), (40, gold)]:
        pen.rectangle((0, y, 159, 86), tone)
        for i in range(0, 160, 4):
            pen.point((i, y - 1), tone)
            pen.point((i + 2, y - 2), tone)
    pen.ellipse((84, 13, 115, 44), sun)
    for x, y, width, color in [
        (21, 6, 24, lilac),
        (26, 5, 14, lilac),
        (40, 9, 21, lilac),
        (72, 18, 22, pink),
        (96, 19, 8, pink),
        (112, 26, 37, lilac),
        (118, 25, 24, lilac),
        (67, 35, 26, gold),
        (77, 36, 25, gold),
        (16, 29, 48, gold),
        (42, 27, 13, gold),
        (70, 29, 9, gold),
    ]:
        pen.line((x, y, x + width, y), color)
    for x, y in [(49, 4), (61, 15), (70, 6), (129, 8), (28, 19), (141, 15), (112, 4)]:
        pen.point((x, y), sun)

    pen.polygon(
        [
            (0, 55),
            (24, 29),
            (41, 47),
            (63, 24),
            (83, 43),
            (88, 40),
            (100, 52),
            (128, 40),
            (160, 56),
            (160, 110),
            (0, 110),
        ],
        lilac,
    )
    pen.polygon([(42, 46), (63, 24), (59, 37), (53, 38), (47, 48)], pink)
    pen.polygon([(53, 35), (63, 24), (73, 34), (66, 31), (64, 34), (60, 31)], gold)
    pen.polygon([(0, 52), (33, 41), (65, 61), (79, 54), (99, 65), (156, 36), (160, 85), (0, 92)], night)

    def pine(x, ground, height, shade, edge):
        tip = ground - height
        pen.line((x, tip, x, ground), shade, 2)
        for i in range(1, 6):
            base = tip + height * (2 * i + 1) // 12
            radius = max(1, height * (i + 1) // 38)
            peak = tip + height * (i - 1) // 7
            pen.polygon([(x, peak), (x + radius, base), (x, base - 1), (x - radius, base)], shade)
            pen.line((x - radius, base, x - radius // 2, base - (base - peak) // 2), edge)
            for j in range(-radius + 1, radius, 3):
                pen.line((x + j, base - 2, x + j - 1, base + 1), shade)

    for i in range(16):
        pine(10 * i + 3, 81, 10 + (i * 7) % 16, teal, teal)
    pen.polygon([(0, 67), (45, 75), (75, 83), (97, 78), (129, 72), (159, 63), (159, 143), (0, 143)], teal)
    for x, h in [(10, 68), (26, 46), (105, 23), (118, 39), (129, 44), (141, 41)]:
        pine(x, 86, h, ink, fern)

    # A timber cabin with a copper roof and four lit panes.
    pen.rectangle((58, 49, 63, 65), ink)
    pen.rectangle((59, 50, 61, 61), pink)
    pen.rectangle((37, 65, 76, 87), ink)
    for y in range(68, 86, 3):
        pen.line((38, y, 75, y), night)
    pen.polygon([(31, 68), (48, 50), (67, 50), (81, 68)], ink)
    pen.polygon([(49, 52), (66, 52), (77, 65), (61, 65)], pink)
    for i in range(4):
        pen.line((51 + i * 2, 54 + i * 3, 66 + i * 2, 54 + i * 3), lilac)
    pen.line((33, 68, 48, 52, 61, 67, 80, 67), gold)
    pen.rectangle((38, 70, 75, 80), ink)
    for x in (41, 46, 65, 70):
        for y in (71, 76):
            pen.rectangle((x, y, x + 3, y + 3), sun)
    pen.rectangle((54, 71, 60, 85), lilac)
    pen.rectangle((55, 72, 59, 85), ink)
    pen.point((58, 79), gold)
    for y in (86, 89, 92):
        pen.line((54 - (y - 86), y, 60 + y - 86, y), gold)
    pen.rectangle((0, 96, 159, 143), ink)
    for x, y in [(0, 81), (121, 77), (16, 91), (118, 96), (0, 131), (122, 124)]:
        pen.ellipse((x - 23, y, x + 27, y + 30), ink)
        pen.arc((x - 23, y, x + 27, y + 30), 185, 306, fern, 2)
    for x, h in [(20, 65), (4, 104), (146, 105), (159, 94)]:
        pine(x, 110, h, ink, teal)
    for x in range(2, 160, 3):
        y = 138 + (x * 3) % 5
        if x < 38 or x > 121:
            y = 93 + ((x * 5) % 33)
        pen.line((x, y, x + 2, y - 3), fern)
        if x % 4 == 0:
            pen.point((x + 2, y - 4), gold)
    # Stones, moss and rushes follow the two banks down to the pool.
    for x, y, r in [
        (10, 125, 10),
        (22, 122, 9),
        (30, 132, 9),
        (37, 126, 4),
        (131, 124, 10),
        (147, 133, 14),
        (155, 121, 9),
    ]:
        pen.ellipse((x - r, y - r, x + r, y), teal)
        pen.arc((x - r, y - r, x + r, y), 195, 303, fern, 2)
    for x, y in [(33, 121), (11, 114), (123, 115), (133, 128), (151, 122), (88, 99)]:
        for i, h in [(-3, 6), (0, 10), (2, 8), (4, 4)]:
            pen.line((x, y, x + i, y - h), fern)
        pen.line((x, y - 11, x, y - 14), gold, 2)
    return paper


g = Game("After the Rain", seed=852, sky=0, drops=0, level=29)
basin = ["L~ee~e~~eR", "ee~~ee~~ee", "e~ee~e~eee", "~~~~~~~~~~", "I~~~~~~~~J"]
markers = ["." * 20] * 12 + ["....." + row + "....." for row in basin] + ["." * 20]
g.background("valley", valley(), slots=7, markers=markers, terrain="~eLRIJ")
pool = "default"
# Four rounded banks stay solid while rain runs into the open cells.
bank = ["00000002", "00000111", "00001111", "00111111", "00211111", "01111111", "01111111", "11111111"]
for left, right, pattern in (("L", "R", bank), ("I", "J", bank[::-1])):
    g.terrain(left, pattern, "solid", pool)
    g.terrain(right, [row[::-1] for row in pattern], "solid", pool)
g.terrain("e", ["00000000"] * 8, "", pool, name="basin")
g.animated_tile(
    "ripples",
    [
        "11111111 11000111 11111111 11111221 11111111 21111111 11111111 11111111",
        "11111111 11111001 11111111 22111111 11111111 11121111 11111111 11111111",
    ],
    pool,
    speed=14,
)
g.terrain("~", "ripples", "water", name="pool")
g.simulate(water="~", empty="e", area=(5, 12, 10, 5), pause=2)
g.on("++sky==720", "sky=0")
# Only the spring and the outlet change the amount of water. Wait for the
# simulator to finish a pass so it can use the same terrain as the controls.
inlet = "!material_busy && !(held & J_B) && hr_get(80,96)==TERRAIN_basin"
g.on("sky<240 && drops<11 && " + inlet, "if(hr_put(80,96,TERRAIN_pool)) { ++drops; ++level; }")
g.on("(held & J_A) && " + inlet, "level+=hr_put(80,96,TERRAIN_pool)")
g.on("(held & J_B) && !material_busy && hr_get(80,128)==TERRAIN_pool", "level-=hr_put(80,128,TERRAIN_basin)")
g.lighting.tint("storm", "161d52", strength=3, scope="background")
g.lighting.cycle([("storm", 240), ("base", 480)], every=8)
shine = "000000 549688 ffad66 ffe8aa"
g.sprite(
    "glimmer",
    [
        "........2222....",
        "...1111.........",
        ".........33.....",
        "...2222.........",
        "................",
        "......233222....",
        "................",
        "...11...........",
        "...........2....",
        "......22........",
        "................",
        "....11..........",
        "................",
        "...........2....",
        "................",
        "................",
    ],
    shine,
)
g.draw("glimmer", "90+((ticks>>3)&1)", 109, when="sky>=260")
g.weather("rain", count=11, when="sky < 240", colors="000000 23566e 488199 91c1c4")
g.weather("dust", count=5, interval=5, when="sky >= 240", colors="000000 ff9352 ffe891 ffffd4")
g.check("storm", "-:40", level=31, weather_count=11, light_level=8, screen=True, overflow=0)
g.check("clearing", "-:380", level=36, weather_count=5, light_level=0, screen=True, overflow=0, dropped=0)
g.check(
    "returning",
    "-:850",
    level=40,
    weather_count=11,
    light_level=8,
    screen=True,
    overflow=0,
    late=0,
    drops=11,
    dropped=0,
    material_blocked=0,
)
g.check("outlet", "b:420 -:20", screen=True, level=12, late=0, dropped=0, overflow=0)
g.check("spring", "a:430 -:20", screen=True, level=42, late=0, dropped=0, overflow=0)
profile = g.build()
assert profile["artwork"]["valley"]["lostEdges"] == 0
assert profile["artwork"]["valley"]["terrainCells"] == 50
