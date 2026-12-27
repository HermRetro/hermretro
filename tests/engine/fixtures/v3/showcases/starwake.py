"""Starwake. Strafe to break the shield wing and silence the red cannon."""

from math import hypot
from random import Random

from hermretro import Game
from PIL import Image, ImageDraw

g = Game("Starwake", seed=103)
night = "#10122e"
image = Image.new("RGB", (160, 144), night)
draw = ImageDraw.Draw(image)
rng = Random(56)
for y in range(8, 143):
    # Interleaved banks of indigo vapor.
    edge = 66 - y // 2 + ((y // 9) % 3) * 7 + rng.randrange(4)
    for x in range(edge):
        if x < edge // 2 or rng.randrange(6) == 0:
            draw.point((x, y), "#222855")
for _ in range(95):
    x, y = rng.randrange(160), rng.randrange(138)
    if x < 88 or y >= 64:
        draw.point((x, y), rng.choice(["#456798", "#afdcff", "#456798"]))
for x, y in ((48, 76), (86, 55), (15, 29), (137, 87), (71, 11)):
    draw.line((x - 1, y, x + 1, y), "#456798")
    draw.line((x, y - 2, x, y + 2), "#456798")
    draw.point((x, y), "#afdcff")
# A ringed world and the ice caps along its terminator.
for y in range(64):
    for x in range(95, 160):
        if hypot(x - 128, y - 31) < 24:
            shade = hypot(x - 115, y - 25)
            draw.point((x, y), "#502759" if shade > 23 else "#ffce8b" if (x // 12 + y) % 8 < 3 else "#e77576")
for i in range(3):
    draw.line((92, 48 - i, 159, 22 - i), ["#502759", "#ffce8b", "#e77576"][i])
g.background("sky", image, protect="10122e", slots=6)
blue = "000000 2872b4 65edec ffe8ab"
gold = "000000 9d3563 fe6844 ffe588"
g.sprite("dart", "...33... ...33... ..2332.. 1.2112.1 12233221 22211222 31.22.13 ...11...", blue)
g.sprite("plasma", "...33... ...33... ...22... ...22... ...11... ...11... ........ ........", blue)
g.sprite("wing", "2......2 22....22 12222221 .113311. .112211. ..1221.. ..3..3.. .1....1.", gold)
g.sprite("fold", "........ ........ 22222222 .113311. .212212. 21.11.12 .3....3. ........", gold)
g.sprite(
    "gun", "..222222.. .23311332. 2332222332 2113333112 2211111122 .12222221. ..223322.. ....33....", gold
)
g.sprite("orb", "........ ...22... ..2332.. .233332. .233332. ..2332.. ...22... ........", gold)
g.use("combat", slots=6, grace=36)
player = g.player(at=(76, 112), sprite="dart", health=2)
player.attack("shot", direction="up", speed=12, cooldown=9, repeat=True, sprite="plasma")
wing = g.prefab("swarm", role="enemy", sprite="wing", behavior="formation", distance=14, speed=2, delay=2)
wing.animation("idle", "wing fold", speed=9).drop("downed")
for x, y in [(30, 56), (53, 44), (99, 44), (122, 56)]:
    g.spawn(wing, at=(x, y))
gun = g.enemy("cannon", sprite="gun", at=(75, 23), behavior="still", distance=144, health=2)
gun.attack("shot", sprite="orb", telegraph=10, cooldown=50, speed=2).drop("downed")
explosion = g.sfx("burst", "13>4 7 v8-2")
sparks = g.burst("sparks", "other->x", "other->y", count=3, colors=blue)
for target in (wing, gun):
    target.on_defeat(explosion, sparks)
g.on("pressed & J_A", g.sfx("bolt", "B6>G3 5 v7-2"))
g.on("downed==5", "won=1")
g.hud("HULL {hero.health}    WING {downed}/5", when="!lost && !won")
g.hud("   FLEET SAFE", when="won")
g.hud("  LOST    A RETRY", when="lost")
g.check("opening", "-:30", screen=True, downed=0, lost=0)
g.check("cannon", "a:52", screen=True, downed=1)
g.test("retry", "-:280").expect(lost=1).then("a:4 -:10", lost=0, hero={"health": 2}, downed=0)
salvo = "a:75 a+left:32 a:80 a+right:61 a:115"
g.measure(
    "strafe", salvo, observe={"event": "downed"}, max_late=0, expect={"won": 1, "downed": 5, "overflow": 0}
)
g.check("clear", salvo, screen=True, won=1, late=0)
g.test("rescue", salvo, screen=True).expect(won=1, downed=5, dropped=0, particle_drops=0, late=0).then(
    "start:5 -:10", downed=0, won=0, lost=0, hero={"health": 2}
)
g.build()
