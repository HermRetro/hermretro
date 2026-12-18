"""Bounded local Discover preflight. No network, project scripts, save writes or hardware."""

from __future__ import annotations

import base64
import hashlib
import os
import stat
import struct
import subprocess
import threading
import zlib
from collections import OrderedDict
from concurrent.futures import Future
from pathlib import Path

from ...toolchain import player_runtime
from ...build import pipeline
from ...game import cartridge, game_card, game_id, layout, shelf_reads
from ...hermes import host
from ...system import node_discovery, paths

_FRAME = 160 * 144 * 4
_LOCK = threading.Lock()
_SAMPLES = OrderedDict()
_PENDING = {}
_PROBES = threading.BoundedSemaphore(2)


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
    wasm = player_runtime.runtime()
    if wasm is None:
        return "unavailable", "Local emulator unavailable. Verify gameplay in review.", ()
    runtime = node_discovery.find_node()
    if not runtime["ok"]:
        raise OSError("Node unavailable")
    version = tuple(int(number) for number in runtime["version"].split("."))
    permission = "--permission" if version >= (22, 13) else "--experimental-permission"
    script = Path(__file__).resolve().with_name("discover_probe.cjs")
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
        input=b"HRP1" + wasm + data,
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
        timeout=5,
        cwd=paths.PLUGIN_ROOT,
        env={},
    )
    frames = result.stdout
    if result.returncode == 3:
        return "failed", "The emulator encountered an invalid instruction. Check the build.", ()
    if result.returncode or len(frames) % _FRAME or len(frames) > 7 * _FRAME:
        return "unavailable", "Local emulator unavailable. Verify gameplay in review.", ()
    # Consecutive changes are counted by the probe. Keep the picker free of repeated frames.
    unique = dict.fromkeys(frames[i : i + _FRAME] for i in range(0, len(frames), _FRAME))
    images = tuple(map(_png, unique))
    if len(frames) < 3 * _FRAME:
        return "warning", "Limited screen changes. Check playability manually.", images
    return "passed", "Sampled ten seconds of video with controller input.", images


def _run(data, digest):
    try:
        with _PROBES:
            result = _probe(data)
            if result[0] in ("failed", "unavailable"):
                first = result[0]
                result = _probe(data)
                if result[0] == "unavailable" or (result[0] == "failed" and first != "failed"):
                    return "warning", "Local check inconclusive. Verify gameplay in review.", ()
                if result[0] != "failed":
                    result = ("warning", "The emulator needed a retry. Check startup manually.", result[2])
    except (OSError, subprocess.TimeoutExpired):
        return "warning", "Local emulator unavailable or timed out. Verify gameplay in review.", ()
    # A temporary failure must be retryable on the next check.
    if result[0] != "failed":
        with _LOCK:
            _SAMPLES[digest] = result
            if len(_SAMPLES) > 8:
                _SAMPLES.popitem(last=False)
    return result


def _sample(data, digest):
    """Share one run (including its retry) per ROM. Never wait with the cache locked."""
    with _LOCK:
        if digest in _SAMPLES:
            _SAMPLES.move_to_end(digest)
            return _SAMPLES[digest], True
        owner = digest not in _PENDING
        if owner:
            _PENDING[digest] = Future()
        future = _PENDING[digest]
    if not owner:
        return future.result(), False
    try:
        result = _run(data, digest)
        future.set_result(result)
        return result, False
    except BaseException as error:
        future.set_exception(error)
        raise
    finally:
        with _LOCK:
            del _PENDING[digest]


