"""Shared installer progress reporting, independent of the checkout and the installed backend."""

import json
import os
import sys
import time
from pathlib import Path

LIMIT_SECONDS = 1200
STALL_SECONDS = 420  # no new bytes downloaded and no growth on disk (npm unpacking counts as progress)


def folder_bytes(folder: Path) -> int:
    total = 0
    for root, _dirs, files in os.walk(folder):
        for name in files:
            try:
                total += os.lstat(os.path.join(root, name)).st_size
            except OSError:
                pass
    return total


def wait_for_completion(read_status, toolchain: Path) -> int:
    began = time.monotonic()
    last = None
    progress, moved = None, time.monotonic()
    while True:
        status = read_status()
        install = status.get("install") or {}
        state = install.get("state")
        line = f"{state} {round(100 * (install.get('fraction') or 0))}% {install.get('current') or ''}".strip()
        if line != last:
            print(f"{time.monotonic() - began:6.0f} s  {line}", flush=True)
            last = line
        if state in ("done", "failed"):
            break
        now = (
            install.get("fraction"),
            install.get("downloaded_bytes"),
            install.get("current"),
            folder_bytes(toolchain) // 1_000_000,
        )
        if now != progress:
            progress, moved = now, time.monotonic()
        elif time.monotonic() - moved > STALL_SECONDS:
            print(f"install made no progress for {STALL_SECONDS} s: " + json.dumps(install)[:1500], file=sys.stderr)
            return 1
        if time.monotonic() - began > LIMIT_SECONDS:
            print("install did not finish in time", file=sys.stderr)
            return 1
        time.sleep(5)
    if state != "done":
        print("install failed: " + json.dumps(install)[:1500], file=sys.stderr)
        return 1
    return 0
