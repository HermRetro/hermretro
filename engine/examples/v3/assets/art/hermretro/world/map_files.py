"""Parse finite layers from Tiled and embedded LDtk levels without running project code."""

import csv
import json
from pathlib import Path

from PIL import Image

from ..compiler.contract import number
from ..graphics.composite import DIAGONAL, HORIZONTAL, VERTICAL
from .layers import Grid
from .layout import symbol


def choose(entries, name, key, label):
    if not isinstance(entries, list) or any(not isinstance(item, dict) for item in entries):
        raise ValueError(f"expected a list of {label}s")
    if name is None and entries:
        return entries[0]
    matches = [entry for entry in entries if entry.get(key) == name]
    if len(matches) != 1:
        names = [item.get(key) for item in entries[:12]]
        raise ValueError(f"select one {label} by name, got {name!r}. Available: {names}")
    return matches[0]


def grid(width, height, data):
    number(width, 1, 4095, "layer width")
    if not isinstance(data, list) or not data or len(data) % width:
        raise ValueError("give complete rows of unencoded integer cells")
    count = len(data) // width
    number(count, 1, 4095, "layer height")
    if height is not None and height != count:
        raise ValueError(f"expected {height} rows, found {count}")
    if any(type(value) is not int or not 0 <= value <= 0xFFFFFFFF for value in data):
        raise ValueError("expected unsigned 32-bit integer cells")
    return [data[i : i + width] for i in range(0, len(data), width)]


def tiled(document, name):
    if document.get("orientation", "orthogonal") != "orthogonal" or document.get("infinite"):
        raise ValueError("select a finite orthogonal Tiled map")
    layers = [v for v in document.get("layers", []) if isinstance(v, dict) and v.get("type") == "tilelayer"]
    item = choose(layers, name, "name", "Tiled tile layer")
    if any(item.get(k) for k in ("x", "y", "offsetx", "offsety", "startx", "starty", "chunks")):
        raise ValueError("flatten Tiled layer offsets or chunks first")
    if (
        item.get("opacity", 1) != 1
        or item.get("tintcolor")
        or any(item.get(k, 1) != 1 for k in ("parallaxx", "parallaxy"))
    ):
        raise ValueError("bake Tiled opacity, tint and parallax before importing")
    rows = grid(item.get("width"), item.get("height"), item.get("data"))
    transforms = {}
    for y, row in enumerate(rows):
        for x, value in enumerate(row):
            # The fourth flag is reserved for hexagonal maps. Tiled may
            # retain it even on orthogonal layers. Never include it in the ID.
            row[x] = value & 0x0FFFFFFF
            flip = (HORIZONTAL if value & 0x80000000 else 0) | (VERTICAL if value & 0x40000000 else 0)
            if value & 0x20000000:
                flip |= DIAGONAL
            if flip and row[x]:
                transforms[x, y] = flip
    return rows, transforms


def ldtk(document, name, level):
    levels = document["levels"]
    if type(level) is int and isinstance(levels, list):
        chosen = levels[number(level, 0, len(levels) - 1, "level number")]
    else:
        chosen = choose(levels, level, "identifier", "LDtk level")
    if not isinstance(chosen, dict) or not isinstance(chosen.get("layerInstances"), list):
        raise ValueError("select an embedded LDtk level with IntGrid data")
    layers = [v for v in chosen["layerInstances"] if isinstance(v, dict) and v.get("intGridCsv")]
    item = choose(layers, name, "__identifier", "LDtk IntGrid layer")
    if any(item.get(k) for k in ("__pxTotalOffsetX", "__pxTotalOffsetY", "pxOffsetX", "pxOffsetY")):
        raise ValueError("flatten LDtk layer offsets first")
    return grid(item.get("__cWid"), item.get("__cHei"), item.get("intGridCsv")), {}


def reader(path, level):
    path = Path(path)
    kind = path.suffix.lower()
    if kind in (".png", ".csv"):
        if level is not None:
            raise ValueError("level selects an embedded LDtk level")
        if kind == ".csv":
            rows = [[int(cell) for cell in row] for row in csv.reader(path.read_text(encoding="utf-8").splitlines())]
        else:
            with Image.open(path) as image:
                im = image.convert("RGB")
                rows = [[im.getpixel((x, y)) for x in range(im.width)] for y in range(im.height)]

        def single(name):
            if name is not None:
                raise ValueError("CSV and PNG maps have a single unnamed layer")
            return rows, {}

        return single
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError("expected a Tiled or LDtk JSON object")
    if "levels" in data:
        return lambda name: ldtk(data, name, level)
    if level is not None:
        raise ValueError("level selects an embedded LDtk level")
    return lambda name: tiled(data, name)


def decode(read, name, legend):
    if not isinstance(legend, dict):
        raise ValueError("give a legend mapping IDs to single symbols")
    rows, transforms = read(name)
    markers = {key: symbol(value) for key, value in legend.items()}
    result = []
    for y, row in enumerate(rows):
        try:
            result.append("".join(markers[value] for value in row))
        except KeyError as exc:
            value = exc.args[0]
            raise ValueError(f"layer {name!r} at ({row.index(value)},{y}): add a legend entry for {value}") from None
    return Grid(result, transforms)


def load_layers(path, legend, layer_name, level, layers):
    if layers is None:
        layers = {}
    if not isinstance(layers, dict) or len(layers) > 16:
        raise ValueError("give up to 16 extra layer names with a legend and layer options")
    try:
        read = reader(path, level)
        base = decode(read, layer_name, legend)
        result = []
        for name, options in layers.items():
            if not isinstance(options, dict) or "legend" not in options:
                raise ValueError(f"layer {name!r}: give a legend and optional role")
            if unknown := options.keys() - {"legend", "role", "empty", "ink", "priority", "materials"}:
                raise ValueError(f"layer {name!r}: unknown options {sorted(unknown)}")
            result.append(
                (name, decode(read, name, options["legend"]), {k: v for k, v in options.items() if k != "legend"})
            )
        return base, result
    except ValueError as exc:
        raise ValueError(f"{path}: {exc}") from None
