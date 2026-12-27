"""Game-owned stack variables also drive rules, HUD fields, save records and menus."""

from dataclasses import dataclass

from ..compiler.contract import ident, number
from .items import emit_items


@dataclass(frozen=True)
class Item:
    label: str
    maximum: int
    price: int
    heal: int
    slot: str | None
    attack: int
    defense: int
    use: str


class Inventory:
    def __init__(self, game):
        self.game = game
        self.items = {}
        self.recipes = {}
        self.slots = []
        self.currency = None

    def add(
        self,
        name,
        *,
        label=None,
        maximum=99,
        initial=0,
        price=0,
        heal=0,
        slot=None,
        attack=0,
        defense=0,
        use="",
    ):
        self.game.use("inventory")
        if ident(name) in self.items:
            raise ValueError(f"Duplicate item {name}")
        number(maximum, 1, 32767, "stack limit")
        if name not in self.game.fields:
            self.game.state(**{name: number(initial, 0, maximum, "initial quantity")})
        else:
            number(self.game.fields[name], 0, maximum, name)
        if slot is not None and ident(slot) not in self.slots:
            self.slots.append(slot)
            self.game.state(**{"equipped_" + slot: -1})
        if (attack or defense) and not slot:
            raise ValueError(f"Equipment {name} needs a slot")
        self.items[name] = Item(
            label or name.replace("_", " ").title(),
            maximum,
            number(price, 0, 32767, "price"),
            number(heal, 0, 255, "healing"),
            slot,
            number(attack, 0, 255, "attack bonus"),
            number(defense, 0, 255, "defense bonus"),
            use,
        )
        return self

    def wallet(self, field="gold", *, initial=0):
        if ident(field) not in self.game.fields:
            self.game.state(**{field: number(initial, 0, 32767, field)})
        number(self.game.fields[field], 0, 32767, "wallet balance")
        self.currency = field
        return self

    def recipe(self, product, ingredients, *, count=1):
        if not ingredients or product in ingredients:
            raise ValueError("Use at least one ingredient distinct from the product.")
        if ident(product) in self.recipes:
            raise ValueError(f"Already have a recipe for {product}")
        self.recipes[product] = (
            {ident(k): number(v, 1, 32767, k) for k, v in ingredients.items()},
            number(count, 1, 32767, "yield"),
        )
        self.game.use("inventory")
        return self

    def menu(
        self,
        name="bag",
        *,
        action="use",
        items=None,
        button="select",
        columns=1,
        title="",
        stay=False,
        marker="*",
    ):
        if action not in ("buy", "sell", "use", "craft", "equip"):
            raise ValueError("Choose buy, sell, use, craft or equip")
        labels = {}
        marks = {}
        if action == "equip" and items is None:
            items = [key for key, item in self.items.items() if item.slot]
        for key in list(self.items if items is None else items):
            if key not in self.items:
                raise ValueError(f"Define item {key} before adding it to {name}")
            item = self.items[key]
            text = item.label
            if action in ("buy", "sell"):
                text += " " + str(item.price if action == "buy" else item.price // 2)
            else:
                text += f" {{{key}:{len(str(item.maximum))}}}"
            if text in labels:
                raise ValueError(f"Use distinct item labels in {name}")
            if action == "equip":
                if not item.slot:
                    raise ValueError(f"{key} needs an equipment slot")
                marks[text] = f"hr_equipped(ITEM_{key})"
            labels[text] = f"hr_{action}(ITEM_{key})"
        if not labels:
            raise ValueError(f"Add at least one item to {name}")
        return self.game.menu(
            name, labels, title=title, button=button, columns=columns, marks=marks, marker=marker, stay=stay
        )

    def compile(self, out, plan):
        if "inventory" not in plan.packages:
            return
        if not self.currency:
            self.wallet()
        if not self.game.actors.player and any(item.heal for item in self.items.values()):
            raise ValueError("Healing items need g.player(). Use a custom use action for your own stats.")
        if self.currency in self.items:
            raise ValueError("Choose a wallet field distinct from item stacks")
        emit_items(self, out, plan)
