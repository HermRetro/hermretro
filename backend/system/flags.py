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


def _saved(source) -> dict:
    if not source.is_file() or source.is_symlink():
        return {}
    try:
        saved = json.loads(source.read_text(encoding="utf-8"))
    except ValueError:
        return {}
    if not isinstance(saved, dict):
        return {}
    # Existing workspaces keep their original file until the next save.
    if "flags" not in saved:
        return saved
    names, engine = saved["flags"], saved.get("engine")
    if not isinstance(names, list) or not all(isinstance(name, str) for name in names):
        return {}
    if not isinstance(engine, str) or engine not in engines.FORMATS:
        return {}
    return {**dict.fromkeys(names, True), "engine": engine}


def _setting(field: dict, value) -> bool | str:
    default = field["default"]
    if field["type"] == "toggle" and isinstance(default, bool):
        return value if isinstance(value, bool) else default
    if field["type"] == "choice" and isinstance(default, str):
        options = field["options"]
        if isinstance(options, dict) and default in options:
            return value if isinstance(value, str) and value in options else default
    raise ValueError("Invalid experiment definition")


def values() -> dict[str, bool | str]:
    """Read the active build's settings. Only the linked development workspace can override defaults."""
    defaults = {"engine": engines.MODRETRO}
    try:
        source = paths.development_selection()
        if source is None:
            return defaults
        catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
        if not isinstance(catalog, dict):
            return defaults
        saved = _saved(source)
        # A retained gateway can see a previous build's label-only catalog.
        if all(isinstance(label, str) for label in catalog.values()):
            result = {key: saved.get(key) is True for key in catalog}
            result["engine"] = saved.get("engine")
        else:
            result = {key: _setting(field, saved.get(key)) for key, field in catalog.items()}
        engine = result.get("engine")
        if not isinstance(engine, str) or engine not in engines.FORMATS:
            result["engine"] = engines.MODRETRO
        return result
    except (OSError, ValueError, TypeError, KeyError, RuntimeError):
        return defaults


def read() -> Selection:
    """Keep page visibility, backend guards and engine selection on the same validated snapshot."""
    settings = values()
    enabled = tuple(sorted(key for key, value in settings.items() if value is True))
    return Selection(enabled, settings["engine"])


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
