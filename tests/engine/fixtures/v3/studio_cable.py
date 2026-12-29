from hermretro import StudioProject

source = StudioProject("assets/source.zip")
assert source.report()["ready"], source.report()
g = source.game()
g.state(rx=0, ry=0, returned=0)
x, y, done = (source.name("variable", str(i)) for i in (2, 4, 5))
g.native(f"rx={x}; ry={y}; returned={done};", phase="render")
g.check("boot", "-:10", cable_role=0, returned=0)
g.build()
