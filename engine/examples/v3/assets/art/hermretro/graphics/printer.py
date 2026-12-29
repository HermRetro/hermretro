"""Compile monochrome pictures directly to the printer's two-row tile strips."""

from ..compiler.contract import ident, number
from ..compiler.emit import array, module
from .pixels import block, palette, pixels, planar


class Printer:
    def __init__(self, game):
        self.game = game
        self.pictures = {}
        self.live = False

    def capture(self, source="background", *, y=0, height=18, margin=2, invert=False):
        """Print full tile rows of the displayed background or overlay. B cancels."""
        if source not in ("background", "overlay") or type(invert) is not bool:
            raise ValueError("Choose background or overlay and a boolean invert flag")
        number(y, 0, 16, "first printer row")
        number(height, 2, 18 - y, "printer height")
        if height % 2:
            raise ValueError("Print an even number of tile rows")
        number(margin, 0, 15, "paper feed")
        self.game.use("printer")
        self.live = True
        return f"hr_print_screen({1 if source == 'background' else 2},{y},{height // 2},{margin},{int(invert)})"

    def image(self, name, image):
        if ident(name) in self.pictures:
            raise ValueError(f"Duplicate printable picture {name}")
        rows = pixels(image, palette("ffffff aaaaaa 555555 000000"))
        if len(rows[0]) != 160 or len(rows) % 16 or len(rows) > 144:
            raise ValueError(f"{name}: use 160 pixels across and a multiple of 16 up to 144 high")
        self.pictures[name] = b"".join(
            planar(block(rows, x, y)) for y in range(0, len(rows), 8) for x in range(0, 160, 8)
        )
        self.game.use("printer")
        return f"hr_print(PRINT_{name})"

    def compile(self, out, plan):
        if "printer" not in plan.packages:
            return
        number(
            len(self.pictures),
            0 if self.live else 1,
            64,
            "printable pictures, use g.printer.image or g.printer.capture",
        )
        if self.live:
            plan.charge("printer", "wram", 5)
            out.header += "\n#define HR_PRINT_SCREEN 1\n"
            out.header += "uint8_t hr_print_screen(uint8_t layer, uint8_t row, uint8_t count, uint8_t feed, uint8_t invert) BANKED;\n"
        sources = {}
        reads = []
        sizes = []
        for i, (name, data) in enumerate(self.pictures.items()):
            out.header += f"\n#define PRINT_{name} {i}\n"
            sizes.append(len(data) // 640)
            if data not in sources:
                plan.charge("printer", "rom", len(data))
                fn = f"hr_paper_{i}"
                sources[data] = fn
                out.header += f"uint8_t {fn}(uint16_t at) BANKED;\n"
                out.files[f"game_paper_{i}.c"] = module(
                    array("hr_print_dots", data, private=True)
                    + f"""
uint8_t {fn}(uint16_t at) BANKED {{
    return at<sizeof(hr_print_dots) ? hr_print_dots[at] : 0;
}}
"""
                )
            reads.append(f"case PRINT_{name}: return {sources[data]}(at);")
        out.files["game_printer.h"] = (
            array("strips", sizes, private=True)
            + f"""
static uint8_t read_dot(uint8_t id,uint16_t at) {{
    switch(id) {{
        {chr(10).join(reads)}
        default: return 0;
    }}
}}
"""
        )
