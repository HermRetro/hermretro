#!/usr/bin/env python3
"""Inventory one installed Chromatic distribution offline. Write a review report, never a package."""

from __future__ import annotations

import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import tempfile

import engine_dev  # noqa: F401 - locate this checkout
from backend.system import modretro, safe_io
from backend.toolchain import original


def classification(relative: Path) -> str:
    top = relative.parts[0]
    if top == "third-party":
        return "exclude-vendor"
    if top == "native":
        return "exclude-native-capture"
    if top not in original.MEMBERS:
        return "exclude-host-or-unknown"
    if top == "assets":
        return "hold-device-artwork"
    if relative.suffix.lower() in {".gb", ".gbc", ".pocket"}:
        return "exclude-compiled-example"
    if top in ("licenses", "LICENSE", "THIRD_PARTY_NOTICES.md") or relative.name == "LICENSE":
        return "preserve-notice"
    if top == "examples":
        return "review-sample-provenance"
    if top in ("docs", "skills"):
        return "review-host-instructions"
    return "review-engine-source"


def inventory(root: Path) -> dict:
    with tempfile.TemporaryDirectory() as temp:
        if original._digest(root, Path(temp) / "checked") != original.DIGEST:
            raise ValueError("The local engine does not match the reviewed release.")
    files = []
    for path in sorted(root.rglob("*")):
        if path.is_symlink():
            raise ValueError("Unexpected link")
        if path.is_dir():
            continue
        data, info = safe_io.read_nofollow(path, max_bytes=128 << 20)
        if info.st_nlink != 1:
            raise ValueError("Unexpected file alias")
        relative = path.relative_to(root)
        files.append(
            {
                "path": relative.as_posix(),
                "sha256": hashlib.sha256(data).hexdigest(),
                "bytes": len(data),
                "localRuntime": relative.parts[0] in original.MEMBERS,
                "review": classification(relative),
            }
        )
    return {
        "release": original.RELEASE,
        "localRuntimeSha256": original.DIGEST,
        "publishedTools": len(modretro.published()),
        "counts": dict(Counter(row["review"] for row in files)),
        "files": files,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plugin", type=Path)
    args = parser.parse_args()
    print(json.dumps(inventory(args.plugin), indent=2))


if __name__ == "__main__":
    main()
