"""Read the selected HermRetro Engine conversion's typed resource graph. Never load its authoring code."""

import hashlib
import json
import re

from .. import source_files
from .guidance import INDEX

PAGE = 12
NAME = re.compile(
    r"(?:room|actor|zone|hotspot|terrain|sprite|palette|tile|field|dialogue|frame|locale|task|sequence|phase|data|check|event):[A-Za-z][A-Za-z0-9_-]{0,63}|plugin:[a-z][a-z0-9_.]{0,39}|layer:[A-Za-z]\w{0,38}/[^\x00-\x1f\x7f]{1,64}",
    re.ASCII,
)
LABEL = re.compile(r"[A-Za-z][A-Za-z0-9_]{0,38}")
VALUE = re.compile(r"[A-Za-z0-9_.-]{1,40}")
STUDIO = re.compile(r"(?:scene|actor|trigger|variable):[A-Za-z0-9_.-]{1,64}")
RECIPE = "assets/art/make.py"
FIELDS = (
    "material",
    "linePeak",
    "spritePeak",
    "mapBytes",
    "steps",
    "choices",
    "pieces",
    "priority",
    "initial",
    "bytes",
)


def _load(root):
    try:
        data = json.loads(source_files.read(root / INDEX, 2 << 20))
    except (OSError, RecursionError, ValueError):
        data = None
    if not isinstance(data, dict) or data.get("version") != 3 or not isinstance(data.get("resources"), dict):
        raise ValueError(
            "This game has no HermRetro Engine resource index. Use a current runtime conversion or search files."
        )
    graph = data["resources"]
    if "omitted" in graph:
        raise ValueError("This project exceeds the compact index. Use g.review or search files.")
    items = graph.get("items")
    if (
        not isinstance(items, dict)
        or len(items) > 4096
        or not all(NAME.fullmatch(key) and isinstance(row, dict) for key, row in items.items())
        or not isinstance(graph.get("revision"), str)
        or not re.fullmatch("[a-f0-9]{16}", graph["revision"])
    ):
        raise ValueError("Invalid HermRetro Engine resource index. Convert the selected recipe again.")
    return data, items, graph["revision"]


def _labels(values, pattern):
    if not isinstance(values, list):
        return []
    return [v for v in values if isinstance(v, str) and pattern.fullmatch(v)]


def _numbers(values, count):
    return (
        isinstance(values, list)
        and len(values) == count
        and all(type(n) is int and -32768 <= n <= 32767 for n in values)
    )


def _studio_id(row):
    key = row.get("studioId")
    return key if isinstance(key, str) and STUDIO.fullmatch(key) else ""


def _details(row):
    details = {k: row[k] for k in FIELDS if type(row.get(k)) is int and -32768 <= row[k] <= 1 << 24}
    if studio := _studio_id(row):
        details["studioId"] = studio
    for k in ("size", "destination", "at"):
        if _numbers(row.get(k), 2):
            details[k] = row[k]
    for k in ("role", "edge", "button", "to", "version"):
        if isinstance(row.get(k), str) and VALUE.fullmatch(row[k]):
            details[k] = row[k]
    for k in ("start", "loop", "modal"):
        if type(row.get(k)) is bool:
            details[k] = row[k]
    if required := _labels(row.get("requires"), LABEL):
        details["requires"] = required[:12]
    return details


def _placements(row, key):
    values = row.get(key)
    if not isinstance(values, list):
        return []
    result = []
    for point in values[:96]:
        if not isinstance(point, list) or not point or not isinstance(point[0], str) or not LABEL.fullmatch(point[0]):
            continue
        if (
            key == "placements"
            and _numbers(point[1:], 4)
            or (
                key == "exits"
                and len(point) == 4
                and isinstance(point[1], str)
                and LABEL.fullmatch(point[1])
                and _numbers(point[2:], 2)
            )
        ):
            result.append(point)
    return result


def _links(items, key):
    for tag, incoming in (("uses", "usedBy"), ("mentions", "mentionedBy")):
        for name in _labels(items[key].get(tag), NAME):
            if name in items:
                yield tag, name
        for name, other in sorted(items.items()):
            if key in _labels(other.get(tag), NAME):
                yield incoming, name


def _page(rows, offset, result):
    result["total"] = len(rows)
    if offset + PAGE < len(rows):
        result["next"] = offset + PAGE
    return rows[offset : offset + PAGE]


def lookup(root, *, query="", references=False, offset=0, revision=None, folder="game"):
    if folder != "game" or not isinstance(query, str) or len(query) > 128 or type(offset) is not int or offset < 0:
        raise ValueError("Use a short resource name or prefix and a non-negative offset.")
    if type(references) is not bool:
        raise ValueError("Use references:true for consumers and dependencies.")
    data, items, stamp = _load(root)
    if revision is not None and revision != stamp:
        raise ValueError("Resource revision changed. Restart without offset or revision.")
    result = {"source": "conversion", "revision": stamp}
    if data.get("nativeUnits"):
        result["nativeEdits"] = True
    try:
        recipe = hashlib.sha256(source_files.read(root / RECIPE)).hexdigest()
    except (OSError, ValueError):
        recipe = None
    if not recipe or not isinstance(data.get("inputs"), dict) or data["inputs"].get(RECIPE) != recipe:
        result["recipeChanged"] = True
    key = query.strip()
    if key not in items:
        needle = key.casefold()
        found = sorted(
            name for name, row in items.items() if needle in name.casefold() or needle in _studio_id(row).casefold()
        )
        result["resources"] = _page(found, offset, result)
        return result
    row = items[key]
    result.update(id=key, **_details(row))
    if exits := _placements(row, "exits"):
        result["exits"] = exits[:PAGE]
        if len(exits) > PAGE:
            result["extraExits"] = len(exits) - PAGE
    if references:
        for kind, name in _page(list(_links(items, key)), offset, result):
            result.setdefault(kind, []).append(name)
    elif placements := _placements(row, "placements"):
        result["placements"] = _page(placements, offset, result)
    return result
