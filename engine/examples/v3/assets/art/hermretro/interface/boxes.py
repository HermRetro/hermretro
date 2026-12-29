"""Optional dialogue placement, close controls and menu navigation."""

from dataclasses import dataclass

from ..compiler.contract import number
from ..compiler.emit import module
from .pacing import speed


@dataclass(frozen=True, kw_only=True)
class Box:
    position: str = "bottom"
    width: int = 20
    rows: int = 1
    lines: int | None = None
    inset: tuple | None = None
    close: str = "a"
    delay: int | None = None
    fast: bool = True
    retain: bool = False
    studio_timing: bool = False
    slide: tuple | None = None
    layout: str = "grid"
    initial: str | None = None

    def __post_init__(self):
        number(self.width, 4, 20, "window width")
        number(self.rows, 1, 18, "window rows")
        if self.lines is not None:
            number(self.lines, 1, 18, "lines per page")
        if self.position not in ("top", "bottom"):
            raise ValueError("Choose a top or bottom window")
        if self.inset is not None:
            if not isinstance(self.inset, tuple) or len(self.inset) != 2:
                raise ValueError("Give inset=(column,row) in tiles")
            number(self.inset[0], 0, self.width - 1, "text column")
            number(self.inset[1], 0, 17, "text row")
        if self.close not in ("a", "b", "any"):
            raise ValueError("Choose a, b or any for the close button")
        if self.delay is not None:
            number(self.delay, 0, 65534, "automatic close delay")
        if type(self.fast) is not bool:
            raise ValueError("Use fast=True to enable quick text reveal")
        if type(self.studio_timing) is not bool:
            raise ValueError("Use studio_timing=True for Studio page turns and letter spacing")
        if type(self.retain) is not bool:
            raise ValueError("Use retain=True to write over the previous message")
        if self.slide is not None:
            if not isinstance(self.slide, tuple) or len(self.slide) != 2:
                raise ValueError("Use slide=(enter,exit) for the two panel speeds")
            for value in self.slide:
                if type(value) is not int or value != -1:
                    speed(value)
        if self.layout not in ("grid", "list", "columns", "choice"):
            raise ValueError("Choose grid, list, columns or choice navigation")
        if self.initial is not None and not isinstance(self.initial, str):
            raise ValueError("Use a field name for the one-based initial selection")

    def validate(self, game, modal, choices):
        if self.initial is not None and (not choices or self.initial not in game.fields):
            raise ValueError("An initial selection needs a menu and an existing field")
        if self.delay is not None and (not modal or choices):
            raise ValueError("Use delay for modal text without choices")
        if self.layout != "grid" and not choices:
            raise ValueError("Menu navigation needs choices")
        if self.layout == "columns" and len(choices) > 20:
            raise ValueError("Use at most five columns of four options")
        if choices and self.close != "a":
            raise ValueError("Use A to confirm a menu and cancel=True to dismiss it with B")
        if self.layout == "choice" and len(choices) != 2:
            raise ValueError("Choice navigation needs exactly two options")


def compile_boxes(ui, out, plan):
    # Grid is row-major. Lists and four-row columns are column-major.
    # A two-way choice ignores left/right and accepts only up/down.
    strides = {"grid": 0, "list": 32, "columns": 4, "choice": 255}
    buttons = {"a": "J_A", "b": "J_B", "any": "255"}
    cases = []
    for message in ui.messages.values():
        box = message.box
        settings = []
        if box.position == "top":
            settings.append("hr_box.top=1;")
        if box.width < 20:
            settings.append(f"hr_box.left={20 - box.width};")
        if box.close != "a":
            settings.append(f"hr_box.confirm={buttons[box.close]};")
        if not box.fast:
            settings.append("hr_box.fast=0;")
        if box.delay is not None:
            settings.append(f"hr_box.delay={box.delay}u;")
        if stride := strides[box.layout]:
            settings.append(f"hr_box.stride={stride};")
        if field := box.initial:
            size = len(message.choices)
            settings.append(f"if ({field}>0) choice={field}>{size}?{size - 1}:{field}-1;")
        if settings:
            cases.append(f"case MSG_{message.name}: {' '.join(settings)} break;")
    # Pure layout options (insets, wrapping and minimum height) cost no runtime state.
    if not cases:
        return
    plan.charge("interface", "wram", 7)
    out.remember(7, "hr_box")
    out.header += """
#define HR_BOXES 1
typedef struct {
    uint16_t delay;
    uint8_t left, top, confirm, fast, stride;
} hr_box_t;
extern hr_box_t hr_box;
void hr_open_box(uint8_t hr_message) BANKED;
"""
    out.files["game_boxes.c"] = module(f"""
hr_box_t hr_box;

void hr_open_box(uint8_t hr_message) BANKED {{
    hr_box.delay=65535u;
    hr_box.left=hr_box.top=hr_box.stride=0;
    hr_box.confirm=J_A;
    hr_box.fast=1;
    switch (hr_message) {{
        {chr(10).join(cases)}
        default: break;
    }}
}}
""")
