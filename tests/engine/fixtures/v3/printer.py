"""Asymmetric marks across both strips catch plane, row and tile-order errors."""

from hermretro import Game

g = Game()
pattern = [[(x // 5 + y // 3 + (x * y) % 5) % 4 for x in range(160)] for y in range(32)]
ticket = g.printer.image("ticket", pattern)
g.on("pressed & J_A", ticket)
g.on("pressed & J_B", "hr_cancel_print()")
g.check("unplugged", "a:5 -:100", print_state=5, print_strips=0)
g.build()
