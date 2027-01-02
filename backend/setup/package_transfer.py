"""Bounded, resumable transfers. Only opaque workspace tokens cross the Desktop bridge."""

import base64
from contextlib import contextmanager
import hashlib
import http.client
import json
import os
import re
import secrets
import shutil
import stat
import time
import urllib.parse
import urllib.request

from ..system import extensions, locks, paths, safe_io

_RELEASE = re.compile(r"https://github\.com/[\w.-]+/[\w.-]+/releases/download/[\w.+-]+/[\w.+-]+\.hre", re.ASCII)
_TOKEN = re.compile("[0-9a-f]{32}")
_CHUNK = 192 * 1024


def _home():
    return paths.hermretro_home() / "extensions/incoming"


def _stage(token):
    if not isinstance(token, str) or not _TOKEN.fullmatch(token):
        raise ValueError("Invalid transfer.")
    folder = _home() / token
    if folder.is_symlink() or not folder.is_dir():
        raise ValueError("Transfer expired. Select the file again.")
    return folder


def _lock(folder):
    return locks.file_lock(folder / "receipt", create=False, create_parent=False, blocking=False)


def _discard(folder):
    for name in ("data", "receipt"):
        (folder / name).unlink(missing_ok=True)
    folder.rmdir()


def cancel(token):
    folder = _stage(token)
    with _lock(folder):
        _discard(folder)


@contextmanager
def consume(token, expected):
    """One confirmed operation per token. Keep the reviewed file on a failed install."""
    folder = _stage(token)
    with _lock(folder):
        yield read(token, expected=expected)
        _discard(folder)


def begin(name, size, *, source=None, digest=None):
    if not isinstance(name, str) or not re.fullmatch(r"[^/\\\x00-\x1f]{1,180}", name):
        raise ValueError("Choose a file.")
    if type(size) is not int or not 0 < size <= extensions.MAX_BYTES:
        raise ValueError("Select a nonempty file up to 32 MiB.")
    home = _home()
    with locks.file_lock(home / "transfers.lock", dir_mode=0o700):
        for path in home.iterdir():
            if (
                _TOKEN.fullmatch(path.name)
                and not path.is_symlink()
                and path.is_dir()
                and path.stat().st_mtime < time.time() - 86400
            ):
                try:
                    cancel(path.name)
                except (locks.LockBusy, FileNotFoundError):
                    continue
        if sum(1 for p in home.iterdir() if _TOKEN.fullmatch(p.name)) >= 8:
            raise ValueError("Too many pending transfers.")
        if shutil.disk_usage(home).free < 2 * size + (8 << 20):
            raise ValueError("Insufficient space for installation.")
        token = secrets.token_hex(16)
        folder = home / token
        folder.mkdir(mode=0o700)
        safe_io.atomic_write_json(folder / "receipt", {"name": name, "size": size, "source": source, "digest": digest})
        (folder / "data").touch(mode=0o600)
        return {"token": token, "offset": 0}


def _receipt(token):
    raw, _ = safe_io.read_nofollow(_stage(token) / "receipt", max_bytes=4096)
    return json.loads(raw)


def append(token, offset, encoded):
    if not isinstance(encoded, str) or len(encoded) > _CHUNK * 4 // 3:
        raise ValueError("Invalid transfer chunk.")
    data = base64.b64decode(encoded, validate=True)
    return _write(token, offset, data, remote=False)


def _write(token, offset, data, *, remote):
    with _lock(_stage(token)):
        receipt = _receipt(token)
        if (
            bool(receipt["source"]) != remote
            or type(offset) is not int
            or offset < 0
            or not data
            or offset + len(data) > receipt["size"]
        ):
            raise ValueError("Invalid transfer offset.")
        path = _stage(token) / "data"
        with os.fdopen(os.open(path, os.O_RDWR | os.O_APPEND | os.O_NOFOLLOW | os.O_NONBLOCK), "a+b") as output:
            info = os.fstat(output.fileno())
            if info.st_nlink != 1 or not stat.S_ISREG(info.st_mode):
                raise ValueError("Invalid staging file.")
            # A lost reply may repeat the last successful write.
            if info.st_size == offset + len(data) and os.pread(output.fileno(), len(data), offset) == data:
                return {"offset": info.st_size}
            if info.st_size != offset:
                raise ValueError("Transfer changed.")
            output.write(data)
        return {"offset": offset + len(data)}


