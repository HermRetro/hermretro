"""Keep Studio motion rates in 32nds. Only script writes allocate a speed register."""

from ...compiler.contract import number
from .values import literal


def subpixels(value):
    return number(int(literal(value, fraction=True) * 32), 0, 255, "movement speed in 32nds")


def whole(rate):
    # The general actor record retains its public whole-pixel unit.
    return max(1, (rate + 16) // 32)


class Speeds:
    def __init__(self, game, catalog):
        self.game = game
        self.catalog = catalog
        self.precise = {}
        self.registers = {}
        self.controllers = set()
        self.player = None

    def place(self, name, value):
        rate = subpixels(value)
        if name == "player":
            self.player = rate
        if not rate or rate % 32:
            self.precise[name] = rate
        return whole(rate)

    def change(self, site, target, value):
        rate = subpixels(value)
        name = target.name
        if name not in self.registers:
            raw = self.catalog.options.get("startMoveSpeed", 1) if target.player else target.row.get("moveSpeed", 1)
            initial = subpixels(raw)
            key = f"gs_move_rate_{len(self.registers)}"
            self.registers[name] = self.game.motion.tuning.register(key, initial, "uint8_t")
            if not target.player:
                room = self.catalog.name("scene", site.scene)
                self.game.native(f"if (stage==ROOM_{room}) {key}={initial};", phase="enter")
        return f"{self.registers[name]}={rate}; {target.ref}.speed={whole(rate)}"

    def finish(self, paths):
        # Read after lowering all scripts. A speed event in another routine
        # can change an actor while its movement task is already running.
        rates = self.precise | self.registers
        self.game.tasks.rates.update((name, rate) for name, rate in rates.items() if name in paths)
        if self.player is None:
            return
        live = self.game.motion.tuning.expressions
        if "player" in rates and "grid" in self.controllers:
            live["STUDIO_GRID_SPEED"] = rates["player"]
        for kind, key in (("pointer", "POINTER"), ("shooter", "SHIP")):
            if kind in self.controllers:
                live[f"STUDIO_{key}_SPEED"] = rates.get("player", self.player)
