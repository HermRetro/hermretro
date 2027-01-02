"""Pinned player files. Setup and the demo player share a verified sample build."""

from __future__ import annotations

import hashlib
import json
import os
import subprocess
import tempfile
import threading
import urllib.request
from pathlib import Path

from ..system import paths
from ..system.safe_io import atomic_write_bytes, read_nofollow

__all__ = ["WASM_SHA", "ROM_SHA", "runtime", "demo", "prepare_demo", "install_player"]
WASM_SHA = "69aa17be45fec5fde585af4f39ed850b5d64107ec094a6482f316fef2fe7c945"
ROM_SHA = "38da4ad04ae6a0fc75c536e0672bc1176b16194953167b629d6e115f742b89fa"
# An existing SDK without a setup receipt must match an official GBDK 4.5.0 host tool.
_LCC_DIGESTS = {
    "c610f19ea2c602127c1c23b45f57d15048d7600c40e194bc1b209a2145d57d01",  # darwin-arm64
    "23436e96bad3cb69a943dcf85ef8eb39fb6963a999b0632e6b0bc02e81dee335",  # linux-x64
    "3906503fe7c98edbbf66e21b2cedfa099eca1dd268c6692209d4086e21a0fb79",  # linux-arm64
}
_lock = threading.Lock()
_cartridge = None


def candidates(root: Path) -> dict[str, Path]:
    local = root / "toolchain/.local"
    return {
        "vendor": local / "vendor/gb-studio/appData/wasm/binjgb/binjgb.wasm",
        "app": local / "apps/GB Studio.app/Contents/Resources/app/appData/wasm/binjgb/binjgb.wasm",
        "cache": root / "downloads" / (WASM_SHA + "-binjgb.wasm"),
    }


def verified(root: Path) -> tuple[str | None, bytes | None]:
    """Older installs already have an identical runtime. Fresh installs verify the cache before promotion."""
    for source, file in candidates(root).items():
        try:
            body, _ = read_nofollow(file, max_bytes=98_840)
        except OSError:
            continue
        if hashlib.sha256(body).hexdigest() == WASM_SHA:
            return source, body
    return None, None


def runtime() -> bytes | None:
    return verified(paths.setup_root())[1]


def install_player():
    """A standalone player uses the same verified cache as the compiler setup."""
    if runtime() is not None:
        return
    url = (
        "https://raw.githubusercontent.com/chrismaltby/gb-studio/"
        "ccb891b2670134ba8237416772eea4ed09d34e1e/appData/wasm/binjgb/binjgb.wasm"
    )
    with urllib.request.urlopen(url, timeout=20) as response:
        body = response.read(98_841)
    if hashlib.sha256(body).hexdigest() != WASM_SHA:
        raise ValueError("Game Boy player verification failed.")
    atomic_write_bytes(candidates(paths.setup_root())["cache"], body)


def demo() -> bytes | None:
    entry = _cartridge
    return entry[1] if entry and entry[0] == paths.setup_root() else None


def _receipt(file: Path) -> bytes | None:
    try:
        return read_nofollow(file, max_bytes=1024 * 1024)[0]
    except FileNotFoundError:
        return None


def prepare_demo() -> bool:
    """Wait for a committed SDK. Keep the tiny immutable result in memory across player visits."""
    global _cartridge
    if runtime() is None:
        return False
    with _lock:
        if demo() is not None:
            return True
        cartridge = demo_build()
        if not cartridge:
            return False
        _cartridge = (paths.setup_root(), cartridge)
        return True


def demo_build() -> bytes | None:
    """Always compile on the current installation, even when the player has a cached ROM."""
    root = paths.setup_root().resolve()
    sdk = root / "toolchain/.local/gbdk"
    compiler = sdk / "bin/lcc"
    receipt = root / "receipts/gbdk.json"
    try:
        data = _receipt(receipt)
        record = json.loads(data) if data is not None else None
        if data is not None and (
            not isinstance(record, dict)
            or record.get("status") != "ready"
            or record.get("id") != "gbdk"
            or record.get("version") != "4.5.0"
            or record.get("destination") != str(sdk)
            or not isinstance(record.get("primarySha256"), str)
            or record.get("owner") != "codex-gb-studio-setup"
        ):
            return None
        body, info = read_nofollow(compiler, max_bytes=8 * 1024 * 1024)
    except FileNotFoundError:
        return None
    expected = {record.get("primarySha256")} if record else _LCC_DIGESTS
    if (
        compiler.resolve() != compiler
        or info.st_uid != os.getuid()
        or info.st_mode & 0o022
        or hashlib.sha256(body).hexdigest() not in expected
    ):
        raise ValueError("GBDK verification failed.")
    # Keep GBDK's tool paths short even on deep profile paths.
    with tempfile.TemporaryDirectory(prefix="hello-") as folder:
        work = Path(folder)
        (work / "sdk").symlink_to(sdk, target_is_directory=True)
        (work / "main.c").write_bytes((paths.PLUGIN_ROOT / "player/gb/hello-color.c").read_bytes())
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
    if paths.setup_root().resolve() != root or _receipt(receipt) != data:
        return None
    return cartridge
