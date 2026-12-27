from hermretro import Game

g = Game(sky=1)
for mark, ink in zip("RGBW", ["ff0000", "00ff00", "0000ff", "ffffff"], strict=True):
    g.terrain(mark, ["11111111"] * 8, colors=f"000000 {ink} 777777 ffffff")
g.room("bay", ["G" * 80] * 18)
g.hud("PIER")
g.band(0, ["RB"] * 3, parallax=2, when="sky")
g.band(64, ["W", "B", "R"], reflect=True)
g.band(96, ["RB"] * 3, wave=4)
g.on("pressed & J_A", "camera_x=16")
g.on("pressed & J_B", "sky=0")
g.check("base", "-:60", screen=True, camera_x=0, late=0)
g.check("offset", "a:8 -:40", screen=True, camera_x=16)
g.check("stop", "a:8 -:40 b:8 -:10", screen=True, sky=0)
g.build()
