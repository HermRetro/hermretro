"""Fixed-width diagrams with one live tile per mapped location."""

from dataclasses import dataclass

from ..compiler.contract import number


@dataclass(frozen=True)
class Atlas:
    rows: tuple
    rooms: dict
    here: str
    unknown: str

    def __post_init__(self):
        number(len(self.rows), 1, 18, "map rows")
        if not all(isinstance(line, str) and len(line) <= 20 for line in self.rows):
            raise ValueError("Use at most 20 characters per map row")
        if not all(
            isinstance(token, str) and len(token) == 1 for token in [*self.rooms, self.here, self.unknown]
        ):
            raise ValueError("Use a single map character for each marker")
        for key in self.rooms:
            if "".join(self.rows).count(key) != 1:
                raise ValueError(f"Place map marker {key!r} exactly once")

    def draw(self, font, top, edge=0):
        number(top + len(self.rows), 1, 18 - edge, "map and heading rows")
        number(max(map(len, self.rows)), 1, 20 - edge * 2, "map columns")
        here, unknown = font.letter(self.here), font.letter(self.unknown)
        start = (20 - max(map(len, self.rows))) // 2
        codes = []
        for i, row in enumerate(self.rows):
            offset = (top + i) * 20 + start
            tiles = tuple(font.letter(char) if char != " " else 0 for char in row)
            if not tiles:
                continue
            line = font.strings.setdefault(tiles, f"line_{len(font.strings)}")
            codes.append(f"memcpy(&hr_panel[{offset}],{line},{len(row)});")
            for j, char in enumerate(row):
                if char in self.rooms:
                    room = self.rooms[char]
                    codes.append(
                        f"if (stage == ROOM_{room}) hr_panel[{offset + j}]={here}; "
                        f"else if (!visited_{room}) hr_panel[{offset + j}]={unknown};"
                    )
        return "\n".join(codes)
