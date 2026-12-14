"""Optional Mac recorder. Only the engine's reviewed release list (preferred first) authorizes code."""

from __future__ import annotations

import hashlib
import io
import json
import os
import platform
import re
import stat
import subprocess
import tempfile
import urllib.parse
import urllib.request
import zipfile
from functools import lru_cache
from pathlib import Path

from ..system import engine_check, host_os, paths
from ..system.safe_io import read_nofollow
from . import copy_lease, provision
from .provision import ProvisionError

__all__ = ["available", "change", "lease", "status"]

NAME = "hermretro-recorder"
MANIFEST = "native/capture/macos/recorder.json"
SOURCE = "https://github.com/ThePickle31/hermretro-recorder/releases/download"
MEMBERS = {NAME: 16 << 20, "LICENSE": 64 << 10, "ENGINE-LICENSE": 64 << 10}
MAX_ARCHIVE = 18 << 20
HASH = re.compile("[a-f0-9]{64}")


def supported() -> bool:
    return host_os.MACOS and host_os.native_arch() == "arm64" and int(platform.mac_ver()[0].split(".")[0] or 0) >= 13


def _pins() -> list[dict]:
    data, _ = read_nofollow(paths.ENGINE_ROOT / MANIFEST, max_bytes=16384)
    expected = next((entry["sha256"] for entry in engine_check.loaded_entries() if entry["path"] == MANIFEST), None)
    if hashlib.sha256(data).hexdigest() != expected:
        raise ProvisionError("PIN_INVALID", "Recorder releases have changed.")
    releases = json.loads(data)["releases"]
    for pin in releases:
        version = pin["version"]
        if not (
            pin["name"] == NAME
            and re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", version)
            and pin["protocolVersion"] == 1
            and pin["minimumMacOS"] == "13.0"
            and pin["architectures"] == ["arm64"]
            and pin["archive"] == f"{NAME}-{version}-macos-arm64.zip"
            and HASH.fullmatch(pin["sha256"])
            and HASH.fullmatch(pin["executableSHA256"])
        ):
            raise ProvisionError("PIN_INVALID", "Invalid recorder release.")
    return releases


def root() -> Path:
    return paths.DEPS_ROOT / "engine-recorder"


def _private(info: os.stat_result) -> bool:
    return info.st_uid == os.getuid() and not info.st_mode & 0o022


def _receipt(folder: Path) -> dict | None:
    try:
        info = folder.lstat()
    except FileNotFoundError:
        return None
    if (
        stat.S_ISDIR(info.st_mode)
        and _private(info)
        and {p.name for p in folder.iterdir()} <= {*MEMBERS, "receipt.json"}
    ):
        try:
            data, meta = read_nofollow(folder / "receipt.json", max_bytes=4096)
            record = json.loads(data)
            if (
                _private(meta)
                and meta.st_nlink == 1
                and record["name"] == NAME
                and HASH.fullmatch(record["sha256"])
                and re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", record["version"])
                and all(p.is_file() and not p.is_symlink() for p in folder.iterdir())
            ):
                return record
        except (KeyError, ValueError, TypeError, OSError):
            pass
    raise ProvisionError("NOT_OWNED", "Cannot verify ownership of the recorder folder.")


@lru_cache(maxsize=4)
def _digest(file: Path, stamp: tuple) -> str:
    data, _ = read_nofollow(file, max_bytes=MEMBERS[NAME])
    return hashlib.sha256(data).hexdigest()


def _valid(folder: Path, pin: dict, *, fresh=False) -> bool:
    try:
        for name, limit in MEMBERS.items():
            file = folder / name
            info = file.lstat()
            if not (
                stat.S_ISREG(info.st_mode)
                and _private(info)
                and info.st_nlink == 1
                and 0 < info.st_size <= limit
                and stat.S_IMODE(info.st_mode) == (0o700 if name == NAME else 0o600)
            ):
                return False
            if name == NAME:
                stamp = info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns
                digest = _digest.__wrapped__ if fresh else _digest
                if digest(file, stamp) != pin["executableSHA256"]:
                    return False
        return True
    except OSError:
        return False


def status(*, fresh=False) -> dict:
    if not supported():
        return {"state": "unsupported"}
    pins = _pins()
    installed = _receipt(root())
    current = next((p for p in pins if p == installed), None)
    if not installed:
        state = "missing" if pins else "unreleased"
    elif not current:
        state = "incompatible"
    elif not _valid(root(), current, fresh=fresh):
        state = "damaged"
    else:
        state = "installed" if current == pins[0] else "update"
    return {"state": state, "installed": installed, "release": pins[0] if pins else None}


