"""Capture audio cues and run the isolated ROM player shared with Guided gameplay previews."""

from __future__ import annotations

import base64
import hashlib
import json
import re
import struct
import subprocess
import threading
from pathlib import Path

from ...game import build_output, cartridge, freshness, game_card
from ...system import node_discovery, paths
from ...system.safe_io import atomic_write_bytes, read_nofollow
from ...toolchain import player_runtime
from .. import plan_stages, plan_fields

RATE = 48000
CHUNK = 384 * 1024
MAX_BYTES = 61 * RATE * 2
_KEYS = {key.lower(): key for key in ("A", "B", "up", "down", "left", "right", "start", "select")}
_RENDERS = threading.BoundedSemaphore(2)


def _invalid(reason):
    return plan_stages.StageError("INVALID", reason)


def _take(value, label):
    take = value if isinstance(value, dict) else {}
    start, frames = take.get("start", 0), take.get("frames")
    if type(start) is not int or not 0 <= start <= 1800 or type(frames) is not int or not 1 <= frames <= 3600:
        raise _invalid(f"{label} needs a ROM capture with start (0–1800) and frames (1–3600).")
    buttons = take.get("buttons", "")
    if not isinstance(buttons, str) or len(buttons) > 512:
        raise _invalid(f"{label}: give up to 512 characters of button input.")
    steps = []
    for token in buttons.lower().split():
        keys, _, count = token.partition(":")
        held = [] if keys == "-" else keys.split("+")
        if not re.fullmatch("[1-9][0-9]{0,3}", count) or int(count) > 5400 or not all(k in _KEYS for k in held):
            raise _invalid(f"{label}: use button holds from boot like -:90 Start:4 -:20 Right+A:8.")
        steps.append(([_KEYS[k] for k in held], int(count)))
    return {"start": start, "samples": round(frames * 70224 * RATE / 4194304), "input": steps}


def capture(rom, takes, size):
    wasm = player_runtime.runtime()
    node = node_discovery.find_node()
    if not wasm or not node["ok"]:
        raise _invalid("The desktop emulator is unavailable. Check HermRetro setup before capturing.")
    version = tuple(int(number) for number in node["version"].split("."))
    permission = "--permission" if version >= (22, 13) else "--experimental-permission"
    instructions = json.dumps(takes).encode()
    with _RENDERS:
        result = subprocess.run(
            [
                node["path"],
                permission,
                f"--allow-fs-read={paths.PLUGIN_ROOT / 'player/web/js'}",
                "--disable-wasm-trap-handler",
                "--disallow-code-generation-from-strings",
                "--max-old-space-size=64",
                str(Path(__file__).resolve().with_name("sound_capture.cjs")),
            ],
            input=struct.pack("<I", len(instructions)) + instructions + wasm + rom,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            timeout=30,
            cwd=paths.PLUGIN_ROOT,
            env={},
        )
    if result.returncode or len(result.stdout) != size:
        raise _invalid("The emulator could not capture these examples. Check the ROM and input windows.")
    return result.stdout


def _render(rom, takes):
    return capture(rom, takes, 2 * sum(t["samples"] for t in takes))


def controls(buttons):
    return _take({"frames": 1, "buttons": buttons}, "A clip")["input"]


def _folder(root):
    folder = root / game_card.RECORD_DIR / "plan"
    if folder.resolve() != root.resolve() / game_card.RECORD_DIR / "plan":
        raise _invalid("The review folder must be inside the project.")
    return folder


def _read(root, clip):
    digest = clip.get("digest")
    if isinstance(digest, str) and re.fullmatch("[0-9a-f]{64}", digest):
        try:
            data, _ = read_nofollow(_folder(root) / (digest + ".pcm"), max_bytes=MAX_BYTES)
        except OSError:
            return None
        if hashlib.sha256(data).hexdigest() == digest and len(data) == clip["samples"] * 2:
            return data
    return None


def _rom(root):
    found = build_output.newest_rom(root) if root else None
    if not found or found[0].resolve().parent != root.resolve() / "build":
        raise _invalid("Build this game's ROM with chromatic_rom_build before reviewing sounds.")
    data, info = read_nofollow(found[0], max_bytes=cartridge.MAX_ROM_BYTES)
    if not cartridge.check_bytes(data)["ok"] or cartridge.configuration(data)["problem"]:
        raise _invalid("Check the ROM header and cartridge settings, then rebuild before reviewing sounds.")
    if freshness.sources_newer_than(root, info.st_mtime):
        raise _invalid("Rebuild the game's ROM before capturing these cues.")
    return data


