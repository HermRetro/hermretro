"""Compile fixed HUD rows and conditional window overlays."""

from dataclasses import dataclass

from ..compiler.contract import number


@dataclass(frozen=True)
class Label:
    text: str
    row: int
    when: str
    align: str

    def draw(self, font):
        return font.line(font.ui.localize(self.text), self.row, align=self.align)


@dataclass(frozen=True)
class Panel:
    shade: int
    row: int
    when: str

    def draw(self, font):
        tile = font.tile([[self.shade] * 8 for _ in range(8)])
        return f"memset(hr_panel,{tile},{20 * (self.row + 1)});"


@dataclass(frozen=True)
class Meter:
    field: str
    maximum: int
    row: int
    when: str
    width: int
    x: int
    full: str
    empty: str

    def draw(self, font):
        number(self.maximum, 1, 32767, "maximum")
        number(self.width, 1, 20, "meter width")
        number(self.x, 0, 20 - self.width, "x")
        offset = number(self.row, 0, 17, "meter row") * 20 + self.x
        full, empty = font.letter(self.full), font.letter(self.empty)
        return f"hr_meter({offset},{self.field},{self.maximum},{self.width},{full},{empty});"


def widgets(rows, font):
    lines = []
    for widget in rows:
        count = number(widget.row, 0, 17, "HUD row") + 1
        draw = widget.draw(font)
        lines.append(f"if ({widget.when}) {{ if (hr_layout_rows < {count}) hr_layout_rows = {count}; {draw} }}")
    return "\n    ".join(lines)
