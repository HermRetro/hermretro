"""Compile finite shops and timed production rules into compact lists of stock deltas."""

from dataclasses import dataclass

from ..compiler.contract import ident, number
from .items import row


@dataclass(frozen=True)
class Stall:
    item: str
    capacity: int
    price: int | None
    scarcity: int
    spread: int


class Market:
    def __init__(self, game):
        self.game = game
        self.stalls = {}
        self.producers = {}

    def stall(self, name, item, *, stock=0, capacity=99, price=None, scarcity=0, spread=0):
        if ident(name) in self.stalls:
            raise ValueError(f"Duplicate stall {name}")
        number(capacity, 1, 32767, "stall capacity")
        self.game.state(**{"stock_" + name: number(stock, 0, capacity, "stock")})
        if price is not None:
            number(price, 1, 32767, "price")
        self.stalls[name] = Stall(
            ident(item),
            capacity,
            price,
            number(scarcity, 0, 32767, "scarcity"),
            number(spread, 0, 32766, "spread"),
        )
        self.game.use("market")
        return self

    def producer(self, name, outputs, *, inputs=None, every=0):
        if ident(name) in self.producers:
            raise ValueError(f"Duplicate producer {name}")
        if (
            not isinstance(outputs, dict)
            or not outputs
            or inputs is not None
            and not isinstance(inputs, dict)
        ):
            raise ValueError("Give outputs and optional inputs as stall counts")
        inputs = inputs or {}
        if outputs.keys() & inputs.keys():
            raise ValueError("Use distinct stalls for inputs and outputs")
        number(every, 0, 32767, "production period")
        if every:
            self.game.state(**{"clock_" + name: 0})
        self.producers[name] = inputs, outputs, every
        self.game.use("market")
        return self

    def _stalls(self):
        inventory = self.game.inventory
        for name, s in self.stalls.items():
            if s.item not in inventory.items:
                raise ValueError(f"{name}: add {s.item} with g.inventory.add before building")
            price = s.price if s.price is not None else inventory.items[s.item].price
            if price <= s.spread:
                raise ValueError(f"{name}: set a price greater than the buy/sell spread")
            if price + (s.capacity - 1) * s.scarcity > 32767:
                raise ValueError(
                    f"{name}: lower capacity, price or scarcity to keep the last unit below 32768"
                )
            yield row("&stock_" + name, s.capacity, price, s.scarcity, s.spread, "ITEM_" + s.item)

    def compile(self, out, plan):
        if "market" not in plan.packages:
            return
        number(len(self.stalls), 1, 64, "market stalls")
        number(len(self.producers), 0, 32, "producers")
        stalls = list(self._stalls())
        trades = []
        recipes = []
        for name, (inputs, outputs, every) in self.producers.items():
            first = len(trades)
            for sign, counts in ((-1, inputs), (1, outputs)):
                for stall, amount in counts.items():
                    if stall not in self.stalls:
                        raise ValueError(f"{name}: no stall {stall}")
                    number(amount, 1, self.stalls[stall].capacity, stall)
                    trades.append(row("STALL_" + stall, amount * sign))
            recipes.append(row("&clock_" + name if every else 0, every, first, len(trades) - first))
        number(len(trades), 0, 255, "total producer inputs and outputs")
        header = [f"#define STALL_{key} {i}" for i, key in enumerate(self.stalls)]
        header.extend(f"#define PRODUCE_{key} {i}" for i, key in enumerate(self.producers))
        out.header += (
            "\n"
            + "\n".join(header)
            + f"""
#define HR_STALLS {len(stalls)}
#define HR_PRODUCERS {len(recipes)}
#define MARKET_STOCK 1
#define MARKET_FUNDS 2
#define MARKET_ITEMS 3
#define MARKET_LIMIT 4
extern uint8_t market_error,market_blocked;
int16_t hr_quote(uint8_t stall,int16_t quantity) BANKED;
uint8_t hr_trade(uint8_t stall,int16_t quantity) BANKED;
uint8_t hr_produce(uint8_t producer) BANKED;
"""
        )
        data = [
            '#include "game_fields.h"',
            f"static int16_t *const hr_wallet=&{self.game.inventory.currency};",
        ]
        for kind, name, values in (
            ("hr_market_stall_t", "hr_stalls", stalls),
            ("hr_market_batch_t", "hr_recipes", recipes),
            ("hr_market_change_t", "hr_trades", trades),
        ):
            if values:
                data.append(f"static const {kind} {name}[]={{\n    " + ",\n    ".join(values) + "\n};")
        out.files["game_market.h"] = "\n".join(data) + "\n"
        out.remember(1, "market_error", "market_blocked")
        plan.charge("market", "rom", len(stalls) * 11 + len(recipes) * 6 + len(trades) * 3)
        plan.charge("market", "wram", 2)
