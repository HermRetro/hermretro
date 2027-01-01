"""Compile rows that can grow when the value of a field changes on the cartridge."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Field:
    column: int
    name: str
    width: int
    writer: str
    flexible: bool = False
    face: str | None = None

    def paint(self, at, index):
        draw = self._write(at, index)
        if self.face:
            return f"hr_glyph_override=FONT_{self.face}+1; {draw} hr_glyph_override=0;"
        return draw

    def _write(self, at, index):
        if self.writer == "hr_character":
            return f"hr_panel[{at}]=hr_character({self.name});"
        if self.flexible:
            return f"{self.writer}({at},hr_value_{index},hr_span_{index});"
        return f"{self.writer}({at},{self.name},{self.width});"


def capacity(tiles, fields, columns):
    """Reserve the largest reachable footprint for a persistent tile stamp."""
    return min(columns, len(tiles) + sum(5 for item in fields if item.flexible))


def shift(align, spare):
    return {"left": "0", "center": f"({spare})/2", "right": spare}[align]


def render(tiles, fields, array, offset, columns, align="left", *, keep=None, opaque=False):
    """Use literal offsets for ordinary HUD rows. Moving fields need one measured pass."""
    moving = [i for i, item in enumerate(fields) if item.flexible]
    if not moving:
        spare = columns - len(tiles)
        pos = offset + {"left": 0, "center": spare // 2, "right": spare}[align]
        lines = []
        if array:
            lines.append(f"memcpy(&hr_panel[{pos}],{array},{len(tiles)});")
        for i, item in enumerate(fields):
            lines.append(item.paint(pos + item.column, i))
        if opaque and 0 in tiles:
            lines.append(f"hr_cover_blanks({pos},{len(tiles)});")
        if keep is not None:
            lines.append(f"hr_keep_text({keep},{len(tiles)});")
        return " ".join(lines)

    # Take a single value snapshot per insertion, including volatile counters.
    # Keep all writes behind the length check, even for an overlong signed number.
    lines = ["{"]
    for i in moving:
        lines.extend(
            (f"int16_t hr_value_{i}={fields[i].name};", f"uint8_t hr_span_{i}=hr_decimal_width(hr_value_{i});")
        )
    widths = "+".join(f"hr_span_{i}" for i in moving)
    lines.append(f"uint8_t hr_length={len(tiles) - len(moving)}+{widths};")
    lines.append(f"if (hr_length>{columns}) overflow|=64; else {{")
    lines.append(f"uint16_t hr_at={offset}+{shift(align, f'{columns}-hr_length')};")
    # Copy consecutive static cells as a single run. Fixed fields within a run
    # share its displacement and retain clock punctuation in the tile data.
    start = first = 0
    for index in [*moving, len(fields)]:
        end = fields[index].column if index < len(fields) else len(tiles)
        if end > start:
            if array:
                lines.append(f"memcpy(&hr_panel[hr_at],{array}+{start},{end - start});")
            for n in range(first, index):
                lines.append(fields[n].paint(f"hr_at+{fields[n].column - start}", n))
            if index < len(fields):
                lines.append(f"hr_at+={end - start};")
        if index < len(fields):
            lines.append(fields[index].paint("hr_at", index))
            lines.append(f"hr_at+=hr_span_{index};")
        first = index + 1
        start = end + 1
    if opaque:
        lines.append(f"hr_cover_blanks({offset}+{shift(align, f'{columns}-hr_length')},hr_length);")
    if keep is not None:
        lines.append(f"hr_keep_text({keep},hr_length);")
    lines.append("} }")
    return " ".join(lines)
