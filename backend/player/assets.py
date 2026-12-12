"""Content-addressed player assets and mutable files with HTTP validators."""

from collections import OrderedDict
import threading
from functools import lru_cache
import hashlib
import os
import re
import stat
from pathlib import Path

IMMUTABLE = "private, max-age=31536000, immutable"
REVALIDATE = "private, no-cache"
ASSET_VERSION_PARAM = "hermretro_asset_sha256"
MAX_ASSET_BYTES = 8 * 1024 * 1024  # Larger files stay on the server's streaming route.
MAX_FRAME_ASSETS = 64
ANNOTATION_FILE = re.compile(r"[a-z0-9-]+\.js(?:\.map)?")
ANNOTATION_VERSION = re.compile(r"v-([a-f0-9]{64})/(.+)")
WEB_ASSET = re.compile(r"(?:js|css)/(?:[\w-]+/)*[\w.-]+\.(?:js|css)", re.ASCII)
WEB_ASSET_ATTRIBUTE = re.compile(
    r"(<(?:script|link)\b[^>]*?\s(?:src|href)\s*=\s*)([\"'])((?:\./)?(?:js|css)/[\w./-]+)\2", re.I | re.ASCII
)


def digest(body: bytes) -> str:
    return hashlib.sha256(body).hexdigest()


def read_asset(path: Path, limit: int | None = None) -> bytes | None:
    """Read the same bytes that will be validated and sent, with a bound on per-request memory."""
    # O_NONBLOCK lets a FIFO be identified and refused before the reader waits for a writer.
    fd = os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    try:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode):
            raise OSError("Player asset is not a regular file")
        size = info.st_size
        if size > (MAX_ASSET_BYTES if limit is None else limit):
            return None
        with os.fdopen(fd, "rb", closefd=False) as stream:
            body = stream.read(size + 1)
    finally:
        os.close(fd)
    return body if len(body) == size else None


_digests = OrderedDict()
_digest_lock = threading.Lock()


def _stamp(info):
    return info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns


def cached_digest(path: Path, limit: int | None = None) -> tuple[str | None, int]:
    info = path.lstat()
    if not stat.S_ISREG(info.st_mode):
        raise OSError("Player asset is not a regular file")
    if info.st_size > (MAX_ASSET_BYTES if limit is None else limit):
        return None, info.st_size
    key = (path, _stamp(info))
    with _digest_lock:
        if key in _digests:
            _digests.move_to_end(key)
            return _digests[key], info.st_size
    return None, info.st_size


def read_hashed_asset(path: Path, limit: int | None = None):
    before = _stamp(path.lstat())
    body = read_asset(path, limit)
    if body is None:
        return None, None
    sha = digest(body)
    if before == _stamp(path.lstat()):
        with _digest_lock:
            _digests[path, before] = sha
            if len(_digests) > 256:
                _digests.popitem(last=False)
    return body, sha


def asset_digest(path: Path, limit: int | None = None) -> tuple[str | None, int]:
    sha, size = cached_digest(path, limit)
    if sha is not None or size > (MAX_ASSET_BYTES if limit is None else limit):
        return sha, size
    body, sha = read_hashed_asset(path, limit)
    return sha, len(body) if body is not None else size


def export_file(web: Path, rel: str) -> Path | None:
    target = (web / rel).resolve()
    return (
        target
        if target.is_relative_to(web) and not any(part.startswith(".") for part in Path(rel).parts) and target.is_file()
        else None
    )


def version_web_assets(html: str, web: Path) -> str:
    """Give the export's local scripts and styles content-addressed URLs, preserving relative URLs within them."""
    web = web.resolve()

    versions: dict[str, str | None] = {}
    remaining = MAX_ASSET_BYTES

    def version(match: re.Match) -> str:
        nonlocal remaining
        attr, quote, url = match.groups()
        rel = url.removeprefix("./")
        if rel not in versions:
            if not remaining or len(versions) >= MAX_FRAME_ASSETS:
                return match[0]
            versions[rel] = None
            target = export_file(web, rel) if WEB_ASSET.fullmatch(rel) else None
            if target is not None:
                try:
                    sha, size = asset_digest(target, remaining)
                except OSError:
                    sha, size = None, None
                if sha is not None and size is not None:
                    remaining -= size
                    versions[rel] = sha
        sha = versions[rel]
        return f"{attr}{quote}{url}?{ASSET_VERSION_PARAM}={sha}{quote}" if sha else match[0]

    return WEB_ASSET_ATTRIBUTE.sub(version, html)


def annotation_bytes(path: Path) -> bytes | None:
    try:
        return read_asset(path)
    except OSError:
        return None


@lru_cache(maxsize=8)
def _cached_annotation_snapshot(
    directory_str: str,
    stamps: tuple[tuple[str, int, int, int, int, int], ...],
    colors: bytes | None,
) -> tuple[str, dict[str, bytes]]:
    directory = Path(directory_str)
    files = {"device-colors.js": colors} if colors is not None else {}
    for name, *_ in stamps:
        body = read_asset(directory / name)
        if body is None:
            raise OSError(f"Cannot read annotation module {name}")
        files[name] = body
    fingerprint = "\n".join(f"{name} {digest(body)}" for name, body in files.items()).encode()
    return digest(fingerprint), files


def annotation_snapshot(directory: Path, colors: bytes | None) -> tuple[str, dict[str, bytes]]:
    """Give the module graph one version so its relative imports keep their own stable URLs."""
    stamps: list[tuple[str, int, int, int, int, int]] = []
    for entry in sorted(os.scandir(directory), key=lambda item: item.name):
        if entry.name == "device-colors.js" or not ANNOTATION_FILE.fullmatch(entry.name):
            continue
        try:
            info = entry.stat(follow_symlinks=False)
        except OSError:
            continue
        if stat.S_ISREG(info.st_mode):
            stamps.append((entry.name, info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns))
    return _cached_annotation_snapshot(str(directory), tuple(stamps), colors)
