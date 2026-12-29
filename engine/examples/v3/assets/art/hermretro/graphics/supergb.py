"""Opt-in SGB initialization, authored color regions and reusable runtime changes."""

from pathlib import Path

from ..compiler.contract import ident, number
from ..compiler.emit import array, module
from .codec import encode_palette
from .sgb_border import border


def rectangle(x, y, width, height, ink, maximum=3):
    number(x, 0, 19, "SGB area x")
    number(y, 0, 17, "SGB area y")
    number(width, 1, 20 - x, "SGB area width")
    number(height, 1, 18 - y, "SGB area height")
    return x, y, width, height, number(ink, 0, maximum, "SGB palette")


def packets(palettes, areas):
    if not 1 <= len(palettes) <= 4:
        raise ValueError("Give 1–4 SGB palettes, each lightest to darkest")
    if not isinstance(areas, (tuple, list)) or len(areas) > 15:
        raise ValueError("Supply up to 15 SGB rectangles in drawing order")
    colors = [encode_palette(p) for p in palettes]
    if any(p[:2] != colors[0][:2] for p in colors):
        raise ValueError("SGB palettes share their first color. Use the same RGB555 value")
    colors.extend([colors[0]] * (4 - len(colors)))
    # PAL01 and PAL23 carry seven colors each. Reset every cell before
    # painting the requested regions so an earlier style cannot bleed in.
    result = [bytes([i * 4 + 1]) + colors[i] + colors[i + 1][2:] + bytes(1) for i in (0, 2)]
    blocks = [bytes([3, 0, 0, 0, 19, 17])]
    for item in areas:
        if not isinstance(item, (tuple, list)) or len(item) != 5:
            raise ValueError("An SGB area is (x, y, width, height, palette) in tiles")
        x, y, w, h, ink = rectangle(*item, maximum=len(palettes) - 1)
        blocks.append(bytes([3, ink * 5, x, y, x + w - 1, y + h - 1]))
    # Two rectangles fit in a single 16-byte ATTR_BLK packet.
    for i in range(0, len(blocks), 2):
        pair = blocks[i : i + 2]
        result.append((bytes([0x21, len(pair)]) + b"".join(pair)).ljust(16, b"\0"))
    return b"".join(result)


class SuperGameBoy:
    def __init__(self, game):
        self.game = game
        self.enabled = False
        self.styles = {}
        self.live = False
        self.frame = None
        self.players = 1

    def detect(self):
        """Enable the SGB header and boot probe. The returned condition works in g.on."""
        if self.game.target != "compatible":
            raise ValueError("SGB needs Game(target='compatible') so monochrome systems can boot")
        self.enabled = True
        return "hr_sgb"

    def pad(self, player, state="held"):
        """Read one-based controller input. Additional pads read zero on handhelds."""
        number(player, 1, 4, "controller")
        if state not in ("held", "pressed", "released"):
            raise ValueError("Read held, pressed or released buttons")
        if player == 1:
            return state
        self.detect()
        self.players = max(self.players, 2 if player == 2 else 4)
        return f"hr_pad_{state}[{player - 2}]"

    def style(self, name, *palettes, areas=()):
        """Apply the first set on boot. Return an action for later scene changes."""
        self.detect()
        if ident(name) in self.styles or len(self.styles) >= 16:
            raise ValueError(f"Give up to 16 distinct SGB styles, got {name}")
        self.styles[name] = packets(palettes, areas)
        return f"hr_sgb_style(SGB_{name})"

    def area(self, x, y, width, height, palette):
        """Recolor the specified 8-pixel cells without affecting the rest of the screen."""
        self.detect()
        values = rectangle(x, y, width, height, palette)
        return "hr_sgb_area(" + ",".join(map(str, values)) + ")"

    def region(self, x, y, width, height, *, fill=None, border=None, outside=None):
        """Set any combination of SGB fill, frame and surrounding colors."""
        self.detect()
        rectangle(x, y, width, height, 0)
        mask = packed = 0
        for part, value in enumerate((fill, border, outside)):
            if value is not None:
                mask |= 1 << part
                packed |= number(value, 0, 3, "SGB palette") << (part * 2)
        if not mask:
            raise ValueError("Choose fill, border or outside for an SGB region")
        return f"hr_sgb_region({x},{y},{width},{height},{mask},{packed})"

    def recolor(self, slot, *palettes):
        """Change consecutive SGB palettes without clearing the color regions."""
        self.detect()
        number(slot, 0, 3, "SGB palette")
        number(len(palettes), 1, 4 - slot, "SGB palette count")
        rows = [self.game.art.colors(values) for values in palettes]
        self.live = True
        return self.game.art.changes.write(self.game, 16 + slot, rows)

    def border(self, image, *, palettes=()):
        """The 256×224 surround uses separate SNES tiles. The center is always transparent."""
        self.detect()
        if self.frame is not None:
            raise ValueError("Use one SGB border per cartridge")
        self.frame = border(image, palettes)

    def compile(self, out, plan):
        # Keep the fixed input interrupt independent of changes to dialogue,
        # art and actor declarations in the full generated header.
        out.files["game_input.h"] = f"#define HR_JOYPADS {self.players}\n"
        if not self.enabled:
            return
        if self.players > 1:
            extra = self.players - 1
            plan.charge("sgb", "wram", 6 + 5 * extra)
            out.header += f"""
#define HR_MULTIPLAYER 1
extern uint8_t hr_pad_count;
extern uint8_t hr_pad_held[{extra}], hr_pad_pressed[{extra}], hr_pad_released[{extra}];
void hr_pad_init(void);
"""
        out.header += """
extern uint8_t hr_sgb;
void hr_sgb_boot(void) BANKED;
void hr_sgb_region(uint8_t x, uint8_t y, uint8_t width, uint8_t height, uint8_t mask, uint8_t colors) BANKED;
void hr_sgb_style(uint8_t style) BANKED;
void hr_sgb_area(uint8_t x, uint8_t y, uint8_t width, uint8_t height, uint8_t palette) BANKED;
"""
        if self.live:
            plan.charge("sgb", "wram", 32)
            out.header += """
#define HR_SGB_LIVE 1
extern uint8_t hr_sgb_inks[32];
void hr_sgb_refresh(uint8_t first, uint8_t last) BANKED;
"""
        data = b"".join(self.styles.values())
        offsets = [0]
        for i, (name, commands) in enumerate(self.styles.items()):
            out.header += f"#define SGB_{name} {i}\n"
            offsets.append(offsets[-1] + len(commands) // 16)
        source = f"#define STYLE_COUNT {len(self.styles)}\n"
        if data:
            source += array("style_index", offsets, private=True)
            source += array("style_data", data, private=True)
        size = len(data) + len(offsets)
        if self.frame:
            tiles, picture = self.frame
            source += f"#define BORDER_COUNT {len(tiles) // 32}\n"
            source += array("border_tiles", tiles, private=True)
            source += array("border_picture", picture, private=True)
            size += len(tiles) + len(picture)
        plan.charge("sgb", "rom", size)
        plan.charge("sgb", "wram", 1)
        runtime = Path(__file__).with_name("sgb_runtime.h").read_text(encoding="utf-8")
        out.files["game_sgb.c"] = module(source + runtime)
