"""The pictures the page asks for instead of carrying them in its bundle: the cartridge and the provider logos,
from ``art/`` in the plugin folder, as data URLs. Only regular files are read, never through a link: ``art`` and
``providers`` are opened without following one, and every file relative to them."""

from __future__ import annotations

import base64
from functools import lru_cache
import os
import stat
from contextlib import contextmanager

from ..system import paths

TYPES = {".png": "image/png", ".svg": "image/svg+xml"}
FOLDER = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
# O_NONBLOCK lets a FIFO be identified and refused before the reader waits for a writer.
FILE = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK


@contextmanager
def opened(name: str, flags: int, dir_fd: int | None = None):
    fd = os.open(name, flags, dir_fd=dir_fd)
    try:
        yield fd
    finally:
        os.close(fd)


def _regular_stamp(name: str, folder: int) -> tuple[int, int, int, int, int] | None:
    info = os.stat(name, dir_fd=folder, follow_symlinks=False)
    if not stat.S_ISREG(info.st_mode):
        return None
    return info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns


def regular(name: str, folder: int) -> bool:
    return _regular_stamp(name, folder) is not None


def data_url(name: str, folder: int) -> str:
    with opened(name, FILE, folder) as fd:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            raise FileNotFoundError(f"{name} is not a regular file")
        with os.fdopen(fd, "rb", closefd=False) as stream:
            data = stream.read()
    kind = TYPES[os.path.splitext(name)[1]]
    return f"data:{kind};base64,{base64.b64encode(data).decode('ascii')}"


@lru_cache(maxsize=4)
def _cached_page_art(
    art_root: str,
    cart_stamp: tuple[int, int, int, int, int],
    logo_stamps: tuple[tuple[str, tuple[int, int, int, int, int]], ...],
) -> tuple[str, tuple[tuple[str, str], ...]]:
    root = paths.Path(art_root)
    with (
        opened(str(root.parent), os.O_RDONLY | os.O_DIRECTORY) as plugin,
        opened(root.name, FOLDER, plugin) as art,
        opened("providers", FOLDER, art) as providers,
    ):
        cart = data_url("cart-hermretro.png", art)
        logos = tuple((name, data_url(name, providers)) for name, _stamp in logo_stamps)
    return cart, logos


def page_art() -> dict:
    with (
        opened(str(paths.ART_DIR.parent), os.O_RDONLY | os.O_DIRECTORY) as plugin,
        opened(paths.ART_DIR.name, FOLDER, plugin) as art,
        opened("providers", FOLDER, art) as providers,
    ):
        cart_stamp = _regular_stamp("cart-hermretro.png", art)
        if cart_stamp is None:
            raise FileNotFoundError("cart-hermretro.png is not a regular file")
        logo_stamps = []
        for name in sorted(os.listdir(providers)):
            if os.path.splitext(name)[1] not in TYPES:
                continue
            stamp = _regular_stamp(name, providers)
            if stamp is not None:
                logo_stamps.append((name, stamp))
    cart, logos = _cached_page_art(str(paths.ART_DIR), cart_stamp, tuple(logo_stamps))
    return {"ok": True, "cart": cart, "logos": dict(logos)}
