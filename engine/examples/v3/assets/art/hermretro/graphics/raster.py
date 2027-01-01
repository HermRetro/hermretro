"""Reserve rows of the second tile map and prepare a compact scanline schedule."""

from dataclasses import dataclass

from ..compiler.contract import number
from ..compiler.emit import array, module


@dataclass
class Band:
    y: int
    rows: list
    parallax: int
    drift: int
    every: int
    wave: int
    reflect: bool
    when: str

    @property
    def end(self):
        return self.y + len(self.rows) * 8

    def cells(self, world):
        for row in self.rows[::-1] if self.reflect else self.rows:
            for mark in row * (32 // len(row)):
                if mark not in world.terrain:
                    raise ValueError(f"Define backdrop symbol {mark!r} with g.terrain first")
                tile, flags, _ = world.terrain[mark]
                yield tile, flags ^ (64 if self.reflect else 0)


class Raster:
    def __init__(self, game):
        self.game = game
        self.bands = []

    def add(self, y, rows, *, parallax=2, drift=0, every=4, wave=0, reflect=False, when="1"):
        if isinstance(rows, str):
            rows = rows.split()
        rows = list(rows)
        number(len(rows), 1, 18, "backdrop rows")
        for row in rows:
            if not isinstance(row, str) or len(row) not in (1, 2, 4, 8, 16, 32):
                raise ValueError("Each backdrop row repeats across 32 tiles. Give 1,2,4,8,16 or 32 symbols.")
        number(y, 0, 144 - 8 * len(rows), "band y")
        if y % 8 or type(parallax) is not int or parallax not in (0, 1, 2, 4, 8, 16):
            raise ValueError("Use a band y divisible by 8 and parallax 0,1,2,4,8 or 16.")
        number(drift, -8, 8, "band drift")
        number(every, 1, 255, "band drift interval")
        number(wave, 0, 8, "ripple strength")
        band = Band(y, rows, parallax, drift, every, wave, reflect, when)
        if any(b.y < band.end and band.y < b.end for b in self.bands):
            raise ValueError(f"Backdrop starting at y={y} overlaps another band")
        self.bands.append(band)
        self.game.use("raster")
        return self.game

    def compile(self, out, plan):
        if "raster" not in plan.packages:
            return
        number(len(self.bands), 1, 8, "backdrop bands")
        rows = sum(len(b.rows) for b in self.bands)
        top = 32 - rows
        if top < self.game.ui.rows:
            raise ValueError(
                f"Window and backdrop need {rows + self.game.ui.rows} of 32 rows. Reduce dialogue height or backdrop rows."
            )
        controls = []
        positions = []
        cells = []
        schedule = {}
        bands = sorted(self.bands, key=lambda b: b.y)
        for index, b in enumerate(bands):
            # SCY maps the first visible line to this layer's row in the second map.
            offset = (top + len(cells) // 32) * 8 - b.y
            cells.extend(b.cells(self.game.world))
            x = f"camera_x >> {b.parallax.bit_length() - 1}" if b.parallax else "0"
            positions.append(f"    x[{index}]=(uint8_t)({x})+drift[{index}];")
            controls.append(f"    if({b.when}) hr_visible_bands|={1 << index};")
            for y in range(b.y, b.end, 4 if b.wave else 144):
                schedule[y] = (index, offset & 255, b.wave)
            if b.end < 144:
                schedule[b.end] = (255, 0, 0)
        schedule.setdefault(0, (255, 0, 0))
        starts = sorted(schedule)
        stripes = []
        for j, y in enumerate(starts):
            until = starts[j + 1] - 1 if j + 1 < len(starts) else 255
            owner, offset, wave = schedule[y]
            stripes.append(f"    {{{owner}, {offset}, {wave}, {until}}}")
        tiles, attrs = zip(*cells, strict=True)
        plan.charge("raster", "wram", 8 * len(schedule) + 3 * len(bands) + 6)
        if "overlay" in plan.packages:
            plan.charge("raster", "wram", 12)
        plan.charge("raster", "rom", 2 * len(cells) + 4 * len(schedule) + 2 * len(bands))
        out.header += f"""
#define HR_BAND_COUNT {len(bands)}
#define HR_BAND_ROWS {rows}
#define HR_STRIPE_COUNT {len(schedule)}
uint8_t hr_band_mask(void) BANKED;
"""
        out.files["game_bands.c"] = module(
            "uint8_t hr_band_mask(void) BANKED {\n    uint8_t hr_visible_bands=0;\n"
            + "\n".join(controls)
            + "\n    return hr_visible_bands;\n}"
        )
        out.files["game_backdrop.h"] = (
            array("backdrop", tiles, private=True)
            + array("attrs", attrs, private=True)
            + array("interval", [b.every for b in bands], private=True)
            + array("velocity", [b.drift for b in bands], "int8_t", private=True)
            + "static const Stripe stripes[]={\n"
            + ",\n".join(stripes)
            + "\n};\n"
            + "static void move_bands(void) {\n"
            + "\n".join(positions)
            + "\n}\n"
        )
