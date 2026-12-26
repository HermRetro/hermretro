"""Prepare animation frames with one colour mapping for the whole character."""

import itertools
from collections import Counter

from PIL import Image

from draw import pixels
from palette import nearest, reduce_colors, rgb


def pieces(image, layers):
    """Each hardware object covers 8×16 pixels. Empty pieces consume no slots."""
    for y in range(0, image.height, 16):
        for x in range(0, image.width, 8):
            data = pixels(image.crop((x, y, x + 8, y + 16)))
            for (palette, inks), colors in layers:
                index = {color: inks.index(color) + 1 for color in colors}
                tile = tuple(index.get(c[:3], 0) if c[3] else 0 for c in data)
                if any(tile):
                    yield y, x, palette, tile


def _layers(colors, poses):
    if len(colors) <= 3:
        return [colors]
    pieces = []
    for frames in poses.values():
        for image in frames:
            for y in range(0, image.height, 16):
                for x in range(0, image.width, 8):
                    data = pixels(image.crop((x, y, x + 8, y + 16)))
                    pieces.append({c[:3] for c in data if c[3]})

    def cost(pair):
        return sum(bool(part.intersection(layer)) for part in pieces for layer in pair)

    # Six colours fit two objects. Keep colours used together in the same
    # layer to minimize total and per-scanline pressure.
    choices = ([list(a), [c for c in colors if c not in a]] for a in itertools.combinations(colors, 3))
    return min(choices, key=cost)


def prepare(name, poses, limit):
    if not poses:
        raise ValueError(f"Give {name} at least one pose")
    frames = {}
    histogram = Counter()
    for pose, drawings in poses.items():
        drawings = drawings if isinstance(drawings, (list, tuple)) else [drawings]
        if not 1 <= len(drawings) <= 255:
            raise ValueError(f"{name}_{pose} needs 1 to 255 frames")
        for drawing in drawings:
            if not (0 < drawing.width <= 40 and 0 < drawing.height <= 40):
                raise ValueError(f"{name}_{pose} should fit within 40 x 40 pixels")
            image = drawing.convert("RGBA")
            histogram.update(rgb(c) for c in pixels(image) if c[3] > 127)
            frames.setdefault(pose, []).append(image)

    colors = reduce_colors(histogram, limit)
    if len(histogram) > len(colors):
        print(f"{name} reduced from {len(histogram)} to {len(colors)} colours across all poses")
    lookup = {c: (*colors[nearest(c, colors)], 255) for c in histogram}
    for images in frames.values():
        for image in images:
            image.putdata([lookup[rgb(c)] if c[3] > 127 else (0, 0, 0, 0) for c in pixels(image)])
    return frames, _layers(colors, frames)


def sheet(scenes, sprites):
    """Preview the fitted pixels, wrapping large animation strips within the sheet."""
    width = max([160, *(p.width for p in scenes)])
    poses = [im for _, frames, _ in sprites for p in frames.values() for im in p]
    width = max(width, min(640, 3 * sum(im.width + 4 for im in poses)))
    x, y, high = 0, sum(p.height + 4 for p in scenes), 0
    layout = []
    for image in poses:
        if x and x + image.width * 3 > width:
            x, y, high = 0, y + high + 4, 0
        layout.append((image, (x, y)))
        high = max(high, image.height * 3)
        x += image.width * 3 + 12
    height = max(1, y + high)
    if width * height > 16 * 1024 * 1024:
        raise ValueError("Preview too large. Split the drawings into smaller groups.")
    result = Image.new("RGB", (width, height), (64, 65, 82))
    top = 0
    for scene in scenes:
        result.paste(scene, (0, top))
        top += scene.height + 4
    for image, xy in layout:
        enlarged = image.resize((image.width * 3, image.height * 3), Image.Resampling.NEAREST)
        result.paste(enlarged, xy, enlarged)
    return result
