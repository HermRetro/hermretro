"""Compile paged messages and menu choices into small, separately banked screens."""

from dataclasses import dataclass

from ..compiler.contract import number
from ..compiler.emit import module
from ..graphics.pixels import block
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


def wrap(text, limit, font):
    """Keep field placeholders intact when measuring a line."""
    lines = []
    for paragraph in text.split("\n"):
        line = ""
        for word in paragraph.split():
            trial = line + " " + word if line else word
            if font.width(trial) > limit:
                if not line or font.width(word) > limit:
                    raise ValueError(f"{word!r} is wider than {limit} dialogue columns. Add a space.")
                lines.append(line)
                line = word
            else:
                line = trial
        lines.append(line)
    return lines


def portrait(font, name):
    if not name:
        return 0, 0, []
    if name not in font.art.pose_info:
        raise ValueError(f"Give portrait {name} an existing sprite")
    width, height, pixels, _ = font.art.pose_info[name]
    lines = []
    for y in range(0, height, 8):
        for x in range(0, width, 8):
            tile = font.tile(block(pixels, x, y))
            lines.append(f"hr_panel[{y // 8 * 20 + x // 8}] = {tile};")
    return (width + 7) // 8 + 1, (height + 7) // 8, lines


def emit_message(ui, message, out):
    font = Typesetter(ui)
    margin, face_rows, face = portrait(font, message.portrait)
    width = 20 - margin
    speaker = ui.localize(message.speaker)
    headings = face[:]
    if speaker:
        headings.append(font.line(speaker, 0, indent=margin, columns=width))
    pages = []
    for paragraph in message.text if isinstance(message.text, list) else [message.text]:
        lines = wrap(ui.localize(paragraph), width, font)
        pages.extend(lines[i : i + ui.lines] for i in range(0, len(lines), ui.lines))
    number(len(pages), 1, 64, "message pages")
    choices = message.choices
    number(len(choices), 0, 32, "choices")
    columns = number(message.columns, 1, 5, "menu columns")
    size = 20 // columns
    cases = []
    max_rows = 1
    for i, lines in enumerate(pages):
        final = i == len(pages) - 1
        row = int(bool(speaker))
        draw = []
        for line in lines:
            if not line:
                continue
            draw.append(font.line(line, row, indent=margin, columns=width))
            row += 1
        row = max(row, face_rows)
        if final and message.name in ui.diagrams:
            diagram = ui.diagrams[message.name]
            draw.append(diagram.draw(font, row))
            row += len(diagram.rows)
        if final and choices:
            for n, option in enumerate(choices):
                x, y = (n % columns) * size, row + n // columns
                draw.append(
                    font.line(ui.localize(option), y, indent=x + 1, columns=size - 1 - bool(message.marks))
                )
                if option in message.marks:
                    draw.append(
                        f"if ({message.marks[option]}) hr_panel[{y * 20 + x + size - 1}]={font.letter(message.marker)};"
                    )
                draw.append(f"if (choice == {n}) hr_panel[{y * 20 + x}] = {font.letter(ui.cursor)};")
            row += (len(choices) + columns - 1) // columns
        height = number(max(1, row), 1, 18, "dialogue height")
        max_rows = max(max_rows, height)
        body = "\n            ".join(draw)
        cases.append(f"""case {i}:
            hr_layout_rows={height}; hr_options={len(choices) if final else 0};
            {body}
            break;""")
    switch = "\n        ".join(cases)
    top = "\n    ".join(headings)
    name = message.name
    render = f"void hr_page_{name}(void) BANKED"
    out.header += f"\n{render};"
    out.files[f"game_page_{name}.c"] = module(
        font.tables()
        + f"""
{render} {{
    hr_pages = {len(pages)}; hr_speed = {number(message.speed, 0, 60, "text speed")};
    hr_columns = {columns}; hr_cancel = {int(message.cancel)};
    switch (dialogue_page) {{
        {switch}
    }}
    hr_reveal();
    {top}
}}
"""
    )
    return max_rows, font, _response(message, len(pages) - 1)


def _response(message, last):
    """Leave rendering banked per page. Only selection and close actions use game helpers."""
    actions = [
        f"if (selection == {i}) {{ {action}; }}"
        for i, action in enumerate(message.choices.values())
        if action
    ]
    if message.stay:
        actions.append(f"""if (selection < {len(message.choices)} && !dialogue) {{
            hr_show(MSG_{message.name});
            dialogue_page = {last};
            choice = selection;
            return;
        }}""")
    if message.on_close:
        actions.append(message.on_close + ";")
    if not actions:
        return ""
    body = "\n        ".join(actions)
    return f"case MSG_{message.name}: {{\n        {body}\n        break;\n    }}"
