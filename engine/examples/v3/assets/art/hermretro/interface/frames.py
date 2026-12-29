"""Compile 24×24 borders once. Renderers share the same eight tile indices."""

from ..compiler.contract import number
from ..compiler.emit import module
from ..graphics.pixels import block, pixels
from .text import Typesetter


def border_tiles(ui, source, color):
    font = Typesetter(ui)
    if source is None:

        def point(x, y):
            edge = x in (5, 18) or y in (5, 18)
            return color if edge and 5 <= x <= 18 and 5 <= y <= 18 else 0

        rows = [[point(x, y) for x in range(24)] for y in range(24)]
    else:
        rows = pixels(source, font.art.colors(ui.colors))
        if len(rows) != 24 or len(rows[0]) != 24:
            raise ValueError("Use a 24 by 24 dialogue frame. The center tile is reserved for text.")
    return [font.tile(block(rows, x, y)) for y in (0, 8, 16) for x in (0, 8, 16) if (x, y) != (8, 8)]


def compile_frames(ui, out, plan):
    if not ui.frames:
        return
    number(len(ui.frames), 1, 32, "dialogue frames")
    rows = []
    for i, (name, (source, color)) in enumerate(ui.frames.items(), 1):
        out.header += f"\n#define FRAME_{name} {i}"
        rows.append("{" + ",".join(map(str, border_tiles(ui, source, color))) + "}")
    plan.charge("interface", "wram", 2)
    plan.charge("interface", "rom", len(rows) * 8)
    out.remember(1, "hr_frame_override")
    out.header += f"""
#define HR_FRAMES {len(rows)}
extern uint8_t dialogue_frame, hr_frame_override;
uint8_t hr_set_frame(uint8_t frame) BANKED;
void hr_border(uint8_t frame) BANKED;
"""
    out.files["game_frames.c"] = module(f"static const uint8_t borders[][8]={{ {','.join(rows)} }};\n" + RENDER)


RENDER = """
uint8_t dialogue_frame, hr_frame_override;

uint8_t hr_set_frame(uint8_t frame) BANKED {
    if (frame > HR_FRAMES) return 0;
    hr_frame_override = frame;
    return 1;
}

void hr_border(uint8_t frame) BANKED {
    if (hr_frame_override) frame = hr_frame_override;
    if (!frame || frame > HR_FRAMES || hr_layout_rows < 3 || hr_layout_rows > HR_UI_ROWS) return;
    dialogue_frame = frame;
    const uint8_t *tile = borders[frame - 1];
    uint8_t *bottom = hr_panel + (hr_layout_rows - 1u) * 20u;
#ifdef HR_BOXES
    uint8_t right = 19 - hr_box.left;
#else
    uint8_t right = 19;
#endif
    hr_panel[0] = tile[0];
    memset(hr_panel + 1, tile[1], right - 1);
    hr_panel[right] = tile[2];
    for (uint8_t *line = hr_panel + 20; line < bottom; line += 20) {
        line[0] = tile[3];
        line[right] = tile[4];
    }
    bottom[0] = tile[5];
    memset(bottom + 1, tile[6], right - 1);
    bottom[right] = tile[7];
}
"""
