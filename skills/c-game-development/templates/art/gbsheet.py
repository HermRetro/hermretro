"""Pack custom poses once. Timing and animation control stay in game code."""

from .gbtiles import tiles


def animation(poses, *, tall=False, first=0):
    """Return tile bytes and per-pose (x, y, tile ID) lists, skipping transparent objects."""
    height = 16 if tall else 8
    stride = height // 8
    if not 0 <= first <= 255 or first % stride:
        raise ValueError("Use tile IDs 0–255, even for 8×16.")
    ids = {}
    frames = []
    size = stride * 16
    for pixels in poses:
        data = tiles(pixels, tall=tall)
        columns = len(pixels[0]) // 8
        parts = []
        for offset in range(0, len(data), size):
            block = data[offset:offset + size]
            if not any(block):
                continue
            tile = ids.setdefault(block, first + stride * len(ids))
            if tile + stride > 256:
                raise ValueError("Split poses across banks or load in batches.")
            y, x = divmod(offset // size, columns)
            parts.append((x * 8, y * height, tile))
        frames.append(parts)
    return b"".join(ids), frames
