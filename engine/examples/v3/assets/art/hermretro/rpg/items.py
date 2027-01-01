"""Pack inventory lookups and ingredient lists once. Keep custom item actions in their own ROM bank."""

from ..compiler.contract import number
from ..compiler.emit import module
from ..saves.fields import tag


def row(*values):
    return "{" + ", ".join(map(str, values)) + "}"


def emit_items(inv, out, plan):
    number(len(inv.items), 1, 128, "items")
    number(len(inv.slots), 0, 32, "equipment slots")
    for product, (ingredients, count) in inv.recipes.items():
        unknown = {product, *ingredients} - inv.items.keys()
        if unknown:
            raise ValueError(f"Unknown recipe items {sorted(unknown)}")
        number(count, 1, inv.items[product].maximum, product)
        for key, amount in ingredients.items():
            number(amount, 1, inv.items[key].maximum, key)
    headers = []
    actions = []
    items = []
    parts = []
    ordered = sorted(inv.items, key=lambda key: inv.items[key].label.casefold())
    tags = {}
    for i, (name, item) in enumerate(inv.items.items()):
        headers.append(f"#define ITEM_{name} {i}")
        ingredients, count = inv.recipes.get(name, ({}, 0))
        slot = inv.slots.index(item.slot) if item.slot else 255
        code = (tag("gear:" + name) % 32767) + 1 if item.slot else 0
        if code:
            if code in tags:
                raise ValueError(f"Equipment identifiers overlap: {tags[code]} and {name}. Rename one.")
            tags[code] = name
            headers.append(f"#define GEAR_{name} {code}")
        items.append(
            row(
                "&" + name,
                item.maximum,
                item.price,
                count,
                code,
                slot,
                item.attack,
                item.defense,
                item.heal,
                len(parts),
                len(ingredients),
                ordered.index(name),
                int(bool(item.use)),
            )
        )
        for key, n in ingredients.items():
            parts.append(row("ITEM_" + key, n))
        if item.use:
            actions.append(f"if (item == ITEM_{name}) {{ {item.use}; }}")
    number(len(parts), 0, 255, "total recipe ingredients")
    plan.charge("inventory", "wram", len(items) + 4)
    out.remember(1, "item_error")
    out.remember(len(items), "item_order")
    out.header += (
        "\n"
        + "\n".join(headers)
        + f"""
#define HR_ITEMS {len(items)}
#define HR_EQUIP {len(inv.slots)}
#define ITEM_FULL 1
#define ITEM_MISSING 2
#define ITEM_MONEY 3
#define ITEM_EQUIPPED 4
#define ITEM_UNAVAILABLE 5
#define SORT_NAME 0
#define SORT_QUANTITY 1
#define SORT_PRICE 2
extern uint8_t item_error, item_order[HR_ITEMS];
uint8_t hr_equipped(uint8_t id) BANKED;
typedef struct {{
    int16_t *quantity;
    uint16_t maximum, price, produces, code;
    uint8_t slot, attack, defense, heal, first, count, rank, action;
}} hr_item_t;
typedef struct {{ uint8_t kind; uint16_t amount; }} hr_part_t;
uint8_t hr_give(uint8_t id, int16_t amount) BANKED;
uint8_t hr_buy(uint8_t id) BANKED;
uint8_t hr_sell(uint8_t id) BANKED;
uint8_t hr_craft(uint8_t id) BANKED;
uint8_t hr_use(uint8_t id) BANKED;
uint8_t hr_equip(uint8_t id) BANKED;
uint8_t hr_bonus(uint8_t defense) BANKED;
void hr_sort(uint8_t mode) BANKED;
void hr_item_action(uint8_t item) BANKED;
"""
    )
    stacks = ",\n    ".join(items)
    recipe = ",\n    ".join(parts or ["{0}"])
    gear = ", ".join("&equipped_" + s for s in inv.slots) or "0"
    out.files["game_items.h"] = f"""#include "game_fields.h"
static int16_t *const hr_purse = &{inv.currency};
static int16_t *const hr_gear[] = {{ {gear} }};
static const hr_item_t hr_items[] = {{
    {stacks}
}};
static const hr_part_t hr_parts[] = {{
    {recipe}
}};
"""
    uses = "\n    ".join(actions)
    out.files["game_use.c"] = module(f"""
void hr_item_action(uint8_t item) BANKED {{
    (void)item;
    {uses}
}}
""")
