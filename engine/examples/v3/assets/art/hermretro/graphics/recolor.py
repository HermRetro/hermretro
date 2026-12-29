"""Independent palette bindings and packed, banked changes for the VBlank renderer."""

from dataclasses import dataclass

from ..compiler.contract import ident, number
from ..compiler.emit import array, module
from .pixels import palette, word


def shades(row):
    """Pack four shade indices in the order used by BGP and OBP."""
    if not isinstance(row, str) or len(row) != 4 or not set(row) <= set("0123"):
        raise ValueError("Give four monochrome shades from 0 to 3, for example '0123'")
    return sum(int(value) << (index * 2) for index, value in enumerate(row))


def monochrome(rows, plan, header, loads):
    if not rows:
        return
    background, first, second = rows
    header.extend(
        [
            f"#define HR_DMG_BG {background}u",
            f"#define HR_DMG_OBJ0 {first}u",
            f"#define HR_DMG_OBJ1 {second}u",
        ]
    )
    loads.append("if (!HR_CGB) { BGP_REG=HR_DMG_BG; OBP0_REG=HR_DMG_OBJ0; OBP1_REG=HR_DMG_OBJ1; }")
    if "palettes" in plan.packages:
        plan.charge("palettes", "wram", 2)


@dataclass(frozen=True)
class Binding:
    """Keep equal starting colors independently addressable by their authored name."""

    name: str
    colors: tuple

    def __len__(self):
        return len(self.colors)

    def __getitem__(self, index):
        return self.colors[index]


def define(art, name, colors, independent):
    ident(name)
    if type(independent) is not bool:
        raise ValueError("Use independent=True for a private palette slot")
    values = palette(colors)
    if independent:
        if name in art.palettes:
            raise ValueError(f"Already defined palette {name}")
        values = Binding(name, values)
    elif isinstance(art.palettes.get(name), Binding):
        raise ValueError(f"Use g.recolor to change the independent palette {name}")
    art.palettes[name] = values
    return name


def recolor(game, name, colors, sprite):
    if ident(name) not in game.art.palettes:
        raise ValueError(f"Define {name} with g.palette before recoloring")
    if type(sprite) is not bool:
        raise ValueError("Use sprite=True to recolor an object palette")
    slot = game.art.color(name, sprite, owner=name)
    shades = game.art.colors(name if colors is None else colors)
    return game.art.changes.write(game, slot + 8 * sprite, [shades])


class Changes:
    """Each call writes a contiguous group of up to eight hardware palettes."""

    def __init__(self):
        self.indices = {}
        self.colors = []

    def write(self, game, slot, rows):
        number(slot, 0, 19, "palette slot")
        if slot < 16:
            game.use("palettes")
        limit = 8 - (slot & 7) if slot < 16 else 20 - slot
        number(len(rows), 1, limit, "contiguous palette count")
        packed = tuple(word(c) for row in rows for c in row)
        if packed not in self.indices:
            if len(self.colors) + len(packed) > 7680:
                raise ValueError("Palette changes exceed 15 KiB. Reuse color groups.")
            self.indices[packed] = len(self.colors) // 4
            self.colors.extend(packed)
        return f"hr_recolor({slot},{len(rows)},{self.indices[packed]})"

    def compile(self, out, plan):
        if not self.colors:
            return
        plan.charge("art", "rom", 2 * len(self.colors))
        signature = "void hr_recolor(uint8_t first, uint8_t count, uint16_t index) BANKED"
        out.header += "\n" + signature + ";\n"
        data = array("ink_changes", self.colors, "uint16_t", private=True)
        out.files["game_recolor.c"] = module(
            data
            + f"""
{signature} {{
    if (!count || index >= {len(self.colors) // 4}u || count > {len(self.colors) // 4}u - index) return;
    const uint16_t *colors = ink_changes + index * 4u;
#ifdef HR_SGB_LIVE
    if (first >= 16) {{
        if (!hr_sgb || first >= 20 || count > 20 - first) return;
        first -= 16;
        memcpy(hr_sgb_inks + first * 8u, colors, count * 8u);
        hr_sgb_refresh(first, first + count - 1);
        return;
    }}
#endif
    if (first < 16 && count <= 8 - (first & 7)) hr_apply_palette(first, count, colors);
}}
"""
        )
