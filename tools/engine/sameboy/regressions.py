"""Black-box checks against the executable built by the production C builder."""

from __future__ import annotations

import binascii
import json
import re
import shutil
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from core import FAULTS, Probe, Run

ROOT = Path(__file__).resolve().parents[3]
TEMPLATE = ROOT / "engine/examples/v2"
FIXTURES = ROOT / "tests/engine/fixtures/v2"


def require(ok: bool, message: str) -> None:
    if not ok:
        raise ValueError(message)


def fixtures(work: Path, toolchain: Path, names: list[str]) -> dict[str, Path]:
    games = {}
    for name in names:
        project = work / name
        src = project / "src"
        if name in {"display", "world", "starter", "crowd", "camera"}:
            shutil.copytree(TEMPLATE, project, ignore=shutil.ignore_patterns("__pycache__", "*.pyc"))
        else:
            src.mkdir(parents=True)
            shutil.copyfile(TEMPLATE / "gbdk.json", project / "gbdk.json")
            if name == "save":
                for file in ("save.c", "save.h"):
                    shutil.copyfile(TEMPLATE / "src" / file, src / file)
        if name != "starter":
            shutil.copyfile(FIXTURES / f"{name}.c", src / "main.c")
        games[name] = project / "build/game.gbc"
    subprocess.run(
        [
            "node",
            "--import",
            "./tests/engine/register.mjs",
            "tools/engine/sameboy/build.mjs",
            toolchain,
            *(rom.parents[1] for rom in games.values()),
        ],
        cwd=ROOT,
        timeout=240,
        check=True,
    )
    return games


def display(probe: Probe, games: dict[str, Path]) -> None:
    control = probe.run(games["unsafe"], bytes(40))
    require(all(control.stats[key] for key in FAULTS), f"Bad control: {control.stats}")
    for fill in (0, 255, -1):
        for key, upper in ((0, 119), (32, 120)):
            run = probe.run(games["display"], bytes([key]) * 270, fill=fill)
            run.check()
            require(run.ram[0xC00] == 0x5A, "Display test did not finish")
            for address, expected in ((0, upper), (17 * 32, 120)):
                require(run.video[0x1800 + address] == expected, f"Stale tile at {address}")
                require(run.video[0x3800 + address] == expected & 7, f"Stale attributes at {address}")
            sprites = bytes([25, 16, 6, 0, 47, 53, 8, 0xA1, 31, 45, 10, 0xC1, 65, 60, 8, 0, 49, 68, 10, 0x60, 0])
            require(run.sprites[: len(sprites)] == sprites, "Sprite clipping, flips or overflow")
            require(run.video[0x2100] == 120, "Starved tile upload")
    print("Display passed with zero, set and randomized initial RAM. Unsafe control detected.")


