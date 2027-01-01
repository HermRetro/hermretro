"""Keep collection counts in ordinary fields and transient piles in a bounded deck."""

from dataclasses import dataclass
from pathlib import Path

from ..compiler.contract import ident, number
from ..compiler.emit import module


@dataclass(frozen=True)
class Card:
    cost: int
    play: str
    when: str
    exhaust: bool


class Cards:
    def __init__(self, game):
        self.game = game
        self.types = {}
        self.hand = 5
        self.energy = 3
        self.capacity = None
        self.shuffle = True

    def deck(self, *, hand=5, energy=3, capacity=None, shuffle=True):
        self.hand = number(hand, 1, 16, "hand size")
        self.energy = number(energy, 0, 255, "energy per turn")
        self.capacity = None if capacity is None else number(capacity, 1, 128, "deck capacity")
        self.shuffle = bool(shuffle)
        self.game.use("cards")
        return self

    def add(self, name, *, copies=1, cost=1, when="1", play="", exhaust=False):
        if ident(name) in self.types:
            raise ValueError(f"Duplicate card {name}")
        if not isinstance(when, str) or not when.strip() or not isinstance(play, str):
            raise ValueError("Use C expressions for card conditions and statements for play actions")
        self.types[name] = Card(number(cost, 0, 255, "card cost"), play, when, bool(exhaust))
        self.game.state(**{"card_" + name: number(copies, 0, 128, "card copies")})
        self.game.use("cards")
        return self

    def compile(self, out, plan):
        if "cards" not in plan.packages:
            return
        number(len(self.types), 1, 128, "card types")
        total = sum(self.game.fields["card_" + key] for key in self.types)
        capacity = self.capacity or max(32, total)
        if total > capacity or capacity > 128:
            raise ValueError(f"{total} cards need more deck capacity. Use up to 128 copies in total.")
        definitions = []
        data = []
        conditions = []
        actions = []
        for i, (name, card) in enumerate(self.types.items()):
            definitions.append(f"#define CARD_{name} {i}")
            data.append(f"{{&card_{name},{card.cost},{int(card.exhaust)}}}")
            if card.when != "1":
                conditions.append(f"case CARD_{name}: return !!({card.when});")
            if card.play:
                actions.append(f"case CARD_{name}: {{ {card.play}; }} break;")
        header = Path(__file__).with_name("cards.h").read_text()
        out.public(
            "game_cards_api.h",
            "\n".join(definitions)
            + f"""
#define HR_CARD_TYPES {len(self.types)}
#define HR_DECK_CAPACITY {capacity}
#define HR_HAND {self.hand}
#define HR_ENERGY {self.energy}
#define HR_SHUFFLE {int(self.shuffle)}
#define HR_CARD_SEED {self.game.seed}u
{header}""",
        )
        rows = ",\n    ".join(data)
        out.files["game_cards.h"] = f"""#include "game_fields.h"
static const hr_deck_card_t hr_cards[]={{
    {rows}
}};
"""
        enabled = "\n        ".join(conditions)
        effects = "\n        ".join(actions)
        out.files["game_card_actions.c"] = module(f"""
uint8_t hr_card_allowed(uint8_t hr_card_id) BANKED {{
    switch(hr_card_id) {{
        {enabled}
        default: return 1;
    }}
}}
void hr_card_action(uint8_t hr_card_id) BANKED {{
    switch(hr_card_id) {{
        {effects}
        default: break;
    }}
}}
""")
        out.remember(capacity, "deck_pile")
        out.remember(self.hand, "deck_hand")
        out.remember(2, "deck_seed")
        out.remember(
            1,
            "deck_count",
            "deck_stock",
            "deck_discarded",
            "deck_exhausted",
            "deck_energy",
            "deck_turn",
            "deck_error",
            "deck_last",
        )
        plan.charge("cards", "wram", capacity + self.hand + 11)
        plan.charge("cards", "rom", len(data) * 4)
