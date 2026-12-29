"""Only battery data can cross the boundary between these independently linked revisions."""

import sys

from cartridge import battery, boot

old, new = sys.argv[1:]
with boot(old) as (game, symbols):
    game.button("a", 4)
    game.tick(85, False)
    assert game.memory[symbols["trail"]] == 17
    saved = battery(game)
with boot(new, saved) as (game, symbols):
    assert game.memory[symbols["save_ok"]] == 1
    assert game.memory[symbols["trail"]] == 37
    assert game.memory[symbols["done"]] == 3
    assert saved == battery(game)
