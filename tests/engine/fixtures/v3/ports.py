"""Manual button actions used by both the disconnected and the paired emulator tests."""

from hermretro import Game

g = Game(arrived=0)
g.use("link", timeout=48).use("infrared")
g.on("pressed & J_A", "hr_exchange(LINK_HOST, 12, 0x4291)")
g.on("pressed & J_B", "hr_exchange(LINK_GUEST, 12, 0xb6ed)")
g.on("pressed & J_UP", "hr_exchange(LINK_GUEST, 14, 0xb6ed)")
g.on("pressed & J_DOWN", "hr_link_cancel()")
g.on("pressed & J_LEFT", "hr_ir_listen(1)")
g.on("pressed & J_RIGHT", "hr_ir_pulse()")
g.on("pressed & J_SELECT", "hr_ir_off()")
g.on("link_state==LINK_RECEIVED", "arrived=1")
g.route("timeout", ("b:6 -:6", {"link_state": 1}), ("-:70", {"link_state": 3, "arrived": 0}))
g.check("cancel", "b:4 down:4 -:6", link_state=0, arrived=0)
g.check("pulse", "right:3 -:32", ir_active=0, ir_seen=0, ir_events=0)
g.build()
