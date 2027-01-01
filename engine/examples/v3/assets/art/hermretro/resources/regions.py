"""Edit, compare and explain the fixed footprints used by zones and pointer targets."""

from dataclasses import replace

from ..actors.rectangles import register
from ..compiler.contract import number


def edit(game, kind, name, changes):
    targets = game.zones if kind == "zone" else game.hotspots
    target = targets.items[name]
    if "priority" in changes:
        number(changes["priority"], 0, 255, f"{name} priority")
    if "at" in changes or "size" in changes:
        if target.at is None:
            raise ValueError(f"bounds follow actor:{target.actor}. Edit its placement instead")
        register(game, name, changes.get("at", target.at), changes.get("size", target.size), kind)
    # Replacing in place preserves declaration order, including ties in priority.
    targets.items[name] = replace(target, **changes)


def layout(entry):
    return {k: entry[k] for k in ("at", "size", "priority") if k in entry}


def changes(before, after):
    result = {}
    for key, row in before["items"].items():
        if key.startswith(("zone:", "hotspot:")):
            old = layout(row)
            new = layout(after["items"][key])
            if old != new:
                result[key] = [old, new]
    return result


def intersection(left, right):
    x, y = left["at"]
    w, h = left["size"]
    u, v = right["at"]
    a, b = right["size"]
    start, top = max(x, u), max(y, v)
    width = min(x + w, u + a) - start
    height = min(y + h, v + b) - top
    if width > 0 and height > 0:
        return [start, top, width, height]
    return None


def overlaps(items, key, owners):
    """In the live catalog, ties follow declaration order. Ignore moving actor targets."""
    if "at" not in items[key]:
        return []
    room = next(owner for owner in owners if owner.startswith("room:"))
    members = set(items[room]["uses"])
    prefix = key.partition(":")[0] + ":"
    candidates = [k for k in items if k in members and k.startswith(prefix) and "at" in items[k]]
    candidates.sort(key=lambda k: -items[k].get("priority", 0))
    result = []
    earlier = True
    for other in candidates:
        if other == key:
            earlier = False
        elif bounds := intersection(items[key], items[other]):
            result.append(dict(id=other, first=other if earlier else key, bounds=bounds))
    return result
