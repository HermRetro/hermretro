"""Resolve explicit Studio titles to IDs without adding support to a game's own index."""

import json
import re
from functools import cache

from ...system import paths
from .. import source_files

COMMAND = re.compile(r"EVENT_[A-Z0-9_]{1,96}", re.ASCII)


def title(value):
    return " ".join(value.casefold().split()).replace("’", "'")


@cache
def titles():
    # Only the packaged dictionary is shared. Capability and verification
    # information must still come from the selected conversion.
    path = paths.PLUGIN_ROOT / "engine/src/events/gb-studio-events.json"
    try:
        data = json.loads(source_files.read(path, 1 << 20))
    except (OSError, ValueError, RecursionError):
        return {}
    result = {}
    events = data.get("events") if isinstance(data, dict) else None
    if isinstance(events, dict):
        for key, row in events.items():
            if COMMAND.fullmatch(key) and isinstance(row, dict) and isinstance(row.get("name"), str):
                label = title(row["name"])
                # Ambiguous titles require an explicit ID.
                result[label] = None if label in result else key
    return result


def command(query):
    name = query.casefold()
    for prefix in ("studio:", "gb studio:", "gb studio "):
        if name.startswith(prefix):
            name = name[len(prefix) :].strip()
            if name and not name.startswith("event_"):
                return titles().get(title(name))
            break
    candidate = name.upper()
    return candidate if COMMAND.fullmatch(candidate) else None
