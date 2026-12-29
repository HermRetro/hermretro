"""An old save contains the first field under its earlier name, but no second field."""

import sys

from cartridge import battery, boot

source, destination = sys.argv[1:]
with boot(source) as (game, symbols):
    game.button("a", 5)
    game.tick(60, False)
    assert game.memory[symbols["save_ok"]] == 1
    saved = battery(game)

with boot(destination, saved) as (game, symbols):
    assert game.memory[symbols["single"]] == 42
    assert game.memory[symbols["ok"]] == 0
    assert game.memory[symbols["save_error"]] == 6
    assert game.memory[symbols["first"]] == 11
    assert game.memory[symbols["second"]] == 12
    assert game.memory[symbols["loaded"]] == 0
    assert saved == battery(game)
