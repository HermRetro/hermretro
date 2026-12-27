"""Convert an external map layer to terrain symbols."""

import csv
import json
from pathlib import Path

from PIL import Image


def layer(path, legend, layer_name=None):
    """Read finite orthogonal tile, integer grid, CSV or exact RGB marker layers."""
    path = Path(path)
    if path.suffix.lower() == ".png":
        with Image.open(path) as im:
            im = im.convert("RGB")
            rows = [[im.getpixel((x, y)) for x in range(im.width)] for y in range(im.height)]
    elif path.suffix.lower() == ".csv":
        rows = [[int(cell) for cell in row] for row in csv.reader(path.read_text().splitlines())]
    else:
        data = json.loads(path.read_text())
        if "levels" in data:
            layers = data["levels"][0]["layerInstances"]
            item = next(
                (
                    v
                    for v in layers
                    if v.get("intGridCsv") and (not layer_name or v["__identifier"] == layer_name)
                ),
                None,
            )
            if not item:
                raise ValueError("Select an embedded LDtk IntGrid layer in the first level.")
            width, values = item["__cWid"], item["intGridCsv"]
        else:
            item = next(
                (
                    v
                    for v in data["layers"]
                    if v.get("type") == "tilelayer" and (not layer_name or v["name"] == layer_name)
                ),
                None,
            )
            if not item or not isinstance(item.get("data"), list):
                raise ValueError("Select a finite unencoded Tiled JSON tile layer.")
            width, values = item["width"], [v & 0x0FFFFFFF for v in item["data"]]
        rows = [values[i : i + width] for i in range(0, len(values), width)]
    try:
        return ["".join(legend[v] for v in row) for row in rows]
    except KeyError as exc:
        raise ValueError(f"{path}: add a legend entry for {exc.args[0]}") from None
