"""Corruption checks for Actions caches. Branch access and the installer key provide the trust boundary."""

from __future__ import annotations

import hashlib
import json
import os
import stat
import sys
from pathlib import Path


def fingerprint(root: Path) -> str:
    digest = hashlib.sha256()
    if root.is_symlink() or not root.is_dir():
        raise ValueError("expected an installed toolchain directory")
    for base, dirs, files in os.walk(root, onerror=raise_error):
        dirs.sort()
        for name in sorted(dirs + files):
            path = Path(base) / name
            info = path.lstat()
            if stat.S_ISREG(info.st_mode):
                with path.open("rb") as data:
                    value = hashlib.file_digest(data, "sha256").hexdigest()
            elif stat.S_ISLNK(info.st_mode):
                value = os.readlink(path)
            elif stat.S_ISDIR(info.st_mode):
                value = None
            else:
                raise ValueError("unexpected file type in toolchain")
            digest.update(json.dumps([str(path.relative_to(root)), info.st_mode, value]).encode())
    return digest.hexdigest()


def raise_error(error):
    raise error


def check(folder, key):
    try:
        receipt = folder / "digest.json"
        return (
            not receipt.is_symlink()
            and receipt.stat().st_size < 512
            and json.loads(receipt.read_text()) == {"key": key, "digest": fingerprint(folder / "toolchain")}
        )
    except (OSError, ValueError):
        return False


def as_unpacked(root):
    """tar drops these write permissions when it unpacks a cache. uv's lock files have them."""
    for path in root.rglob("*"):
        mode = path.lstat().st_mode
        if not stat.S_ISLNK(mode) and mode & 0o022:
            path.chmod(stat.S_IMODE(mode) & ~0o022)


def main(mode):
    # Cache only the private runner directory. A bad restore stays untouched and is never prepared or executed.
    base = Path(os.environ["RUNNER_TEMP"])
    folder = base / "hermretro-deps"
    key = os.environ["TOOLCHAIN_CACHE_ID"]
    if mode == "seal":
        if Path(os.environ["HERMRETRO_DEPS_ROOT"]) != folder:
            raise ValueError("cannot seal a rejected cache")
        as_unpacked(folder / "toolchain")
        digest = fingerprint(folder / "toolchain")
        (folder / "digest.json").write_text(json.dumps({"key": key, "digest": digest}))
        return
    hit = os.environ["CACHE_HIT"] == "true"
    status = "cold"
    if hit or folder.exists():
        if hit and check(folder, key):
            status = "verified"
        else:
            print("::warning::Toolchain integrity check failed. Installing in a clean folder.")
            folder = base / "hermretro-cold"
            folder.mkdir(mode=0o700)
            status = "rejected"
    with open(os.environ["GITHUB_ENV"], "a") as env:
        print(f"HERMRETRO_DEPS_ROOT={folder}", file=env)
    with open(os.environ["GITHUB_OUTPUT"], "a") as out:
        print(f"state={status}", file=out)
    print(f"Toolchain cache {status}")
    if "GITHUB_STEP_SUMMARY" in os.environ:
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as summary:
            print(f"Toolchain cache **{status}**", file=summary)


if __name__ == "__main__":
    try:
        main(sys.argv[1])
    except Exception as error:
        sys.exit(f"{error}\nFIX: check runner storage and the restored toolchain before preparing it")