class _ReleaseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        url = urllib.parse.urlsplit(newurl)
        if url.scheme != "https" or url.netloc != "release-assets.githubusercontent.com":
            raise ValueError("Unexpected release download location.")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def _offset(token, size):
    """Drop a broken partial under its transfer lock so it cannot exhaust the staging slots."""
    folder = _stage(token)
    with _lock(folder):
        try:
            info = (folder / "data").lstat()
        except FileNotFoundError:
            info = None
        if info and stat.S_ISREG(info.st_mode) and info.st_nlink == 1 and info.st_size <= size:
            return info.st_size
        _discard(folder)
        raise ValueError("Invalid download. Try again.")


def _resume(url, sha, size):
    home = _home()
    if not home.is_dir():
        return None
    for path in home.iterdir():
        if not _TOKEN.fullmatch(path.name):
            continue
        try:
            receipt = _receipt(path.name)
            if (receipt["source"], receipt["digest"], receipt["size"]) == (url, sha, size):
                _offset(path.name, size)
                return path.name
        except (OSError, ValueError, KeyError, TypeError):
            continue
    return None


def github(url, sha, *, token=None, expected_size=None):
    if (
        not isinstance(url, str)
        or len(url) > 512
        or not _RELEASE.fullmatch(url)
        or any(part in (".", "..") for part in url.split("/"))
    ):
        raise ValueError("Choose a public GitHub release .hre asset.")
    if not isinstance(sha, str) or not re.fullmatch("[0-9a-f]{64}", sha):
        raise ValueError("Enter the publisher's SHA-256.")
    if expected_size is not None and token is None:
        token = _resume(url, sha, expected_size)
    offset = 0
    total = None
    if token:
        receipt = _receipt(token)
        if (receipt["source"], receipt["digest"]) != (url, sha):
            raise ValueError("The source changed.")
        total = receipt["size"]
        if expected_size is not None and total != expected_size:
            raise ValueError("Unexpected release size.")
        offset = _offset(token, total)
        if offset == total:
            try:
                read(token, expected=sha)
            except ValueError:
                cancel(token)
                raise
            return {"token": token, "offset": offset, "size": total}

    # Keep individual requests short and make cancellation possible between ranges.
    limit = 2 << 20
    request = urllib.request.Request(url, headers={"Range": f"bytes={offset}-{offset + limit - 1}"})
    try:
        with urllib.request.build_opener(_ReleaseRedirect()).open(request, timeout=20) as response:
            size, raw = _range(response, offset, limit, sha)
    except http.client.HTTPException as error:
        raise ValueError("Download interrupted. Try again.") from error
    if expected_size is not None and size != expected_size:
        raise ValueError("Unexpected release size.")
    if total is not None and total != size:
        raise ValueError("Release changed during download.")
    if not token:
        token = begin(url.rsplit("/", 1)[1], size, source=url, digest=sha)["token"]
    result = _write(token, offset, raw, remote=True)
    if result["offset"] == size:
        try:
            read(token, expected=sha)
        except ValueError:
            cancel(token)
            raise
    return {"token": token, "size": size, **result}


def _range(response, offset, limit, sha):
    if getattr(response, "status", 200) == 206:
        match = re.fullmatch(r"bytes ([0-9]+)-([0-9]+)/([0-9]+)", response.headers.get("Content-Range", ""))
        if not match:
            raise ValueError("Invalid release download range.")
        start, end, size = map(int, match.groups())
        raw = response.read(limit + 1)
        if start != offset or end >= size or end + 1 != offset + len(raw) or not 0 < len(raw) <= limit:
            raise ValueError("Unexpected release download size.")
    elif getattr(response, "status", 200) == 200:
        # Some release hosts ignore Range. Accept only the whole, verified file.
        body = response.read(extensions.MAX_BYTES + 1)
        size = len(body)
        if size > extensions.MAX_BYTES or hashlib.sha256(body).hexdigest() != sha:
            raise ValueError("Release download failed verification.")
        raw = body[offset:]
    else:
        raise ValueError("Unexpected release response.")
    return size, raw


def read(token, *, expected=None):
    receipt = _receipt(token)
    raw, _ = safe_io.read_nofollow(_stage(token) / "data", max_bytes=extensions.MAX_BYTES)
    digest = hashlib.sha256(raw).hexdigest()
    if len(raw) != receipt["size"] or receipt["digest"] not in (None, digest) or expected not in (None, digest):
        raise ValueError("File incomplete or changed. Select it again.")
    return {**receipt, "sha256": digest}, raw
