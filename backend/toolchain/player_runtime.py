"""Pinned player files. Only the explicit demo RPC may run the installed SDK."""

from __future__ import annotations

import hashlib
import json
import os
import subprocess
import tempfile
import threading
from pathlib import Path

from ..system import paths
from ..system.safe_io import read_nofollow

__all__ = ["WASM_SHA", "ROM_SHA", "runtime", "demo", "prepare_demo"]
WASM_SHA = "69aa17be45fec5fde585af4f39ed850b5d64107ec094a6482f316fef2fe7c945"
ROM_SHA = "38da4ad04ae6a0fc75c536e0672bc1176b16194953167b629d6e115f742b89fa"
_lock = threading.Lock()
_cartridge = None


def runtime() -> bytes | None:
    """Older installs already have an identical runtime. Fresh installs verify the cache before promotion."""
    root = paths.setup_root()
    for file in (
        root / "toolchain/.local/vendor/gb-studio/appData/wasm/binjgb/binjgb.wasm",
        root / "downloads" / (WASM_SHA + "-binjgb.wasm"),
    ):
        try:
            body, _ = read_nofollow(file, max_bytes=98_840)
        except OSError:
            continue
        if hashlib.sha256(body).hexdigest() == WASM_SHA:
            return body
    return None


def demo() -> bytes | None:
    entry = _cartridge
    return entry[1] if entry and entry[0] == paths.setup_root() else None


def prepare_demo() -> bool:
    """Wait for a committed SDK. Keep the tiny immutable result in memory across player visits."""
    global _cartridge
    if runtime() is None:
        return False
    with _lock:
        if demo() is not None:
            return True
        root = paths.setup_root().resolve()
        sdk = root / "toolchain/.local/gbdk"
        compiler = sdk / "bin/lcc"
        receipt = root / "receipts/gbdk.json"
        try:
            data, _ = read_nofollow(receipt, max_bytes=1024 * 1024)
            record = json.loads(data)
            if (
                not isinstance(record, dict)
                or record.get("status") != "ready"
                or record.get("id") != "gbdk"
                or record.get("version") != "4.5.0"
                or record.get("destination") != str(sdk)
                or record.get("owner") != "codex-gb-studio-setup"
            ):
                return False
            body, info = read_nofollow(compiler, max_bytes=8 * 1024 * 1024)
        except FileNotFoundError:
            return False
        if (
            compiler.resolve() != compiler
            or info.st_uid != os.getuid()
            or info.st_mode & 0o022
            or hashlib.sha256(body).hexdigest() != record.get("primarySha256")
        ):
            raise ValueError("GBDK verification failed.")
        # Keep GBDK's tool paths short even on deep profile paths.
        with tempfile.TemporaryDirectory(prefix="hello-") as folder:
            work = Path(folder)
            (work / "sdk").symlink_to(sdk, target_is_directory=True)
            (work / "main.c").write_bytes((paths.ENGINE_ROOT / "examples/hello-color/main.c").read_bytes())
            subprocess.run(
                [
                    "./sdk/bin/lcc",
                    "-Wl-yt0x00",
                    "-Wl-yo2",
                    "-Wm-yC",
                    "-Wm-ynCHROMATICHELLO",
                    "-o",
                    "hello-color.gbc",
                    "main.c",
                ],
                cwd=folder,
                env={"HOME": folder, "TMPDIR": folder, "PATH": os.defpath, "GBDKDIR": "./sdk/"},
                stdin=subprocess.DEVNULL,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=10,
                check=True,
            )
            cartridge, _ = read_nofollow(work / "hello-color.gbc", max_bytes=32768)
        if hashlib.sha256(cartridge).hexdigest() != ROM_SHA:
            raise ValueError("Demo cartridge verification failed.")
        if paths.setup_root().resolve() != root or read_nofollow(receipt, max_bytes=1024 * 1024)[0] != data:
            return False
        _cartridge = (paths.setup_root(), cartridge)
        return True
