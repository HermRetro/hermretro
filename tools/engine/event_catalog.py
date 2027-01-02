#!/usr/bin/env python3
"""Verify GB Studio event definitions against the installed engine.

The event descriptions and compiler warnings belong to the released engine. This check
regenerates them in memory from the compiler and event_guidance.mjs. Update the source
in the engine repository and verify the next release before changing the plugin pins.

    python tools/engine/event_catalog.py verify [--gb-studio <folder>]

The folder defaults to the toolchain's own copy, `<setup root>/toolchain/.local/vendor/gb-studio`.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from engine_dev import node_discovery, paths

GENERATOR = Path(__file__).resolve().with_name("event_catalog.mjs")
CATALOG = paths.ENGINE_ROOT / "src" / "events" / "gb-studio-events.json"


def toolchain_gb_studio() -> Path:
    return paths.setup_root() / "toolchain" / ".local" / "vendor" / "gb-studio"


def generate(gb_studio: Path, node: str | None = None) -> str:
    if not (gb_studio / "src" / "lib" / "events").is_dir():
        raise FileNotFoundError(f"no GB Studio event definitions under {gb_studio}")
    node = node or node_discovery.find_node()["path"]
    if not node:
        raise FileNotFoundError("Node was not found (set HERMRETRO_NODE)")
    done = subprocess.run([node, str(GENERATOR), str(gb_studio)], capture_output=True, text=True, timeout=120)
    if done.returncode != 0:
        raise RuntimeError(done.stderr.strip() or f"event_catalog.mjs exited with {done.returncode}")
    json.loads(done.stdout)
    return done.stdout


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("action", choices=("verify",))
    parser.add_argument("--gb-studio", type=Path, default=None)
    args = parser.parse_args()
    text = generate(args.gb_studio or toolchain_gb_studio())
    if CATALOG.is_file() and CATALOG.read_text() == text:
        print("the event catalog matches GB Studio's event definitions")
        return 0
    print(
        "the event catalog differs from GB Studio's event definitions\n"
        "FIX: review the event definitions and compiler version in the engine repository",
        file=sys.stderr,
    )
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
