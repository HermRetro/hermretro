"""Rustfall. Double-jump across a foundry conveyor and break the furnace eye."""

from hermretro import Game

g = Game("Rustfall", seed=203)
iron = "141226 2d2741 754458 cf6841"
brass = "241c34 66353f c95a3f f5b54f"
hot = "361837 9a3145 ff663a ffdb78"
mint = "111424 147385 55e0be fff4bb"
g.terrain("_", "11111110 10111110 11111110 11111110 11111110 11111110 11111010 00000000", "", iron)
g.terrain(":", "00121000 00121000 01122100 00121000 00121000 00121000 01122100 00121000", "", iron)
g.terrain("P", "11111111 21222212 11233211 11233211 21233212 21233212 11233211 11000011", "", iron)
g.terrain("=", "33333333 32222222 12112111 11111111 02000020 01000010 01000010 00000000", "solid", brass)
g.terrain("H", "11111111 32222221 32122121 32111121 32211221 32111121 31222221 11111111", "solid", iron)
g.terrain("U", "10000001 22000022 12200221 11222211 11222211 12200221 22000022 10000001", "", iron)
g.terrain("X", "22222222 23111112 21122112 21233212 21233212 21122112 21111132 22222222", "solid", brass)
g.terrain("V", "11111111 13333331 11111111 12222221 11111111 13333331 11111111 10000001", "solid", hot)
g.terrain("R", "11111111 12222221 12111121 12111121 12111121 12111121 12222221 10000001", "solid", iron)
g.terrain("~", "...2.... ..23...2 .2322.23 32332333 23333332 22332222 11111211 11111111", "hurt", hot)
g.sprite("helmet", "..3333.. .333333. 22222222 .123131. .122233. 22.22.3. .11222.. .33..33.", mint)
g.sprite("stride", "..3333.. .333333. 22222222 .123131. .122233. .22.223. .12221.. ...33...", mint)
g.sprite("fly", "..3333.. .333333. 22222222 .123131. .1222333 322222.. ..12213. ..3.....", mint)
g.sprite(
    "lift",
    " ".join(
        row * 3
        for row in ["33333333", "22222222", "11221122", "12211221", "22112211", "11111111", ".22..22.", "........"]
    ),
    brass,
)
g.sprite("exit", "..2222.. .233332. .233332. .331333. .333333. .233232. .233332. 22222222", mint)
g.sprite("iris", "..2222.. .233332. 23311332 23133132 23133132 23311332 .233332. ..2222..", hot)
g.sprite("hammer", "...11... ...12... 22222222 33333333 21122112 22222222 .11..11. ........", brass)
g.sprite("pulse", "........ ........ ..222... .233332. .233332. ..222... ........ ........", mint)
g.sprite("coal", "........ .1.2.1.. ..2322.. .233332. .233332. ..2322.. .1.2.1.. ........", hot)


def walls():
    hall = g.world.layout(20, 18, "_")
    for x in range(1, 20, 4):
        hall.rect(x, 0, 1, 17, ":").rect(x - 1, 0, 3, 1, "H")
        hall.rect(x, 3 + x % 3, 1, 1, "P")
    return hall


deck = walls().stamp(0, 14, ["======", "UUUUUU", "HHHHHH"]).stamp(16, 10, ["===="] + ["UUUU"] * 6)
deck.rect(6, 16, 10, 1, "~")
g.room("works", deck)
kiln = g.room("kiln", walls().rect(0, 14, 20, 1, "=").rect(0, 15, 20, 2, "H"), ending=True)
player = g.player(
    at=(16, 104), room="works", sprite="helmet", controller="platformer", jump_height=32, time_to_apex=14, health=2
)
player.ability("double_jump").attack("shot", button="b", cooldown=11, speed=5, repeat=True, sprite="pulse")
player.animation("run", "helmet stride", speed=5).animation("jump", "fly")
g.platform("crane", room="works", at=(54, 96), width=24, sprite="lift", distance=8, speed=1, delay=2)
g.door("hatch", room="works", at=(150, 72), sprite="exit", to="kiln")
kiln.spawn(player, at=(16, 104))
furnace = g.machine(
    "furnace",
    [" X  X  ", " X  X  ", "XXXXXX ", "XVVVVX ", "XHHHHX ", "XXXXXX ", "XVVVVX ", "XXXXXX "],
    at=(13, 6),
    room=kiln,
)
furnace.variant("dark", ["       "] * 3 + [" RRRR  "] + ["       "] * 2 + [" RRRR  ", "       "])
weak = furnace.weakpoint(
    "eye", sprite="iris", offset=(-8, 52), health=3, behavior="vertical", distance=5, speed=1, delay=3
)
weak.attack("shot", sprite="coal", reach=130, speed=2, cooldown=65, telegraph=12)
weak.on_defeat(furnace.show("dark"), g.burst("sparks", "other->x", "other->y", colors=hot), "won=1")
furnace.part("piston", sprite="hammer", offset=(-16, 32), behavior="vertical", speed=1, delay=2, distance=14)
g.on("pressed & J_A", g.sfx("jet", "C4>G5 5 v8-1"))
g.on("pressed & J_B", g.sfx("fire", "C6>C3 5 v8-1"))
g.hud("RUSTFALL   A X2", when="stage==ROOM_works && !lost", align="center")
g.hud("HP {hero.health}    B FIRE", when="stage==ROOM_kiln && !lost && !won", align="center")
g.hud("FURNACE OFF", when="won", align="center")
g.hud("A RETRY", when="lost", align="center")
cross = "a+right:21 right:8 a+right:11 right:4 a+right:24"
g.check("deck", "-:40", screen=True, stage=0, lost=0)
g.test("ride", "a+right:21 -:8", screen=True).expect(room="works", grounded=1, hero={"y": 88}, lost=0)
g.test("retry", "right:55").expect(lost=1).then("a:6 -:10", retries=1, hero={"x": 16, "health": 2}, lost=0)
g.test("gate", cross + " -:24", screen=True).expect(room="kiln", lost=0, won=0)
g.test("danger", cross + " -:250").expect(room="kiln", lost=1, won=0).then("a:8 -:18 b:150", retries=1, won=1, lost=0)
g.test("cool", cross + " b:170 -:8", screen=True).expect(room="kiln", won=1, lost=0, machine_writes=8, overflow=0)
g.world.strict = True
g.build()
