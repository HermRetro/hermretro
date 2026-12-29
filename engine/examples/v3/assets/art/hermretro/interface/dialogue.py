"""Compile paged messages and menu choices into small, separately banked screens."""

from dataclasses import dataclass

from ..compiler.contract import number
from ..compiler.emit import module
from ..graphics.pixels import block
from . import cues, positions, runs
from .boxes import Box
from .text import Typesetter


@dataclass(frozen=True)
class Message:
    name: str
    text: str | list
    speaker: str
    portrait: str | None
    choices: dict
    speed: int
    columns: int
    cancel: bool
    on_close: str
    marks: dict
    marker: str
    stay: bool
    frame: str | bool | None
    modal: bool
    duration: int
    box: Box


def wrap(text, limit, font):
    """Keep field placeholders intact when measuring a line."""
    lines = []
    active = ""
    for paragraph in text.split("\n"):
        line = ""
        for word in paragraph.split():
            trial = line + " " + word if line else active + word
            if cues.width(font, trial) > limit:
                active = runs.carry(line)
                if not line or cues.width(font, active + word) > limit:
                    raise ValueError(f"{word!r} is wider than {limit} dialogue columns. Add a space.")
                lines.append(line)
                line = active + word
            else:
                line = trial
        lines.append(line)
        active = runs.carry(line) or active
    return lines


