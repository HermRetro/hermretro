from hermretro import Game

g = Game("Drift")
g.use("drift", speed=2)
g.sprite("moth", "1......1 21.33.12 23133132 22333322 .213312. ..1331.. .1.33.1. ...11...")
g.draw("moth", "hrp_drift_x", "hrp_drift_y")
g.test("left_edge", "left:54").expect(hrp_drift_x=0).prove("left", field="hrp_drift_x")
g.build()
