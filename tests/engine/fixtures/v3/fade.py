"""All 16 palettes change at once. White sprites on red or blue reveal partial transfers."""

from hermretro import Game

g = Game()
g.terrain("r", ["1" * 8] * 8, colors="000000 ff0000")
g.terrain("b", ["1" * 8] * 8, colors="000000 0000ff")
for n in range(5):
    g.tile("block" + str(n), ["2" * 8] * 8, f"00{24 * n:02x}00 ffffff")
for n in range(8):
    name = g.sprite("orb" + str(n), ["1" * 8] * 8, f"{24 * n:02x}0000 ffffff")
    g.draw(name, 8 + n * 12, 32 + n * 10)
g.room("town", ["r" * 20] * 18)
g.room("pier", ["b" * 20] * 18)
g.transition(fade=8, hold=0)
g.lighting.tint("snow", "ffffff")
g.on("pressed & J_A", "hr_push(ROOM_pier,80,64)")
g.on("pressed & J_B", "hr_pop()")
g.on("pressed & J_SELECT", g.lighting.fade("snow", every=1))
g.on("pressed & J_START", g.lighting.fade("base", every=1))
g.check("fade", "a:5 -:60", stage=1, transition_phase=0, overflow=0, screen=True)
g.check(
    "return",
    "a:5 -:40 b:5 -:40 select:5 -:24",
    stage=0,
    transition_phase=0,
    light_level=8,
    overflow=0,
    screen=True,
)
g.build()
