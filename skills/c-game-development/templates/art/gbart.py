"""Editable indexed pixel grids. Coordinates start at the upper left."""


def blank(width, height, ink=0):
    if width < 1 or height < 1:
        raise ValueError("Choose positive grid dimensions.")
    return [[ink] * width for _ in range(height)]


def grid(rows, key=None, *, pad=None, size=None):
    """Decode ASCII. An explicit size checks one map page. pad=0 extends right and down, never crops."""
    if isinstance(rows, str):
        rows = rows.strip("\r\n").splitlines()
    if pad is not None and (type(pad) is not int or not 0 <= pad <= 31):
        raise ValueError("Use a padding ink from 0 to 31.")
    width = height = None
    if size is not None:
        if not isinstance(size, (tuple, list)) or len(size) != 2 or any(type(n) is not int or n < 1 for n in size):
            raise ValueError("Use size=(width, height) with positive integers.")
        width, height = size
        if width > 256 or height > 256:
            raise ValueError("Split the requested size into pages of at most 256×256 pixels.")
    if key is None:
        key = {".": 0, " ": 0, "0": 0, "1": 1, "2": 2, "3": 3}
    pixels = []
    for y, row in enumerate(rows):
        if height is not None and y >= height:
            raise ValueError(f"Row {y} exceeds the requested height of {height}.")
        try:
            if not hasattr(row, "__len__"):
                row = list(row)
        except TypeError as error:
            raise ValueError(f"Row {y} needs an iterable of pixels.") from error
        if not row and pad is None:
            raise ValueError(f"Row {y} is empty. Supply at least one pixel.")
        if width is None and pad is None:
            width = len(row)
        if width is not None and (len(row) > width or (pad is None and len(row) < width)):
            hint = " Use pad=0 for short rows." if len(row) < width else ""
            raise ValueError(f"Check width at row {y}. Got {len(row)}, expected {width}.{hint}")
        try:
            pixels.append([key[c] for c in row])
        except KeyError as exc:
            raise ValueError(f"Unknown pixel {exc} at row {y}.") from exc
    if not pixels:
        raise ValueError("Supply at least one row.")
    if height is not None and len(pixels) < height:
        if pad is None:
            raise ValueError(f"Got {len(pixels)} rows, expected {height}. Use pad=0 to extend down.")
        pixels.extend(blank(width, height - len(pixels), pad))
    if pad is not None:
        width = width or max(map(len, pixels))
        if not width:
            raise ValueError("Supply a nonempty row or set the width with size=(width, height).")
        for row in pixels:
            row.extend([pad] * (width - len(row)))
    return pixels


def blit(dst, src, x, y, *, transparent=None, flip_x=False, flip_y=False):
    """Stamp a clipped image. Pass transparent=0 for a sprite."""
    for j, row in enumerate(reversed(src) if flip_y else src, y):
        if 0 <= j < len(dst):
            for i, ink in enumerate(reversed(row) if flip_x else row, x):
                if ink != transparent and 0 <= i < len(dst[j]):
                    dst[j][i] = ink


def line(dst, x, y, end_x, end_y, ink):
    """Draw between integer endpoints, inclusive."""
    if any(not isinstance(n, int) for n in (x, y, end_x, end_y)):
        raise ValueError("Use integer endpoints for line().")
    dx, dy = abs(end_x - x), -abs(end_y - y)
    sx, sy = (1 if x < end_x else -1), (1 if y < end_y else -1)
    error = dx + dy
    while True:
        if 0 <= y < len(dst) and 0 <= x < len(dst[y]):
            dst[y][x] = ink
        if (x, y) == (end_x, end_y):
            return
        twice = 2 * error
        if twice >= dy:
            error += dy
            x += sx
        if twice <= dx:
            error += dx
            y += sy
