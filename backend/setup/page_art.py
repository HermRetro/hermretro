"""The pictures and deferred stylesheet the page asks for instead of carrying them in its bundle: the cartridge,
the Hermes bust, the deferred page stylesheet, and the provider logos, from ``art/`` in the plugin folder. Only
regular files are read, never through a link: ``art`` and ``providers`` are opened without following one, and every
file relative to them."""

from __future__ import annotations

import base64
from contextlib import contextmanager
from functools import lru_cache
import os
import re
import stat

from ..system import paths

TYPES = {".png": "image/png", ".svg": "image/svg+xml"}
FOLDER = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
# O_NONBLOCK lets a FIFO be identified and refused before the reader waits for a writer.
FILE = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK
_BANNER = re.compile(r"^/\*\*\n(?: \*[^\n]*\n)*? \*/\n")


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


def _read_regular(name: str, folder: int) -> bytes:
    with opened(name, FILE, folder) as fd:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            raise FileNotFoundError(f"{name} is not a regular file")
        with os.fdopen(fd, "rb", closefd=False) as stream:
            return stream.read()


def data_url(name: str, folder: int) -> str:
    data = _read_regular(name, folder)
    kind = TYPES[os.path.splitext(name)[1]]
    return f"data:{kind};base64,{base64.b64encode(data).decode('ascii')}"


def _read_css(name: str, folder: int) -> str:
    text = _read_regular(name, folder).decode("utf-8")
    return _BANNER.sub("", text, count=1)


@lru_cache(maxsize=4)
def _cached_images(
    art_root: str,
    cart_stamp: tuple[int, int, int, int, int],
    hermes_stamp: tuple[int, int, int, int, int],
    logo_stamps: tuple[tuple[str, tuple[int, int, int, int, int]], ...],
) -> tuple[str, str, tuple[tuple[str, str], ...]]:
    root = paths.Path(art_root)
    with (
        opened(str(root.parent), os.O_RDONLY | os.O_DIRECTORY) as plugin,
        opened(root.name, FOLDER, plugin) as art,
        opened("providers", FOLDER, art) as providers,
    ):
        cart = data_url("cart-hermretro.png", art)
        hermes = data_url("hermes.png", art)
        logos = tuple((name, data_url(name, providers)) for name, _stamp in logo_stamps)
    return cart, hermes, logos


def _styles() -> dict:
    # A damaged image or unavailable logo directory must not take down the page layout.
    with (
        opened(str(paths.ART_DIR.parent), os.O_RDONLY | os.O_DIRECTORY) as plugin,
        opened(paths.ART_DIR.name, FOLDER, plugin) as art,
    ):
        return {"css": _read_css("page.css", art)}


def _images() -> dict:
    with (
        opened(str(paths.ART_DIR.parent), os.O_RDONLY | os.O_DIRECTORY) as plugin,
        opened(paths.ART_DIR.name, FOLDER, plugin) as art,
        opened("providers", FOLDER, art) as providers,
    ):
        stamps = {}
        for name in ("cart-hermretro.png", "hermes.png"):
            stamp = _regular_stamp(name, art)
            if stamp is None:
                raise FileNotFoundError(f"{name} is not a regular file")
            stamps[name] = stamp
        logo_stamps = []
        for name in sorted(os.listdir(providers)):
            if os.path.splitext(name)[1] not in TYPES:
                continue
            stamp = _regular_stamp(name, providers)
            if stamp is not None:
                logo_stamps.append((name, stamp))
    cart, hermes, logos = _cached_images(
        str(paths.ART_DIR),
        stamps["cart-hermretro.png"],
        stamps["hermes.png"],
        tuple(logo_stamps),
    )
    return {"cart": cart, "hermes": hermes, "logos": dict(logos)}


def page_art(part=None) -> dict:
    """Older pages ask for the combined response."""
    if part == "styles":
        return {"ok": True, **_styles()}
    if part == "images":
        return {"ok": True, **_images()}
    return {"ok": True, **_styles(), **_images()}
