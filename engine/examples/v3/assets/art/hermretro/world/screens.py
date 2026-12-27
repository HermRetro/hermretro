"""Store repeated display rows once for fast doorways into small rooms."""

from ..compiler.emit import array, module

WIDTH, HEIGHT = 20, 18
# Include the spare edges that the streaming renderer owns.
COLUMNS, ROWS = 23, 19


class ScreenCache:
    def __init__(self, rooms, budget):
        self.limit = budget if rooms > 1 else 0
        self.lookup = bytearray([255]) * rooms
        self.pages = {}
        self.rows = {}

    def add(self, index, cells, records):
        """Return the extra ROM cost. Full caches fall back to ordinary streaming."""
        if (not self.limit and not self.pages) or len(cells) != HEIGHT or len(cells[0]) != WIDTH:
            return 0
        lines = []
        for plane in (0, 1):
            for row in cells:
                lines.append(bytes(records[tile][plane] for tile in row).ljust(COLUMNS, b"\0"))
            lines.append(bytes(COLUMNS))
        # Try a copy so rejecting a room cannot consume IDs or the next room's budget.
        rows = self.rows.copy()
        ids = [rows.setdefault(line, len(rows)) for line in lines]
        if len(rows) > 256:
            return 0
        page = bytes(ids)
        cost = COLUMNS * (len(rows) - len(self.rows))
        if page not in self.pages:
            cost += len(page)
        if not self.pages:
            cost += len(self.lookup)
        if cost > self.limit:
            return 0
        self.limit -= cost
        self.rows = rows
        self.lookup[index] = self.pages.setdefault(page, len(self.pages))
        return cost

    def emit(self, out):
        # Streaming and precomputed maps must cover identical spare edges.
        out.header += f"\n#define HR_VIEW_COLUMNS {COLUMNS}\n#define HR_VIEW_ROWS {ROWS}\n"
        if not self.pages:
            return
        fn = "uint8_t hr_copy_screen(void) BANKED"
        out.header += f"\n#define HR_SCREEN_CACHE 1\n{fn};\n"
        out.files["game_screens.c"] = module(
            array("hr_screen_ids", self.lookup, private=True)
            + array("hr_screen_pages", b"".join(self.pages), private=True)
            + array("hr_screen_lines", b"".join(self.rows), private=True)
            + f"""
static void hr_copy_plane(const uint8_t *page) {{
    for (uint8_t y = 0; y < {ROWS}; ++y)
        set_data((uint8_t *)0x9800 + (uint16_t)y * 32, hr_screen_lines + (uint16_t)*page++ * {COLUMNS}, {COLUMNS});
}}
{fn} {{
    uint8_t index = hr_screen_ids[stage];
    if (index == 255) return 0;
    const uint8_t *page = hr_screen_pages + (uint16_t)index * {2 * ROWS};
#ifdef HR_MAP_COLORS
    if (_cpu == CGB_TYPE) {{
        VBK_REG = VBK_ATTRIBUTES;
        hr_copy_plane(page + {ROWS});
        VBK_REG = VBK_TILES;
    }}
#endif
    hr_copy_plane(page);
    return 1;
}}
"""
        )
