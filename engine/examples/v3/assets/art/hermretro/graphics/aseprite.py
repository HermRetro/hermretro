"""Turn Aseprite's packed JSON and PNG into ordinary V3 poses and timed clips."""

import json
from dataclasses import dataclass
from pathlib import Path

from ..compiler.contract import ident, number
from .metasprites import MAX_HEIGHT, MAX_WIDTH
from .sheets import SpriteFrames


def unique_fields(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"duplicate JSON key {key!r}. Export a JSON array or use distinct frame names")
        result[key] = value
    return result


def read(source, image):
    path = None
    if isinstance(source, dict):
        document = source
    else:
        if not isinstance(source, (str, Path)):
            raise ValueError("give an Aseprite JSON file or a dictionary with image=")
        path = Path(source)
        if not path.is_file() or path.stat().st_size > 4 * 1024 * 1024:
            raise ValueError(f"use an Aseprite JSON file up to 4 MiB at {path}")
        document = json.loads(path.read_text(encoding="utf-8-sig"), object_pairs_hook=unique_fields)
    if not isinstance(document, dict) or not isinstance(document.get("meta", {}), dict):
        raise ValueError("expected an Aseprite JSON object with frames and optional meta")
    meta = document.get("meta", {})
    frames = document.get("frames")
    if not isinstance(frames, (list, dict)) or not frames:
        raise ValueError("export frames as a nonempty JSON array or hash")
    if image is None:
        if path is None:
            raise ValueError("pass image= with an in-memory Aseprite export")
        # An external export may name a sibling PNG, never an arbitrary path.
        filename = meta.get("image", path.with_suffix(".png").name)
        if (
            not isinstance(filename, str)
            or not filename.lower().endswith(".png")
            or Path(filename).name != filename
            or "\\" in filename
            or "\x00" in filename
        ):
            raise ValueError("place the PNG beside the JSON or pass its path as image=")
        image = path.parent / filename
        if image.is_symlink() or not image.is_file():
            raise ValueError(f"place a regular PNG at {image} or pass image=")
    return frames.values() if isinstance(frames, dict) else frames, meta, image


def dimensions(data, label, limits=(MAX_WIDTH, MAX_HEIGHT)):
    if not isinstance(data, dict):
        raise ValueError(f"{label} needs w and h")
    return number(data.get("w"), 1, limits[0], f"{label}.w"), number(data.get("h"), 1, limits[1], f"{label}.h")


def offset(data, label, bounds, size):
    if any(n > bound for n, bound in zip(size, bounds, strict=True)):
        raise ValueError(f"{label} exceeds the {bounds[0]}x{bounds[1]} canvas")
    x = number(data.get("x"), 0, bounds[0] - size[0], f"{label}.x")
    y = number(data.get("y"), 0, bounds[1] - size[1], f"{label}.y")
    return x, y


@dataclass(frozen=True)
class Frame:
    rect: tuple
    canvas: tuple
    origin: tuple
    duration: int


def frame(item, index, bounds):
    label = f"frame {index}"
    if not isinstance(item, dict):
        raise ValueError(f"{label}: expected an object with frame and duration")
    if item.get("rotated", False) is not False:
        raise ValueError(f"{label}: export without rotation")
    packed = item.get("frame")
    size = dimensions(packed, label)
    x, y = offset(packed, label, bounds, size)
    canvas, origin = size, (0, 0)
    if item.get("trimmed") or "sourceSize" in item or "spriteSourceSize" in item:
        canvas = dimensions(item.get("sourceSize"), f"{label} sourceSize")
        source = item.get("spriteSourceSize")
        if dimensions(source, f"{label} spriteSourceSize") != size:
            raise ValueError(f"{label}: spriteSourceSize must match the packed frame dimensions")
        origin = offset(source, f"{label} spriteSourceSize", canvas, size)
    duration = number(item.get("duration"), 1, 65535, f"{label} duration in ms")
    return Frame((x, y, x + size[0], y + size[1]), canvas, origin, duration)


def tags(items, count):
    if not isinstance(items, list):
        raise ValueError("meta.frameTags needs a list of named frame ranges")
    result = {}
    for i, item in enumerate(items):
        name = item.get("name") if isinstance(item, dict) else None
        if not isinstance(name, str) or not name.strip() or name in result:
            raise ValueError(f"frameTags[{i}]: use a distinct nonempty tag name, got {name!r}")
        first = number(item.get("from"), 0, count - 1, f"tag {name!r} from")
        last = number(item.get("to"), first, count - 1, f"tag {name!r} to")
        direction = item.get("direction", "forward")
        if direction not in ("forward", "reverse", "pingpong", "pingpong_reverse"):
            raise ValueError(f"tag {name!r}: choose forward, reverse, pingpong or pingpong_reverse")
        result[name] = range(first, last + 1), direction
    return result


class Aseprite(SpriteFrames):
    def __init__(self, art, name, source, image, colors):
        try:
            entries, meta, image = read(source, image)
            super().__init__(art, ident(name), image, colors)
            if "size" in meta and dimensions(meta["size"], "meta.size", (4096, 4096)) != self.image.size:
                raise ValueError(f"meta.size does not match the {self.image.width}x{self.image.height} PNG")
            self.frames = [frame(entry, i, self.image.size) for i, entry in enumerate(entries)]
            self.total = len(self.frames)
            self._tags = tags(meta.get("frameTags", []), self.total)
            self.tags = tuple(self._tags)
        except (ValueError, OSError) as exc:
            raise ValueError(f"{name} Aseprite export: {exc}") from None

    def _pose(self, index, name):
        item = self.frames[index]
        x, y = item.origin
        piece = dict(pixels=self.image.crop(item.rect), x=x, y=y, colors=self.colors)
        return self.art.metasprite(name, item.canvas, [piece])

    def clip(self, tag=None):
        """Return frames and tick delays for one tag, or the whole timeline in export order."""
        if tag is None:
            indices, direction = range(self.total), "forward"
        elif isinstance(tag, str) and tag in self._tags:
            indices, direction = self._tags[tag]
        else:
            raise ValueError(f"{self.name}: unknown tag {tag!r}. Available: {self.tags[:12]}. Use clip() for all")
        if direction.endswith("reverse"):
            indices = indices[::-1]
        order = list(indices)
        if direction.startswith("pingpong"):
            order.extend(indices[-2:0:-1])
        if len(order) > 64:
            raise ValueError(f"{self.name}: {len(order)} frames after playback direction. Split into tags of at most 64")
        # Round the timeline at 60 ticks/s, carrying fractional ticks across frames.
        remainder = 500
        delays = []
        for index in order:
            duration = self.frames[index].duration
            if duration > 4250:
                raise ValueError(f"{self.name} frame {index}: split {duration} ms into holds of at most 4250 ms")
            ticks, remainder = divmod(duration * 60 + remainder, 1000)
            delays.append(max(1, ticks))
        return dict(frames=[self[i] for i in order], speed=delays)
