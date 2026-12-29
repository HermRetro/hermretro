"""Compare initial maps and sprites in cartridge colors before publishing an edit."""

from collections import deque
from dataclasses import dataclass

from ..graphics.codec import decode_tiles
from ..graphics.pixels import word
from ..graphics.scenery import LOCAL
from . import regions
from .catalog import catalog


@dataclass
class Bounds:
    count: int = 0
    left: int = 32768
    top: int = 32768
    right: int = 0
    bottom: int = 0

    def add(self, x, y, w=1, h=1, count=1):
        self.count += count
        self.left = min(x, self.left)
        self.top = min(y, self.top)
        self.right = max(x + w, self.right)
        self.bottom = max(y + h, self.bottom)

    def report(self):
        return dict(count=self.count, bounds=[self.left, self.top, self.right - self.left, self.bottom - self.top])


def pixels(left, right):
    changed = Bounds()
    for y in range(max(len(left), len(right))):
        a = left[y] if y < len(left) else ()
        b = right[y] if y < len(right) else ()
        for x in range(max(len(a), len(b))):
            if (a[x] if x < len(a) else None) != (b[x] if x < len(b) else None):
                changed.add(x, y)
    return changed


def tile_images(g):
    images = []
    for tile, attributes, _ in g.world.records:
        palette = [word(c) for c in g.art.bg[attributes & 7]]
        rows = decode_tiles(g.art.tiles[tile])
        if attributes & 64:
            rows.reverse()
        if attributes & 32:
            rows = [line[::-1] for line in rows]
        images.append([[palette[int(c)] for c in line] for line in rows])
    return images


def sprite(art, name):
    if name not in art.pose_info:
        return []
    return [[word(c) if c is not None else None for c in row] for row in art.picture(name)]


def sprites(a, b):
    result = {}
    for name in sorted(a.poses.keys() | b.poses.keys()):
        delta = pixels(sprite(a, name), sprite(b, name))
        if delta.count:
            result[name] = delta.report()
    return result


def displayed(world, name, x, y, index):
    if world.records[index][1] & LOCAL:
        return world.scenery[name].at(x, y)
    return index


def image(key, shared):
    if isinstance(key, int):
        return shared[key]
    colors = [word(c) for c in key.colors]
    return [[colors[c] for c in line] for line in key.rows()]


def room_delta(before, after, name, old, new, cache):
    a, b = before.game.world, after.game.world
    visual, material, priority = Bounds(), Bounds(), Bounds()
    for y, (row, revised) in enumerate(zip(a.snapshot[name], b.snapshot[name], strict=True)):
        for x, pair in enumerate(zip(row, revised, strict=True)):
            i, j = pair
            pair = displayed(a, name, x, y, i), displayed(b, name, x, y, j)
            if pair not in cache:
                cache[pair] = pixels(image(pair[0], old), image(pair[1], new))
            diff = cache[pair]
            if diff.count:
                visual.add(
                    8 * x + diff.left, 8 * y + diff.top, diff.right - diff.left, diff.bottom - diff.top, diff.count
                )
            if a.records[i][2] != b.records[j][2]:
                material.add(x, y)
            if (a.records[i][1] ^ b.records[j][1]) & 128:
                priority.add(x, y)
    changes = {}
    for key, delta in (("pixels", visual), ("materialCells", material), ("priorityCells", priority)):
        if delta.count:
            changes[key] = delta.report()
    costs = before.profile["rooms"][name], after.profile["rooms"][name]
    for key in ("linePeak", "spritePeak", "mapBytes"):
        if costs[0][key] != costs[1][key]:
            changes[key] = [costs[0][key], costs[1][key]]
    return changes


def rooms(before, after):
    old, new = tile_images(before.game), tile_images(after.game)
    cache, result = {}, {}
    for room, a, b in zip(before.game.world.rooms, before.game.actors.records, after.game.actors.records, strict=True):
        changes = room_delta(before, after, room.name, old, new, cache)
        if a != b:
            changes["placements"] = [len(a), len(b)]
            changes["changedSlots"] = sum(x != y for x, y in zip(a, b, strict=False)) + abs(len(a) - len(b))
        if changes:
            result[room.name] = changes
    return result


def affected(index, changes):
    reverse = {}
    for key, row in index["items"].items():
        for target in row.get("uses", ()):
            reverse.setdefault(target, []).append(key)
    seen = set(changes)
    queue = deque(changes)
    while queue:
        for key in reverse.get(queue.popleft(), ()):
            if key not in seen:
                seen.add(key)
                queue.append(key)
    return seen


def compare(before, after, index, changes):
    updated = catalog(after)
    # A room edit can also move a region anchored to one of its markers.
    moved = regions.changes(index, updated)
    touched = changes.keys() | moved.keys()
    targets = affected(index, touched) | affected(updated, touched)
    a, b = before.profile, after.profile
    costs = {
        k: [a["estimates"].get(k, 0), b["estimates"].get(k, 0)] for k in a["estimates"].keys() | b["estimates"].keys()
    }
    return dict(
        revision=index["revision"],
        result=updated["revision"],
        affected=sorted(targets),
        rooms=rooms(before, after),
        regions=moved,
        sprites=sprites(before.game.art, after.game.art),
        budgets={k: costs[k] for k in sorted(costs) if costs[k][0] != costs[k][1]},
        addedWarnings=[item for item in b["warnings"] if item not in a["warnings"]],
        resolvedWarnings=[item for item in a["warnings"] if item not in b["warnings"]],
    )
