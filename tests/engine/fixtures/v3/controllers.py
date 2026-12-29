"""Exercise taps, holds, releases and a GBVM poll using the same four inputs."""

import sys

from hermretro import Game

players = 2 if sys.argv[1:2] == ["2"] else 4
g = Game(target="compatible", pads=0, vm_pad=0)
g.on("1", "pads=hr_pad_count")
for player in range(1, players + 1):
    g.state(**{f"{prefix}{player}": 0 for prefix in ("live", "seen", "lifted", "taps")})
    held = g.sgb.pad(player)
    down = g.sgb.pad(player, "pressed")
    up = g.sgb.pad(player, "released")
    g.on("1", f"live{player}={held}; seen{player}|={down}; lifted{player}|={up}; if ({down}) ++taps{player}")
g.gbvm("partner", "read: VM_INPUT_GET vm_pad, .JOY1\nVM_IDLE\nVM_JUMP read")
g.check("handheld", "-:10 a:6 -:10", pads=1, vm_pad=0, taps1=1, seen1=16, lifted1=16, seen2=0, overflow=0)
g.build()
