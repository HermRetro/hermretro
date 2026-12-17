"""Bounded local Discover preflight. No network, project scripts, save writes or hardware."""

from __future__ import annotations

import base64
import hashlib
import struct
import subprocess
import threading
import zlib
from collections import OrderedDict
from pathlib import Path

from ...build import pipeline
from ...game import cartridge, game_card, game_id, layout
from ...hermes import host
from ...system import node_discovery, paths
from . import publish_scan

_FRAME = 160 * 144 * 4
_LOCK = threading.Lock()
_SAMPLES = OrderedDict()


def _chunk(tag, data):
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))


def _png(frame):
    header = struct.pack(">IIBBBBB", 160, 144, 8, 6, 0, 0, 0)
    pixels = b"".join(b"\x00" + frame[i : i + 640] for i in range(0, _FRAME, 640))
    image = (
        b"\x89PNG\r\n\x1a\n"
        + _chunk(b"IHDR", header)
        + _chunk(b"IDAT", zlib.compress(pixels, 2))
        + _chunk(b"IEND", b"")
    )
    return base64.b64encode(image).decode("ascii")


def _probe(data):
    runtime = node_discovery.find_node()
    if not runtime["ok"]:
        raise OSError("Node unavailable")
    version = tuple(int(number) for number in runtime["version"].split("."))
    permission = "--permission" if version >= (22, 13) else "--experimental-permission"
    script = Path(__file__).with_name("discover_probe.cjs")
    result = subprocess.run(
        [
            runtime["path"],
            permission,
            f"--allow-fs-read={paths.PLUGIN_ROOT / 'player/web/js'}",
            "--disable-wasm-trap-handler",
            "--disallow-code-generation-from-strings",
            "--max-old-space-size=64",
            str(script),
        ],
        input=data,
        capture_output=True,
        timeout=5,
        cwd=paths.PLUGIN_ROOT,
        env={},
    )
    frames = result.stdout
    if result.returncode or len(frames) % _FRAME or len(frames) > 7 * _FRAME:
        return "failed", "The emulator stopped unexpectedly. Rebuild and retry.", ()
    unique = dict.fromkeys(frames[i : i + _FRAME] for i in range(0, len(frames), _FRAME))
    images = tuple(_png(f) for f in unique if f.count(f[:4]) != 160 * 144)
    if len(images) < 2:
        return "warning", "Limited screen changes. Check playability manually.", images
    return "passed", "Sampled ten seconds of video with controller input.", images


def _sample(data, digest):
    # Cache only successful runs. Rechecking a publish never skips the on-disk checks.
    with _LOCK:
        if digest in _SAMPLES:
            return _SAMPLES[digest]
    try:
        result = _probe(data)
        if result[0] == "failed":
            result = _probe(data)
            if result[0] != "failed":
                result = ("warning", "The emulator needed a retry. Check startup manually.", result[2])
    except (OSError, subprocess.TimeoutExpired):
        return "warning", "Local emulator unavailable or timed out. Verify gameplay in review.", ()
    if result[0] != "failed":
        with _LOCK:
            _SAMPLES[digest] = result
            if len(_SAMPLES) > 8:
                _SAMPLES.popitem(last=False)
    return result


def inspect(root: Path) -> dict:
    try:
        card = game_card.load(root) or {}
        relative = layout.game_rom(root)
        if relative not in layout.GAME_ROMS or not (root / relative).is_file():
            raise FileNotFoundError()
        data, size = publish_scan.read(root, relative)
        if data is None or size > cartridge.MAX_ROM_BYTES:
            return {"ok": False, "error": "ROM exceeds 8 MiB."}
        entry = host.registry().get(game_id(root)) or {}
        current = pipeline.rom_state(root, entry.get("lastBuild"))
    except (OSError, ValueError):
        return {"ok": False, "error": "Build the game before submitting to Discover."}
    checks = []

    def add(name, status, message):
        checks.append({"name": name, "status": status, "message": message})

    digest = hashlib.sha256(data).hexdigest()
    stale = (
        current["problem"]
        or (digest != card.get("romSha256") or digest != current["sha256"])
        and "Rebuild the game after changes."
    )
    add("Current build", "failed" if stale else "passed", stale or digest[:12])
    info = cartridge.check_bytes(data)
    problems = info["problems"] + cartridge.check_name(info, relative)
    images = ()
    if problems:
        add("Cartridge", "failed", problems[0]["message"])
    else:
        config = cartridge.configuration(data)
        add("Header and checksums", "passed", f"{size // 1024} KiB")
        problem, warning = config["problem"], config["warning"]
        add(
            "Mapper and save RAM",
            "failed" if problem else "warning" if warning else "passed",
            problem or warning or config["mapper"],
        )
        if not stale and not problem:
            status, message, images = _sample(data, digest)
            add("Emulator", status, message)
    return {
        "ok": True,
        "title": card.get("title") or root.name,
        "description": card.get("description", ""),
        "checks": checks,
        "screenshots": list(images),
        "romSha256": digest,
    }
