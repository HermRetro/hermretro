"""Glasshouse. A seed and its delayed mirror open two greenhouse shutters."""

from hermretro import Game

g = Game("Glasshouse", seed=32)
g.use("local.echo", delay=48)
glass = "11192c 193855 236481 65bfc6"
moss = "121830 174048 32805d 8ccf87"
white = "101626 256087 74ccdc e2ffcd"
amber = "221828 9b4155 f48c44 ffe471"
berry = "241931 753866 d65467 ff977d"

# The dome and vines are solid walls. The glass rails carry two seeds in opposite directions.
g.terrain("|", "11121111 11121111 11121111 11121111 11121111 11121111 11121111 11121111", "solid", glass)
g.terrain("/", "11111122 11111221 11112211 11122111 11221111 12211111 22111111 21111111", "solid", glass)
g.terrain("!", "11111111 11111111 11211111 11221111 11121111 11111111 11111211 11111111", "solid", glass)
g.terrain("v", "00111100 03321100 00221330 00012200 02211000 00211220 00011200 00010000", "solid", moss)
g.terrain("f", "00020000 00232000 02333220 00222000 00010000 00011220 02212000 11211111", "solid", berry)
g.terrain("-", "22222222 11111111 11111111 11111111 11111111 11111111 11111111 22222222", "", glass)
g.terrain("X", "23333332 21211212 22111122 21211212 21122112 21211212 22111122 23333332", "solid", berry)
for tile, color in (("p", amber), ("q", white)):
    g.terrain(tile, "23333332 32111123 21122112 21233212 21233212 21122112 32111123 23333332", "", color)

g.sprite("day", "..2222.. .233332. 23133132 23133132 23333332 .232232. ..2112.. .22..22.", amber)
g.sprite("dew", "..2222.. .233332. 23133132 23133132 23333332 .233332. ..2222.. ...22...", white)
g.sprite("exit", "...3.... .232232. 32322323 23233232 .232232. ...33... .223.... ...322..", moss)
g.sprite("glow", "...33... .2.33.2. ..2332.. 23333332 23333332 ..2332.. .2.33.2. ...33...", amber)

garden = g.world.layout(20, 18, "!")
for x in range(0, 20, 4):
    garden.rect(x, 0, 1, 18, "|")
    for i in range(4):
        garden.rect(x + i, 3 - i, 1, 1, "/")
garden.scatter("v", over="!", chance=15)
garden.rect(0, 15, 20, 2, "v").rect(0, 14, 20, 1, "f")
garden.rect(1, 4, 18, 1, "-").rect(1, 12, 18, 1, "-")
for x in (5, 15):
    garden.stamp(x, 4, ["q"])
for x in (10, 15):
    garden.stamp(x, 12, ["p"])
g.room("dome", garden)
g.player(sprite="day", controller="topdown", speed=1, at=(16, 96))
g.door("bloom", at=(144, 96), sprite="exit")
twin = g.actor("twin", at=(136, 32), sprite="dew")
pad = "hrp_local__echo_pad"
twin.on(f"{pad} & J_RIGHT", "hr_slide(other,-1,0)", phase="update")
twin.on(f"{pad} & J_LEFT", "hr_slide(other,1,0)", phase="update")


def lock(name, gold, blue, x):
    sun = g.puzzle.plate(name + "_sun", at=(gold, 12), roles="player")
    moon = g.puzzle.plate(name + "_moon", at=(blue, 4), roles="actor")
    both = g.puzzle.connect(name + "_both", sun, moon, latch=True)
    g.puzzle.gate(name, both, at=(x, 12), closed="X", opened="-")
    g.on(name, g.sfx("chime" + name, "D5>A5 7 v7-1"), edge="rise")
    g.draw("glow", x * 8, 64, when=name)


lock("east", 10, 15, 12)
lock("west", 15, 5, 17)
g.hud("MATCH GOLD AND BLUE", when="!east", align="center")
g.hud("PAUSE THEN MOVE", when="east && !west", align="center")
g.hud("REACH THE FLOWER", when="west && !won", align="center")
g.hud("GLASSHOUSE", when="won", align="center")
g.check("dome", "-:30", screen=True, east=0, west=0, won=0)
g.check("before", "right:40", hrp_local__echo_pad=0, east=0, won=0)
g.check("pair", "right:65", screen=True, east=1, west=0, won=0)
g.check("wait", "right:172", east=1, west=0, won=0)
g.check("open", "right:96 -:40 right:44", screen=True, east=1, west=1, won=1, overflow=0)
g.check("reset", "right:75 start:5 -:32", east=0, west=0, won=0, hrp_local__echo_pad=0)
g.world.strict = True
g.build()
