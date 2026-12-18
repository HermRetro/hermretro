"""Identify the installed Desktop page separately from the gateway's loaded code."""

from __future__ import annotations

import re
from pathlib import Path


def desktop_build(root: Path) -> str | None:
    """Read only the generated banner. A missing or incomplete copy cannot confirm activation."""
    try:
        with (root / "desktop" / "plugin.js").open("rb") as bundle:
            header, end, _ = bundle.read(2048).partition(b"*/")
    except OSError:
        return None
    match = re.search(rb"\n \* build: esbuild ([\d.]+)\n \* sources: sha256 ([a-f0-9]{64})\n", header)
    if not end or not match:
        return None
    return b":".join(match.groups()).decode("ascii")
