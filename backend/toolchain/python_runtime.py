"""The only candidate for Python reuse is the interpreter running the broker."""

from __future__ import annotations

import os
import sys


def broker_python() -> str | None:
    if sys.platform not in ("linux", "darwin") or sys.implementation.name != "cpython":
        return None
    if sys.version_info[:2] not in ((3, 13), (3, 14)) or sys.version_info.releaselevel != "final":
        return None
    executable = getattr(sys, "_base_executable", None)
    if not executable or not os.path.isabs(executable) or "t" in getattr(sys, "abiflags", ""):
        return None
    try:
        return os.path.realpath(executable, strict=True)
    except OSError:
        return None
