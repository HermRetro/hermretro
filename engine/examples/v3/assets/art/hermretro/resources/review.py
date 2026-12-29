"""On-demand resource queries and tile-based reachability on the current recipe."""

from ..compiler.compose import prepare
from ..compiler.contract import number
from ..world.paths import flood, touches
from ..world.terrain import PROPERTIES
from .catalog import catalog
from .regions import overlaps


def consumers(items, key):
    result = {}
    for field, name in (("uses", "usedBy"), ("mentions", "mentionedBy")):
        rows = sorted(owner for owner, row in items.items() if key in row.get(field, ()))
        if rows:
            result[name] = rows
    return result


def area(cells, records, region, scenery=None):
    if not isinstance(region, (tuple, list)) or len(region) != 4:
        raise ValueError("Give region=(left,top,width,height) in tiles")
    x, y, w, h = region
    number(x, 0, len(cells[0]) - 1, "left column")
    number(y, 0, len(cells) - 1, "top row")
    number(w, 1, min(32, len(cells[0]) - x), "region width")
    number(h, 1, min(32, len(cells) - y), "region height")
    rows = [list(line[x : x + w]) for line in cells[y : y + h]]
    if scenery:
        ids = {}
        for dy, row in enumerate(rows):
            for dx, index in enumerate(row):
                record = scenery.resolve(x + dx, y + dy, records[index])
                row[dx] = ids.setdefault(record, len(ids))
        records = list(ids)
    legend = {}
    for index in sorted({n for row in rows for n in row}):
        tile, attributes, flags = records[index]
        material = [name for bit, name in enumerate(PROPERTIES) if flags & (1 << bit)]
        legend[index] = dict(
            tile=tile,
            palette=attributes & 7,
            priority=bool(attributes & 128),
            flip=(attributes >> 5) & 3,
            material=material,
        )
        if scenery:
            legend[index]["bank"] = (attributes >> 3) & 1
    return dict(at=[x, y], rows=rows, legend=legend)


def route_info(g, room, cells, start):
    spawns = g.actors.records[g.world.rooms.index(room)]
    player = next((entry for entry in spawns if entry.player), None)
    body = (player.width, player.height) if player else (8, 8)
    if start is None:
        if not player:
            return None
        start = (player.x // 8, player.y // 8)
    elif isinstance(start, str):
        start = room.point(start)
    if not isinstance(start, (tuple, list)) or len(start) != 2:
        raise ValueError("Give a start marker or a pair of tile coordinates")
    x, y = start
    number(x, 0, len(cells[0]) - 1, "start tile x")
    number(y, 0, len(cells) - 1, "start tile y")
    blocked = {i for i, (_, _, flags) in enumerate(g.world.records) if flags & 1}
    seen, complete = flood(cells, (x, y), blocked, body=body)
    names = list(g.actors.types)
    targets = [
        [names[s.kind], s.x, s.y, True if touches(seen, s, *body) else (False if complete else None)]
        for s in spawns
        if not s.player and not s.wave
    ]
    return dict(start=[x, y], body=list(body), reachable=len(seen), complete=complete, targets=targets)


def review(recipe, key, *, start, region):
    if not isinstance(key, str) or len(key) > 128:
        raise ValueError("Use a short resource id like room:yard")
    if (region is not None or start is not None) and not key.startswith("room:"):
        raise ValueError("Choose room:name for start or region")
    build = prepare(recipe, capture=key.startswith("room:"))
    index = catalog(build)
    items = index["items"]
    result = {"revision": index["revision"]}
    if not key or key.endswith(":"):
        if start is not None or region is not None:
            raise ValueError("Choose a specific room")
        return dict(result, resources=sorted(name for name in items if name.startswith(key)))
    if key not in items:
        raise ValueError(f"Unknown resource {key}. Call g.review() to list names.")
    result.update(id=key, **items[key], **consumers(items, key))
    if key.startswith(("zone:", "hotspot:")):
        result["overlaps"] = overlaps(items, key, result["usedBy"])
    if key.startswith("room:"):
        g = build.game
        room = g.world.resolve(key[5:])
        cells = g.world.snapshot[room.name]
        if routes := route_info(g, room, cells, start):
            result["static"] = routes
        if region is not None:
            result["region"] = area(cells, g.world.records, region, g.world.scenery.get(room.name))
        result["issues"] = [row for row in build.profile["levels"] if row["room"] == room.name]
    return result
