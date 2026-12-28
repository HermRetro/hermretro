"""Compile monochrome pictures directly to the printer's two-row tile strips."""

from ..compiler.contract import ident, number
from ..compiler.emit import array, module
from .pixels import block, palette, pixels, planar


class Printer:
    def __init__(self, game):
        self.game = game
        self.pictures = {}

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
        number(len(self.pictures), 1, 64, "printable pictures, use g.printer.image")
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