def _wave(data):
    # Peak-to-peak per channel ignores the DC offset of the unsigned player samples.
    peaks = []
    for i in range(108):
        block = data[2 * (len(data) * i // 216) : 2 * (len(data) * (i + 1) // 216)]
        peaks.append(max(max(side) - min(side) for side in (block[::2], block[1::2])))
    high = max(peaks)
    return [round(100 * peak / high) for peak in peaks] if high else []


def _record(rom, pending):
    """One restricted process per review. Validate the entire batch before publishing any clip."""
    if not pending:
        return {}
    raw = _render(rom, [take for take, _, _ in pending.values()])
    offset = 0
    files = {}
    for take, clip, label in pending.values():
        end = offset + 2 * take["samples"]
        data = raw[offset:end]
        offset = end
        peaks = _wave(data)
        if not peaks:
            raise _invalid(f"{label} is silent. Check its trigger and capture window.")
        digest = hashlib.sha256(data).hexdigest()
        clip.update(digest=digest, peaks=peaks)
        files[digest] = data
    return files


def _capture(root, groups, requests, previous):
    rom = _rom(root)
    rom_hash = hashlib.sha256(rom).hexdigest()
    cache = {}
    if previous.get("audioRom") == rom_hash:
        for cues in previous.get("sounds", {}).values():
            for cue in cues:
                for mode in ("solo", "inGame"):
                    if clip := cue.get(mode):
                        cache[clip["route"]] = clip
    pending = {}
    for row, mode, take in requests:
        route = hashlib.sha256(json.dumps(take).encode()).hexdigest()
        if route in pending:
            row[mode] = pending[route][1]
        elif route in cache and _read(root, cache[route]):
            row[mode] = cache[route]
        else:
            row[mode] = {"route": route, "samples": take["samples"]}
            pending[route] = (take, row[mode], f"{row['name']} ({mode})")
    files = _record(rom, pending)
    if groups.get("music"):
        for cue in groups.get("effects", []):
            if cue.get("solo") and cue["solo"]["digest"] == cue["inGame"]["digest"]:
                raise _invalid(f"{cue['name']}: trigger the effect alone and again over its scene music.")
    if files:
        if _rom(root) != rom:
            raise _invalid("The build changed during capture. Check the cues in the new ROM.")
        folder = _folder(root)
        folder.mkdir(parents=True, exist_ok=True)
        for digest, data in files.items():
            atomic_write_bytes(folder / (digest + ".pcm"), data, create_parent=False)
    return {"sounds": groups, "audioRom": rom_hash}


def _modes(key, cue):
    if key == "music":
        return ("solo",)
    return ("solo", "inGame") if "solo" in cue else ("inGame",)


def card(args, root, previous):
    groups = {}
    requests = []
    for key in ("music", "effects"):
        raw = args.get(key, [])
        rows = plan_fields.rows(raw, 32, {"name": 40, "scene": 40}, key)
        for source, row in zip(raw, rows, strict=True):
            for mode in _modes(key, source):
                take = _take(source.get(mode), f"{row['name']} ({mode})")
                requests.append((row, mode, take))
        if rows:
            groups[key] = rows
    if not requests:
        return {"sounds": {}}
    if sum(t["samples"] for _, _, t in requests) > 300 * RATE:
        raise _invalid("Use shorter excerpts, up to five minutes of previews in total.")
    try:
        return _capture(root, groups, requests, previous)
    except (OSError, subprocess.SubprocessError) as error:
        raise _invalid("Could not capture audio. Check the build and try shorter excerpts.") from error


def chunk(bound, params):
    card = plan_stages.sound_card(bound, params.get("review"), params.get("stored"))
    kind, mode, index = params.get("kind"), params.get("mode"), params.get("index")
    offset = params.get("offset", 0)
    if kind not in ("music", "effects") or mode not in ("solo", "inGame"):
        raise _invalid("Unknown sound preview.")
    cues = card.get("sounds", {}).get(kind, [])
    if type(index) is not int or not 0 <= index < len(cues) or type(offset) is not int or offset < 0:
        raise _invalid("Unknown sound preview.")
    clip = cues[index].get(mode)
    data = _read(Path(bound["projectRoot"]), clip) if clip else None
    if not data or offset >= len(data):
        raise _invalid("Sound preview unavailable. Regenerate this cue.")
    return {"ok": True, "pcm": base64.b64encode(data[offset : offset + CHUNK]).decode("ascii")}