def _entry_problem(data):
    """Match Discover's validation/rom.py. Stop at any stateful or ambiguous instruction."""
    pc = 0x100
    seen = set()
    while 0 <= pc < 0x4000:
        if pc in seen:
            return "ROM loops at startup before initializing the game."
        seen.add(pc)
        op = data[pc]
        if pc == 0x150 and op in (0, 255) and not (data[:0x100].strip(b"\0\xff") or data[pc:].strip(b"\0\xff")):
            return "Missing program after the cartridge header."
        if op in (0x00, 0xF3):  # NOP, DI
            pc += 1
        elif op == 0xC3 and pc + 2 < 0x4000:  # JP nn
            pc = struct.unpack_from("<H", data, pc + 1)[0]
        elif op == 0x18 and pc + 1 < 0x4000:  # JR e
            pc += 2 + struct.unpack_from("b", data, pc + 1)[0]
        elif op in (0xD3, 0xDB, 0xDD, 0xE3, 0xE4, 0xEB, 0xEC, 0xED, 0xF4, 0xFC, 0xFD):
            return "Invalid instruction at cartridge startup."
        else:
            break
    return None


def _read_rom(root, relative):
    """Open a canonical build without following links or waiting on a replaced pipe."""
    if relative not in layout.GAME_ROMS:
        raise FileNotFoundError
    directory = os.open(root / "build", os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        fd = os.open(Path(relative).name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=directory)
    finally:
        os.close(directory)
    with os.fdopen(fd, "rb") as stream:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:
            raise OSError("Expected a single regular ROM file")
        if info.st_size > cartridge.MAX_ROM_BYTES:
            return None, None
        data = stream.read(info.st_size + 1)
        stamp = shelf_reads.stamp(info)
        if len(data) != info.st_size or shelf_reads.stamp(os.fstat(fd)) != stamp:
            raise OSError("ROM changed while reading")
        return data, stamp


def _build_problem(root, relative, stamp, digest, card):
    if (root / "build").is_symlink() or shelf_reads.stamp((root / relative).lstat()) != stamp:
        return "The game changed. Run the Discover checks again."
    if digest != card.get("romSha256"):
        return "Rebuild the game after changes."
    entry = host.registry().get(game_id(root)) or {}
    current = pipeline.rom_state(root, entry.get("lastBuild"))
    if current["problem"]:
        return current["problem"]
    if digest != current["sha256"] or current["path"] != str(root / relative):
        return "Rebuild the game after changes."
    return None


def inspect(root: Path) -> dict:
    try:
        card = game_card.load(root)
        relative = layout.game_rom(root)
        data, stamp = _read_rom(root, relative)
        if data is None:
            return {"ok": False, "error": "ROM exceeds 8 MiB."}
        digest = hashlib.sha256(data).hexdigest()
        stale = _build_problem(root, relative, stamp, digest, card)
    except (OSError, ValueError):
        return {"ok": False, "error": "Build the game before submitting to Discover."}
    checks = []

    def add(name, status, message):
        checks.append({"name": name, "status": status, "message": message})

    add("Current build", "failed" if stale else "passed", stale or digest[:12])
    info = cartridge.check_bytes(data)
    problems = info["problems"] + cartridge.check_name(info, relative)
    images = ()
    if problems:
        add("Cartridge", "failed", problems[0]["message"])
    else:
        config = cartridge.configuration(data)
        add("Header and checksums", "passed", f"{len(data) // 1024} KiB")
        problem, warning = config["problem"], config["warning"]
        add(
            "Mapper and save RAM",
            "failed" if problem else "warning" if warning else "passed",
            problem or warning or config["mapper"],
        )
        if not problem and (startup := _entry_problem(data)):
            add("Startup", "failed", startup)
        elif not stale and not problem:
            (status, message, images), cached = _sample(data, digest)
            if not cached:
                # A build, edit or swap can finish while this request waits for the emulator.
                try:
                    stale = _build_problem(root, relative, stamp, digest, game_card.load(root))
                except (OSError, ValueError):
                    stale = "The game changed. Run the Discover checks again."
                if stale:
                    return {"ok": False, "error": stale}
            add("Emulator", status, message)
    return {
        "ok": True,
        "title": card.get("title") or root.name,
        "description": card.get("description", ""),
        "checks": checks,
        "screenshots": list(images),
        "romSha256": digest,
    }