def selected() -> dict | None:
    """Optional failures must never prevent an unrelated game worker from starting."""
    try:
        result = status()
        if result["state"] in ("installed", "update"):
            return result["installed"]
    except (ProvisionError, OSError, ValueError, KeyError, TypeError):
        pass
    return None


def available() -> bool:
    return selected() is not None


def lease() -> tuple[dict, int] | None:
    pin = selected()
    if pin:
        try:
            fd = copy_lease.hold(root())
        except OSError:
            return None
        if pin == selected():
            return pin, fd
        os.close(fd)
    return None


class _ReleaseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        url = urllib.parse.urlsplit(newurl)
        if url.scheme != "https" or url.netloc != "release-assets.githubusercontent.com":
            raise ProvisionError("DOWNLOAD_FAILED", "Unexpected recorder download location.")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def _download(pin: dict) -> bytes:
    url = f"{SOURCE}/v{pin['version']}/{pin['archive']}"
    with urllib.request.build_opener(_ReleaseRedirect()).open(url, timeout=60) as response:
        return response.read(MAX_ARCHIVE + 1)


def _unpack(data: bytes, pin: dict, stage: Path) -> None:
    if len(data) > MAX_ARCHIVE or hashlib.sha256(data).hexdigest() != pin["sha256"]:
        raise ProvisionError("CHECKSUM_MISMATCH", "Recorder download failed verification.")
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        if sorted(archive.namelist()) != sorted(MEMBERS):
            raise ProvisionError("INVALID_ARCHIVE", "Unexpected recorder archive contents.")
        for name, limit in MEMBERS.items():
            entry = archive.getinfo(name)
            if (
                entry.orig_filename != name
                or not stat.S_ISREG(entry.external_attr >> 16)
                or not 0 < entry.file_size <= limit
            ):
                raise ProvisionError("INVALID_ARCHIVE", "Invalid recorder archive member.")
            dest = stage / name
            dest.write_bytes(archive.read(entry))
            dest.chmod(0o700 if name == NAME else 0o600)
    if not _valid(stage, pin, fresh=True):
        raise ProvisionError("VERIFY_FAILED", "Recorder executable failed verification.")


def _check_identity(stage: Path, pin: dict) -> None:
    binary = str(stage / NAME)

    def run(*args):
        return subprocess.check_output(
            args,
            stdin=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            env={"PATH": "/usr/bin:/bin", "LANG": "C"},
            cwd=stage,
            timeout=15,
        )

    run("/usr/bin/codesign", "--verify", "--strict", binary)
    run("/usr/sbin/spctl", "--assess", "--type", "execute", binary)
    if run(binary, "--version").strip() != f"{NAME} {pin['version']} (protocol 1)".encode():
        raise ProvisionError("VERIFY_FAILED", "Recorder version or protocol does not match.")


def change(action: str, reviewed: dict) -> dict:
    with provision.lock():
        provision.require_loaded_engine()
        plan = status(fresh=True)
        if plan != reviewed or plan["state"] == "unsupported":
            raise ProvisionError("PLAN_CHANGED", "Review the recorder installation again.")
        with tempfile.TemporaryDirectory(prefix="recorder.staging-", dir=paths.DEPS_ROOT) as temp:
            stage = Path(temp) / "installation"
            if action == "remove" and plan["installed"]:
                with copy_lease.unused(root()) as unused:
                    if not unused:
                        raise ProvisionError("IN_USE", provision.IN_USE)
                    os.replace(root(), stage)
            elif action == "install" and plan["release"] and plan["state"] != "installed":
                pin = plan["release"]
                stage.mkdir(mode=0o700)
                _unpack(_download(pin), pin, stage)
                _check_identity(stage, pin)
                (stage / "receipt.json").write_text(json.dumps(pin))
                (stage / "receipt.json").chmod(0o600)
                provision.require_loaded_engine()
                if status(fresh=True) != plan or _receipt(stage) != pin or not _valid(stage, pin, fresh=True):
                    raise ProvisionError("PLAN_CHANGED", "The recorder installation changed.")
                provision.publish(stage, root())
            else:
                raise ProvisionError("BAD_PARAMS", "Recorder action unavailable.")
        return status(fresh=True)