def crowd(probe: Probe, game: Path) -> None:
    """Eight moving actors and four markers fill 40 slots and ten sprites per occupied scanline."""
    expected = bytearray()
    for i in range(8):
        x = 40 + (48 if i % 2 else 0)
        for part in range(4):
            offset = 3 - part if i % 2 else part
            expected.extend((32 + i // 2 * 32, x + 8 * offset, 2 + part * 2, part | ((i & 3) << 5)))
    for y in range(32, 129, 32):
        expected.extend((y, 144, 10, 128, y, 152, 12, 129))
    for fill in (0, 255, -1):
        run = probe.run(game, bytes(300), fill=fill)
        run.check()
        require(run.ram[0xBF0] == 0x5A, "The full sprite and transfer test did not finish")
        missed = int.from_bytes(run.ram[0xBF2:0xBF4], "little")
        require(not missed, f"Missed {missed} VBlanks during the 64-tick crowd scene")
        require(run.sprites == expected, "Flipped sprites or OAM limit failed")
        require(run.video[:1024] == bytes([0x3C]) * 1024, "Incomplete 64-block transfer")
        for i in range(4):
            start = 0x2000 + 256 * i
            require(run.video[start : start + 256] == bytes([0x60 + i]) * 256, f"Incomplete transfer {i}")
    print("Crowd passed 64 ticks at full OAM with no missed blanks, then four queued transfers.")


def camera(probe: Probe, game: Path) -> None:
    """Check both hardware maps after the last jump, including wrapped rows and attributes."""
    for fill in (0, 255, -1):
        run = probe.run(game, bytes(1200), fill=fill)
        run.check()
        step, row, column = run.ram[0xC00:0xC03]
        require(step == 0x5A, f"Camera stopped at step {step}, row {row}, column {column}")
        require(run.ram[0xC04:0xC06] == bytes(2), "Six-block camera jump missed a VBlank")
        for y in range(16):
            for x in range(16):
                at = y * 64 + x * 2
                pixels = bytes(((x ^ y) + i) & 3 for i in range(4))
                for bank, expected in ((0x1800, pixels), (0x3800, pixels[::-1])):
                    actual = bytes(run.video[bank + at + i] for i in (0, 1, 32, 33))
                    require(actual == expected, f"Wrong map block at {x}, {y} in {bank:#x}")
    print("Camera passed overlapping jumps, edge changes and both map limits.")


def expect(rom: Path, run: Run, **values: int | range) -> None:
    run.check()
    debug = rom.parent / f"{rom.name}.debug"
    types = json.loads((debug / "build.json").read_text()).get("types", {})
    symbols = (debug / "game.noi").read_text()
    offsets = {name: int(addr, 16) - 0xC000 for name, addr in re.findall(r"^DEF _(\w+) 0x([\dA-Fa-f]+)", symbols, re.M)}
    for name, expected in values.items():
        offset = offsets[name]
        field = types.get(name, {})
        # Some hand-written V2 fixture declarations have no type information.
        width = field.get("size", 2 if name in {"cam_x", "cam_y", "x", "y", "late"} else 1)
        require(width in (1, 2) and 0 <= offset <= 0x1000 - width, f"{name} is not a scalar in fixed WRAM")
        signed = field.get("type") in ("i8", "i16")
        actual = int.from_bytes(run.ram[offset : offset + width], "little", signed=signed)
        ok = actual in expected if isinstance(expected, range) else actual == expected
        require(ok, f"{rom.parents[1].name}: expected {name}={expected}, got {actual}")


def play(probe: Probe, games: dict[str, Path]) -> None:
    world = games["world"]
    expect(world, probe.run(world, bytes(300)), step=9, cam_x=1744, cam_y=368)
    run = probe.run(world, (bytes([16, 16]) + bytes(14)) * 40)
    expect(world, run, step=0x5A, cam_x=1744, cam_y=368)
    for bank in (0x1800, 0x3800):
        require(run.video[bank + 30 * 32 + 12] == 2, "Stale corner after jumping across the map")
    print("Motion, map edits, scrolling, camera jump, window, dialogue, menu, music layers, pause and SFX passed.")

    starter = games["starter"]
    idle = bytes(110)
    right, rising, falling = b"\x01", b"\x05", b"\x09"
    expect(starter, probe.run(starter, idle), x=24, stars=0, trips=0)
    expect(starter, probe.run(starter, idle + right * 100), x=124, cam_x=52, stars=1)
    route = right * 65 + rising * 12 + right * 52 + falling * 25 + right * 45 + rising * 12 + right * 60
    expect(starter, probe.run(starter, idle + bytes([16])), boost=7, x=28)
    expect(starter, probe.run(starter, idle + bytes([16]) * 2), boost=6, x=32)
    finish = probe.run(starter, idle + route[:-25])
    expect(starter, finish, trips=1, stars=15)
    require(finish.sprites[8:24:4] == bytes([21]) * 4, "Missing star on the completed trip")
    expect(starter, probe.run(starter, idle + route + bytes(24)), trips=1, stars=0, cam_x=160)
    back = right * 32 + bytes([2]) * 45
    expect(starter, probe.run(starter, idle + route + back), trips=1, stars=8, late=0)
    loop = (bytes([17, 1]) + right * 30 + bytes([2]) * 32) * 40
    expect(starter, probe.run(starter, bytes(120) + loop), late=0)
    print("Starter passed idle, first pickup, scrolling, a full trip and two music loops with boosts.")


def renumber(battery: bytes, sequence: int) -> bytes:
    """Keep a valid pair and move the newer record to sequence 255."""
    result = bytearray(battery)
    for start, number in ((0, sequence), (512, sequence - 1)):
        result[start + 3] = number
        crc = binascii.crc_hqx(result[start + 1 : start + 6] + result[start + 8 : start + 512], 0xFFFF)
        result[start + 6 : start + 8] = crc.to_bytes(2, "little")
    return bytes(result)


def saves(probe: Probe, rom: Path, exhaustive: bool) -> None:
    def reboot(item: tuple[int, bytes, int]) -> None:
        cut, image, expected = item
        run = probe.run(rom, bytes(64), image)
        run.check()
        result = run.ram[0xC00:0xC03]
        require(not run.writes and run.battery == image, "A read modified SRAM")
        require(result == bytes([0x5A, expected, expected]), f"Cut {cut}, expected {expected}, got {list(result)}")

    battery = bytes([255]) * 8192
    reboot((0, bytes(8192), 0))
    total = 0
    with ThreadPoolExecutor(max_workers=4) as pool:
        for generation in range(1, 5):
            if generation == 4:
                battery = renumber(battery, 255)
            written = probe.run(rom, bytes([16]) * 110, battery)
            written.check()
            require(written.ram[0xC00:0xC03] == bytes([0x5A, generation - 1, generation]), "Save not completed")
            count = written.stats["sramWrites"]
            require(count == 513, f"Expected invalidation, header, payload, checksum, commit. Saw {count} writes.")
            cases = (
                (cut, data, generation if cut == count else generation - 1)
                for cut, data in enumerate(written.cuts(battery))
                if exhaustive or cut in {0, 1, 2, 6, 251, 510, 511, 512, 513}
            )
            total += sum(1 for _ in pool.map(reboot, cases))
            battery = written.battery
    require(battery[515] == 0, "Sequence did not wrap")
    for offset in (0, 1, 2, 3, 4, 5, 6, 7, 8, 256, 511):
        broken = bytearray(battery)
        broken[512 + offset] ^= 0x80
        reboot((offset, bytes(broken), 3))
    print(f"Save passed {total} power-cut reboots, including a reused slot and sequence wrap, and 11 corruptions.")
