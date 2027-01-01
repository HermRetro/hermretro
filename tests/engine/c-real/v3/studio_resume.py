"""Resume each instance of the same saved script using only the original cartridge RAM."""

import sys

from cartridge import battery, boot


def fields(game, symbols):
    def value(name):
        address = next(a for label, a in symbols.items() if label.startswith(f"gs_{name}_"))
        return game.memory[address] + 256 * game.memory[address + 1]

    return value("path"), value("restored")


original, revised = sys.argv[1:]
for button, route in (("a", 11), ("b", 22)):
    with boot(original) as (game, symbols):
        game.button(button, 4)
        game.tick(100, False)
        assert fields(game, symbols) == (route, 0)
        data = battery(game)
    with boot(revised, data) as (game, symbols):
        game.tick(50, False)
        assert fields(game, symbols) == (route, 1), (button, fields(game, symbols))
        assert battery(game) == data