def portrait(font, name, column, start):
    if not name:
        return 0, 0, []
    if name in font.ui.portraits:
        pixels = font.ui.portraits[name]
        height, width = len(pixels), len(pixels[0])
    elif name in font.art.pose_info:
        width, height, pixels, _ = font.art.pose_info[name]
    else:
        raise ValueError(f"Give portrait {name} an existing sprite or g.ui.portrait")
    lines = []
    for y in range(0, height, 8):
        for x in range(0, width, 8):
            tile = font.tile(block(pixels, x, y))
            offset = (start + y // 8) * 20 + column + x // 8
            lines.append(f"hr_panel[{offset}] = {tile};")
    gap = int(name not in font.ui.portraits)
    return (width + 7) // 8 + gap, (height + 7) // 8, lines


def paginate(message, font, origin, bounds):
    page_size = message.box.lines or font.ui.lines
    paragraphs = message.text if isinstance(message.text, list) else [message.text]
    x, y = origin
    width = bounds[2] - x
    for paragraph in paragraphs:
        text = font.ui.localize(paragraph)
        if "!P:" in text or "!R:" in text:
            yield positions.positioned(text, font, origin, bounds)
            continue
        lines = wrap(text, width, font)
        for start in range(0, len(lines), page_size):
            chunk = lines[start : start + page_size]
            spans = [positions.Span(line, y + i, x, width) for i, line in enumerate(chunk) if line]
            yield spans, y + (len(chunk) if chunk != [""] else 0)


def emit_message(ui, message, out, name):
    font = Typesetter(ui, opaque=message.box.retain, count_spaces=message.box.studio_timing)
    frame = next(iter(ui.frames), False) if message.frame is None else message.frame
    if frame is not False and (not isinstance(frame, str) or frame not in ui.frames):
        raise ValueError(f"Unknown dialogue frame {frame!r}. Use g.ui.frame first or frame=False.")
    edge = int(bool(frame))
    box = message.box
    column, start = box.inset or (edge, edge)
    if start < edge or column < edge:
        raise ValueError("Leave a tile for the frame or use frame=False")
    margin, face_rows, face = portrait(font, message.portrait, column, start)
    margin += column
    width = number(box.width - margin - edge, 1, 20, "columns beside the portrait")
    speaker = ui.localize(message.speaker)
    headings = face[:]
    if speaker:
        headings.append(font.line(speaker, start, indent=margin, columns=width))
    origin = margin, start + int(bool(speaker))
    bounds = margin if face else edge, start + 1 if speaker else edge, box.width - edge, 18 - edge
    pages = list(paginate(message, font, origin, bounds))
    number(len(pages), 1, 64, "message pages")
    if not message.modal and len(pages) != 1:
        raise ValueError("A nonmodal message needs one page. Increase lines or shorten the text.")
    choices = message.choices
    number(len(choices), 0, 32, "choices")
    columns = number(message.columns, 1, 5, "menu columns")
    if box.layout == "columns":
        columns = number((len(choices) + 3) // 4, 1, 5, "menu columns")
    elif box.layout != "grid":
        columns = 1
    size = (box.width - edge * 2) // columns
    cases = []
    max_rows = 1
    reorder = []
    for i, (spans, row) in enumerate(pages):
        final = i == len(pages) - 1
        stops = cues.Cues(message.modal)
        draw, scatter = positions.draw(font, stops, spans)
        if scatter:
            reorder.append(f"if (dialogue_page == {i}) {{ {scatter} }}")
        row = max(row, start + face_rows)
        if final and message.name in ui.diagrams:
            if box.width < 20:
                raise ValueError("Use the full window width for travel maps")
            diagram = ui.diagrams[message.name]
            draw.append(diagram.draw(font, row, edge))
            row += len(diagram.rows)
        if final and choices:
            for n, option in enumerate(choices):
                if box.layout == "columns":
                    x, y = edge + (n // 4) * size, row + n % 4
                else:
                    x, y = edge + (n % columns) * size, row + n // columns
                draw.append(font.line(ui.localize(option), y, indent=x + 1, columns=size - 1 - bool(message.marks)))
                if option in message.marks:
                    draw.append(
                        f"if ({message.marks[option]}) hr_panel[{y * 20 + x + size - 1}]={font.letter(message.marker)};"
                    )
                draw.append(f"if (choice == {n}) hr_panel[{y * 20 + x}] = {font.letter(ui.cursor)};")
            row += min(4, len(choices)) if box.layout == "columns" else (len(choices) + columns - 1) // columns
        height = number(max(box.rows, max(edge + 1, row) + edge), 1, 18, "dialogue height")
        max_rows = max(max_rows, height)
        if stops.count:
            font.cues = True
        body = "\n            ".join(draw)
        cases.append(f"""case {i}:
            hr_layout_rows={height}; hr_options={len(choices) if final else 0};
            {body}
            break;""")
    switch = "\n        ".join(cases)
    if message.box.retain:
        headings.append("hr_restore_panel();")
    if frame:
        headings.append(f"hr_border(FRAME_{frame});")
    elif ui.frames:
        headings.append("dialogue_frame = 0;")
    top = "\n    ".join(reorder + headings)
    render = f"void hr_page_{name}(void) BANKED"
    speed = str(number(message.speed, 0, 60, "text speed"))
    if ui.paced and not message.choices:
        speed = f"hr_text_interval == 255 ? {speed} : hr_text_interval"
    out.header += f"\n{render};"
    out.files[f"game_page_{name}.c"] = module(
        font.tables()
        + f"""
{render} {{
    hr_pages = {len(pages)}; hr_speed = {speed};
    hr_columns = {columns}; hr_cancel = {int(message.cancel)};
    switch (dialogue_page) {{
        {switch}
    }}
    hr_reveal();
    {top}
}}
"""
    )
    return max_rows, font


def response(message):
    """Leave rendering banked per page. Only selection and close actions use game helpers."""
    actions = [f"if (selection == {i}) {{ {action}; }}" for i, action in enumerate(message.choices.values()) if action]
    if message.stay:
        actions.append(f"""if (selection < {len(message.choices)} && !dialogue) {{
            hr_show(MSG_{message.name});
            dialogue_page = hr_pages - 1;
            choice = selection;
            return;
        }}""")
    if message.on_close:
        actions.append(message.on_close + ";")
    if not actions:
        return ""
    body = "\n        ".join(actions)
    return f"case MSG_{message.name}: {{\n        {body}\n        break;\n    }}"
