from __future__ import annotations

from functools import lru_cache
import base64
from pathlib import Path
from stat import S_ISREG

__all__ = ["MAX_THUMB_BYTES", "decode_gif", "decode_png", "read_thumbnail"]

MAX_THUMB_BYTES = 64 * 1024
PNG_MAGIC = b"\x89PNG\r\n\x1a\n"
GIF_MAGIC = b"GIF89a"


def decode_png(data_url, limit: int) -> bytes:
    return _decode(data_url, limit, "png", PNG_MAGIC)


def decode_gif(data_url, limit: int) -> bytes:
    return _decode(data_url, limit, "gif", GIF_MAGIC)


def _decode(data_url, limit: int, kind: str, magic: bytes) -> bytes:
    """A ``data:image/<kind>;base64,`` URL (or bare base64) to its bytes, bounded and checked."""
    prefix = f"data:image/{kind};base64,"
    if not isinstance(data_url, str) or not data_url:
        raise ValueError(f"{kind} must be a data:image/{kind};base64 URL.")
    if data_url.startswith("data:") and not data_url[:32].lower().startswith(prefix):
        raise ValueError(f"{kind} must be a data:image/{kind};base64 URL.")
    payload = data_url.split(",", 1)[1] if data_url.startswith("data:") else data_url
    if len(payload) > (limit * 4) // 3 + 8:
        raise ValueError(f"The image is larger than {limit // 1024} KB.")
    try:
        raw = base64.b64decode(payload, validate=True)
    except (ValueError, TypeError) as error:
        raise ValueError(f"{kind} is not valid base64.") from error
    if len(raw) > limit:
        raise ValueError(f"The image is larger than {limit // 1024} KB.")
    if not raw.startswith(magic):
        raise ValueError(f"{kind} is not a {kind.upper()} image.")
    return raw


@lru_cache(maxsize=128)
def _cached_thumbnail(path_str: str, _stamp: tuple[int, int, int, int, int]) -> str | None:
    with Path(path_str).open("rb") as handle:
        raw = handle.read(MAX_THUMB_BYTES + 1)
    if not raw.startswith(PNG_MAGIC) or len(raw) > MAX_THUMB_BYTES:
        return None
    return "data:image/png;base64," + base64.b64encode(raw).decode()


def read_thumbnail(path: Path, *, required: bool = False) -> str | None:
    try:
        info = path.stat()
        if not S_ISREG(info.st_mode):
            return None
        if info.st_size > MAX_THUMB_BYTES:
            return None
        return _cached_thumbnail(
            str(path), (info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns)
        )
    except OSError:
        if required:
            raise
        return None
