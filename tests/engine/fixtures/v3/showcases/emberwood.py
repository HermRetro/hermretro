"""Emberwood. Bring light back to the fox shrine across the autumn floodplain."""

from hermretro import Game

g = Game("Emberwood", seed=451, promise=0, worn=0)
fern = "241736 224046 428059 99be6a"
ember = "241736 672949 c3563b ffb851"
pond = "241736 263052 3b6882 52b3a3"
path = "224046 89614f d99355 fddf86"
gold = "251535 71283b f49639 ffed93"
blue = "241736 2a3563 69d5bb fff7bc"

g.terrain("T", "00033000 00333300 02322320 22322222 12221221 01111110 00011000 00111100", "solid", fern)
g.terrain("Y", "00033000 00333320 03232320 33232322 12212221 01121110 00011000 00111100", "solid", ember)
g.terrain("~", "11111111 11111111 22321112 11122221 11111111 11111111 12111111 11111111", "solid", pond)
g.terrain(",", "11111111 11111111 11111111 11111111 11111111 11111111 11111111 11111111", "", fern)
g.terrain("'", "11111111 12113111 11221111 11111111 11111111 11111121 11111111 11111111", "", fern)
g.terrain("=", "01111110 12222221 12122221 12222221 12222221 12212221 12222221 01111110", "", path)
g.terrain("+", "11111111 23322222 21322212 22222212 11111111 22222222 21222122 22223122", "", path)
g.sprite("cap", "...22... ..2332.. .222222. 22111122 .131313. .332233. ..2222.. ..1..1..", gold)
g.sprite("coat", "...22... ..2332.. .222222. 22111122 .131313. .332233. .322223. ..1..1..", blue)
g.sprite("ivy", "..1111.. .122221. 12232221 .333311. .131311. .223221. .233331. .211112.", blue)
g.sprite("light", "...3.... ..323... .32223.. .32223.. .32323.. ..333... ...3.... .3...3..", gold)
g.sprite("shrine", ".223322. 22222222 .1.33.1. 12322321 .1.33.1. .122221. .122221. .1....1.", ember)
g.sprite("lit", ".333333. 32222223 .1....1. 13333331 .1....1. .1....1. .1....1. .1....1.", gold)
g.sprite("fox", "2......2 22.22.22 23322332 .222222. .212212. ..2332.. ...11... ........", gold)

# Each arm of the trail has a clearing, a river crossing and a lantern.
woods = g.world.layout(96, 48, "T").scatter("Y", over="T", chance=32)
woods.rect(2, 18, 15, 13, ",").rect(18, 10, 9, 27, ",").rect(27, 4, 16, 10, ",").rect(35, 29, 16, 12, ",")
woods.rect(49, 13, 31, 10, ",").rect(76, 14, 14, 20, ",").rect(29, 0, 4, 48, "~")
woods.scatter("'", over=",", chance=29)
woods.road((5, 24), (22, 24), "=").road((22, 8), (22, 34), "=")
woods.road((22, 8), (37, 8), "=").road((22, 34), (44, 34), "=")
woods.road((44, 34), (44, 18), "=").road((44, 18), (82, 18), "=").road((82, 18), (82, 28), "=")
for y in (8, 34):
    woods.rect(29, y, 4, 1, "+")
for x, y, mark in [(5, 24, "@"), (9, 24, "I"), (37, 8, "L"), (44, 34, "M"), (82, 28, "D")]:
    woods.stamp(x, y, [mark])
forest = g.room("wood", woods)
altar = g.room("altar", g.world.layout(20, 18, "Y").rect(4, 4, 12, 10, ",").road((10, 6), (10, 15), "="))

hero = g.player(sprite="cap", room=forest, at="@", controller="grid", speed=2)
hero.pose("coat", when="worn")
g.ui.style(proportional=True, lines=2)
g.npc(
    "ivy",
    "Find both lights for the fox?",
    room=forest,
    at="I",
    sprite="ivy",
    speaker="Ivy",
    choices={"Yes": "promise=1", "No": "promise=0"},
    reactions={"promise": "Cross both bridges."},
)
for mark in "LM":
    g.pickup("lamp" + mark, field="lights", sprite="light", room=forest, at=mark)
g.inventory.add("charm", maximum=1, slot="cloak", defense=1)
g.quest("forage", [{"promise": 1}, {"lights": 2}], reward={"charm": 1})
g.on("pressed & J_B", "hr_equip(ITEM_charm)")
g.on("1", "worn=hr_equipped(ITEM_charm)")
g.door("shrine", room=forest, at="D", sprite="shrine", open_sprite="lit", block=True, when="worn", to="altar")
altar.spawn(hero, at=(80, 104))
g.door("spirit", room=altar, at=(80, 48), sprite="fox")
g.save.enable(slots=1, autoload=True)
g.on("pressed & J_SELECT", "hr_store(0)")
g.hud("A TALK TO IVY", align="center", when="!promise")
g.hud("LIGHTS {lights}/2", align="center", when="promise && !charm")
g.hud("B WEAR CHARM", align="center", when="charm && !worn")
g.hud("EAST   SELECT SAVE", align="center", when="worn && stage==ROOM_wood")
g.hud("AWAKEN THE FOX", align="center", when="stage==ROOM_altar && !won")
g.hud("EMBERWOOD", align="center", when="won")


def walk(a, b):
    return forest.inputs(a, b, blocked="TY~")


talk = walk("@", "I") + " a:4 -:54"
accept = talk + " a:5 -:10"
north = accept + " " + walk("I", "L")
both = north + " " + walk("L", "M")
wear = both + " b:4 -:10"
to_shrine = walk("M", "D")
g.check("home", "-:20", screen=True, lights=0, forage=0)
g.check("offer", talk, screen=True, dialogue=1, hr_options=2)
g.check("north", north, screen=True, promise=1, lights=1, forage=1)
g.check("both", both, screen=True, lights=2, forage=2, charm=1, worn=0)
g.check("locked", both + " " + to_shrine, stage=0, refused=1)
g.reboot("restored", wear + " select:5 -:64", expect={"lights": 2, "worn": 1, "forage": 2, "charm": 1, "stage": 0})
g.check("shrine", wear + " " + to_shrine + " -:20 up:36", screen=True, stage=1, won=1, overflow=0)
g.world.strict = True
g.build()
