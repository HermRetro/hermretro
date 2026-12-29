"""Compile text draws into room-local tile snapshots, shared by overlapping writes."""

from dataclasses import dataclass
from pathlib import Path

from ..compiler.contract import number
from ..compiler.emit import array, module

LAYERS = ("background", "overlay")


@dataclass(frozen=True)
class Draw:
    text: str
    x: int
    y: int
    window: bool


@dataclass(frozen=True)
class Line:
    window: bool
    row: int
    x: int
    tiles: tuple
    fields: tuple

    def cells(self):
        for column in range(self.x, self.x + len(self.tiles)):
            yield self.window, self.row, column


def layer(name):
    if name not in LAYERS:
        raise ValueError("Draw on the background or overlay")
    return name == "overlay"


def add(ui, text, x, y, target):
    window = layer(target)
    if not isinstance(text, str) or not 1 <= len(text) <= 4096:
        raise ValueError("Draw 1 to 4096 characters")
    number(x, 0, 19 if window else 255, "draw column")
    number(y, 0, 17 if window else 255, "draw row")
    item = Draw(text, x, y, window)
    index = ui.draws.setdefault(item, len(ui.draws))
    number(index, 0, 254, "draw action index")
    ui.game.use("interface")
    return f"hr_stamp_text({index})"


def layout(ui, font):
    commands = []
    for item in ui.draws:
        lines = []
        for y, row in enumerate(ui.localize(item.text).split("\n"), item.y):
            number(y, 0, 17 if item.window else 255, "draw row")
            tiles, fields = font.layout(row)
            if not tiles:
                continue
            columns = 20 - item.x if item.window else min(20, 256 - item.x)
            if len(tiles) > columns:
                raise ValueError(f"Draw at ({item.x}, {y}) needs {len(tiles)} columns. Use at most {columns}.")
            lines.append(Line(item.window, y, item.x, tuple(tiles), tuple(fields)))
        if not lines:
            raise ValueError("Draw needs at least one visible cell")
        commands.append(lines)
    return commands


def writer(out, index, commands, slots):
    """Stage one row in the unpublished window buffer. Save the resolved digits, too."""
    lines = []
    strings = {}
    for key, command in enumerate(commands):
        lines.append(f"case {key}:")
        for line in command:
            name = strings.setdefault(line.tiles, f"row_{len(strings)}")
            width = len(line.tiles)
            lines.append(f"    memcpy(hr_panel,{name},{width});")
            for offset, field, size, fn in line.fields:
                lines.append(f"    {fn}({offset},{field},{size});")
            start = slots[line.window, line.row, line.x]
            lines.append(f"    hr_keep_text({start},{width});")
        lines.append("    break;")
    table = "".join(array(name, tiles, private=True) for tiles, name in strings.items())
    signature = f"void hr_draw_{index}(uint8_t id) BANKED"
    out.header += "\n" + signature + ";\n"
    out.files[f"game_draw_{index}.c"] = module(
        table
        + f"""
{signature} {{
    switch(id) {{
    {chr(10).join(lines)}
    }}
}}
"""
    )


def compile_draws(ui, layouts, selector, out, plan):
    if not ui.draws:
        if ui.eraser:
            out.header += "\n#define hr_erase_text(window) ((void)0)\n"
        return
    cells = sorted({cell for lang in layouts for lines in lang.draws for line in lines for cell in line.cells()})
    count = number(len(cells), 1, 720, "drawn cells")
    world = sum(not window for window, _, _ in cells)
    if world and not ui.game.world.rooms:
        raise ValueError("Use g.room for a background draw or draw on the overlay")
    slots = {cell: i for i, cell in enumerate(cells)}
    size = count + (count + 7) // 8
    plan.charge("interface", "wram", size + bool(world))
    plan.charge("interface", "rom", 2 * count)
    out.remember(size, "hr_ink")
    # Ending dialogue also releases the interface. Only an actual room
    # exit should discard ink already drawn on the map or the window.
    out.after["leave"] = out.after.get("leave", "") + "\nhr_erase_text(0); hr_erase_text(1);"
    out.header += f"""
#define HR_DRAW_CELLS {count}
#define HR_DRAW_WORLD {world}
extern uint8_t hr_ink[{size}];
void hr_keep_text(uint16_t start, uint8_t width) BANKED;
void hr_stamp_text(uint8_t id) BANKED;
void hr_erase_text(uint8_t window) BANKED;
#if HR_DRAW_WORLD
extern uint8_t hr_draw_dirty;
void hr_draw_map(int16_t left, int16_t top) BANKED;
void hr_draw_remove(uint16_t x, uint16_t y) BANKED;
#endif
#if HR_DRAW_CELLS > HR_DRAW_WORLD
void hr_draw_window(void) BANKED;
#endif
"""
    switch = []
    for i, lang in enumerate(layouts):
        writer(out, i, lang.draws, slots)
        switch.append(f"case {i}: hr_draw_{i}(id); break;")
    action = "hr_draw_0(id);" if len(layouts) == 1 else f"switch ({selector}) {{ {chr(10).join(switch)} }}"
    locations = array("positions", [v for _, y, x in cells for v in (x, y)], private=True)
    runtime = Path(__file__).with_name("stamps.c").read_text()
    out.files["game_draw.c"] = module(locations + runtime + f"\nvoid hr_stamp_text(uint8_t id) BANKED {{ {action} }}\n")
