"""Read the active linked studio's private development choices. Installed releases use the defaults."""

import json
import re
from dataclasses import dataclass

from . import engines, paths

CATALOG = paths.BACKEND_ROOT / "system/experiments.json"


@dataclass(frozen=True)
class Selection:
    enabled: tuple[str, ...] = ()
    engine: str = engines.MODRETRO


def read() -> Selection:
    try:
        source = paths.development_selection()
        if source is None or not source.is_file() or source.is_symlink():
            return Selection()
        value = json.loads(source.read_text(encoding="utf-8"))
        names, engine = value["flags"], value["engine"]
        if not isinstance(names, list) or not all(isinstance(name, str) for name in names):
            return Selection()
        if isinstance(engine, str) and engine in engines.FORMATS:
            catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
            if isinstance(catalog, dict):
                return Selection(tuple(sorted(catalog.keys() & names)), engine)
    except (OSError, ValueError, TypeError, KeyError, RuntimeError):
        pass
    return Selection()


def config_schema(manifest: str) -> dict[str, dict[str, str]]:
    """Read line by line, not with a YAML library (the broker runs on the standard library alone), so it must be a
    block of ``  name:`` keys, each with ``    property: value`` lines: any other form raises instead of being misread."""
    found = re.search(r"^config_schema:(.*)$", manifest, re.MULTILINE)
    if not found:
        return {}
    if re.sub(r"#.*", "", found[1]).strip():
        raise ValueError("plugin.yaml config_schema must be a block of `  name:` keys, not written on one line")
    entries: dict[str, dict[str, str]] = {}
    entry = None
    for line in manifest[found.end() :].splitlines()[1:]:
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if not line[0].isspace():
            break
        if re.match(r"  \S", line):
            key = re.fullmatch(r"  (\w+):(?:[ \t]+#.*|[ \t]*)", line)
            if not key:
                raise ValueError(f"plugin.yaml config_schema: {line.strip()!r} is not a plain `  name:` key")
            entry = entries.setdefault(key[1], {})
        elif entry is None:
            raise ValueError(f"plugin.yaml config_schema: {line.strip()!r} is not under a `  name:` key")
        # A comment starts after a space, as in YAML: `bool#x` is one value, not `bool`.
        elif prop := re.fullmatch(r"    (\w+):[ \t]*(.*?)(?:[ \t]+#.*|[ \t]*)", line):
            entry[prop[1]] = prop[2]
        # anything else is the continuation of a value (a folded description)
    return entries
