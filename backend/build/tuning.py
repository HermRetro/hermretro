"""Apply only the integer settings that the game author exposed in a source file."""

from __future__ import annotations

import re
from pathlib import Path

__all__ = ["adjust", "source"]


def source(name) -> Path:
    if isinstance(name, str) and len(name) <= 240 and re.fullmatch(r"(?:src|plugins)/(?:[\w-]+/)*[\w.-]+\.[ch]", name):
        path = Path(name)
        if not path.name.startswith("."):
            return path
    raise ValueError("Use a relative .c or .h file under src/ or plugins/.")


def settings(names: str, values: str) -> dict[str, int]:
    keys = names.split(",")
    entries = values.split(",")
    if (
        len(set(keys)) != len(keys)
        or len(entries) != len(keys)
        or not all(re.fullmatch("-?[0-9]{1,5}", number) for number in entries)
    ):
        raise ValueError("Give one decimal integer per setting, in order.")
    return dict(zip(keys, map(int, entries), strict=True))


def adjust(data: bytes, values: dict[str, int]) -> bytes:
    if not isinstance(values, dict) or not 1 <= len(values) <= 6:
        raise ValueError("Vary one to six integer settings together.")
    for key, number in values.items():
        if not isinstance(key, str) or not re.fullmatch("[A-Za-z_][A-Za-z0-9_]{0,63}", key):
            raise ValueError("Name a #define in the game's source.")
        if type(number) is not int or not -32768 <= number <= 65535:
            raise ValueError("Use integer settings between -32768 and 65535.")
        start = rb"(?m)^[ \t]*#[ \t]*define[ \t]+" + key.encode() + rb"\b"
        if len(re.findall(start, data)) != 1:
            raise ValueError(f"Expected one #define for {key}.")
        pattern = start + rb"[ \t]+(?P<value>-?(?:0|[1-9][0-9]{0,4}))[uUlL]{0,2}[ \t]*(?://[^\r\n]*)?\r?$"
        match = re.search(pattern, data)
        if not match:
            raise ValueError(f"Use a single decimal literal in #define {key}.")
        left, right = match.span("value")
        data = data[:left] + str(number).encode() + data[right:]
    return data
