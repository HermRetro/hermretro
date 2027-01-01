"""Connect emulated cartridges by their serial pins and infrared callbacks."""

from __future__ import annotations

import json
import os
import struct
import subprocess
from pathlib import Path

from core import Probe, controller
from regressions import ROOT, require
from v3 import cartridges


def exercise(probe: Probe, rom: Path, mode: str, *routes: str, peer: Path | None = None):
    keys = [controller(route) for route in routes]
    length = max(map(len, keys))
    job = subprocess.run(
        [probe.command, "--ports", mode, probe.boot, rom, str(length), *([peer] if peer else [])],
        input=b"".join(k.ljust(length, b"\0") for k in keys),
        capture_output=True,
        check=True,
        timeout=60,
    )
    header, data = job.stdout.split(b"\n", 1)
    stats = json.loads(header)
    require(len(data) == 8192 * len(keys) + 640 * stats["lines"], "Short accessory probe result")
    players = [data[i * 8192 : (i + 1) * 8192] for i in range(len(keys))]
    return stats, players, data[8192 * len(keys) :]


def symbols(rom: Path):
    result = {}
    for line in (rom.parent / "game.gbc.debug/game.sym").read_text().splitlines():
        if line.startswith("00:"):
            address, label = line.split()[:2]
            result[label.removeprefix("_")] = int(address[3:], 16) - 0xC000
    return result


def cable(probe: Probe, rom: Path):
    fields = symbols(rom)
    host = "-:130 a:5 -:48"
    guest = "-:120 b:5"
    cases = [
        ("pair", guest, 2),
        ("pair", "-:120 up:5", 5),
        ("damage", guest, 4),
    ]
    for mode, other, expected in cases:
        stats, pair, _ = exercise(probe, rom, mode, host, other)
        states = [p[fields["link_state"]] for p in pair]
        require(
            stats["bits"] == 48 and states == [expected, expected], f"Link states {states} expected {expected}, {stats}"
        )
        offset = fields["link_value"]
        values = [int.from_bytes(p[offset : offset + 2], "little") for p in pair]
        require(values == ([0xB6ED, 0x4291] if expected == 2 else [0, 0]), f"Link values {values}")
    stats, (sender, receiver), _ = exercise(probe, rom, "pair", "-:136 right:4 -:12 right:4 -:35", "-:120 left:5")
    seen = receiver[fields["ir_events"]]
    require(stats["pulses"] == 2 and seen == 2 and not sender[fields["ir_active"]], f"IR seen {seen}, {stats}")
    print(
        "V3 exchanged both serial values, rejected a mismatched channel and a damaged record, and counted two IR pulses."
    )


def words(memory, positions):
    return [struct.unpack_from("<h", memory, address)[0] for address in positions]


def packets(probe: Probe, rom: Path):
    fields = symbols(rom)

    def pair(join, host, bits):
        stats, result, _ = exercise(probe, rom, "pair", f"-:151 {join}:6 -:174", f"-:130 {host}:6")
        require(stats["bits"] == bits, f"Expected {bits} serial clocks, got {stats}")
        return result

    received = pair("left", "right", 528)
    for data in received:
        actual = words(data, [fields[f"w{i}"] for i in range(16)])
        require(data[fields["cable_state"]] == 2 and actual == [i * 1777 - 19722 for i in range(16)], str(actual))
    for data in pair("up", "down", 48):
        require(words(data, [fields["s0"]]) == [121], "Overlapping host fields must echo the received word")
    failed = pair("a", "down", 16)
    require([d[fields["cable_state"]] for d in failed] == [4, 5], "Packet size mismatch went undetected")
    require(words(failed[0], [fields["r0"], fields["r1"]]) == [3, 4], "A failed exchange changed the destination")
    print("V3 checked full-size packets, overlapping fields and mismatched sizes.")


def interoperable(probe: Probe, work: Path, toolchain: Path):
    subprocess.run(
        ["node", "--import", "./tests/engine/register.mjs", "tools/engine/sameboy/studio-cable.mjs", work],
        cwd=ROOT,
        env={**os.environ, "GB_STUDIO_TOOLCHAIN_ROOT": str(toolchain)},
        check=True,
        timeout=180,
    )
    native = json.loads((work / "native.json").read_text())
    reference = Path(native["rom"])
    start = native["memory"] - 0xC000
    require(0 <= start < 8192 - 10, "Missing GB Studio script memory")
    (converted,) = cartridges(work, toolchain, [("studio_cable", "")], sources={"studio_cable": work / "source.zip"})
    fields = symbols(converted)
    offsets = {
        reference: [start + n * 2 for n in range(2, 5)],
        converted: [fields[k] for k in ("rx", "ry", "returned")],
    }
    for join, host in ((converted, reference), (reference, converted), (converted, converted)):
        stats, pair, _ = exercise(probe, join, "pair", "-:284 a:7 -:122", "-:260 b:7", peer=host)
        received = [words(data, offsets[rom]) for data, rom in zip(pair, (join, host), strict=True)]
        require(
            stats["bits"] == 80 and received == [[-385, 101, 100], [16952, -470, -471]],
            f"Join={join}, host={host}: {stats} {received}",
        )
    print("V3 and GB Studio exchanged two signed fields in both directions with either game hosting.")


def paper(probe: Probe, rom: Path):
    fields = symbols(rom)
    stats, (player,), pixels = exercise(probe, rom, "print", "-:120 a:6 -:670")
    state = player[fields["print_state"]]
    status = player[fields["print_status"]]
    require(
        state == 2 and stats["prints"] == stats["done"] == 1 and stats["lines"] == 32,
        f"Print state {state} status {status}, {stats}",
    )
    dots = struct.unpack("=5120I", pixels)
    for y in range(32):
        for x in range(160):
            shade = (x // 5 + y // 3 + (x * y) % 5) % 4
            expected = (3 - shade) * 0x555555
            require(dots[y * 160 + x] == expected, f"Bad printed dot at {x},{y}")
    stats, (player,), _ = exercise(probe, rom, "print", "-:120 a:6 -:12 b:4 -:300")
    require(player[fields["print_state"]] == 6 and not stats["prints"], "Cancelled sheet reached print command")
    print("V3 printed all 5120 dots in order and stopped a second transfer before printing.")


def live_paper(probe: Probe, rom: Path):
    fields = symbols(rom)
    for key, height, feed in [("a", 144, 4), ("start", 16, 2)]:
        stats, (player,), pixels = exercise(probe, rom, "print", f"-:180 {key}:6 -:2080")
        state = player[fields["print_state"]]
        require(
            state == 2
            and stats["done"] == 1
            and stats["prints"] == 1
            and stats["lines"] == height
            and stats["feed"] == [0, feed],
            f"Live print state {state}, {stats}",
        )
        for i, (dot,) in enumerate(struct.iter_unpack("=I", pixels)):
            y, x = divmod(i, 160)
            if key == "start":
                shade = 3 - (x % 4 if y < 8 else 1)
            else:
                n = y // 8 * 20 + x // 8
                u, v = x % 8, y % 8
                if not n:
                    u, v = 7 - u, 7 - v
                lit = not (u or v) or (1 <= u <= 3 and 1 <= v <= 3 and n & (1 << (3 * (v - 1) + u - 1)))
                shade = 3 if lit else 1
            require(dot == (3 - shade) * 0x555555, f"Live print {key} at {x},{y}: {dot:#x}, shade {shade}")
    stats, (player,), _ = exercise(probe, rom, "print", "-:180 a:6 -:32 b:4 -:240")
    require(player[fields["print_state"]] == 6 and not stats["prints"], "B must cancel the held frame")
    print("V3 printed 25,600 live dots including both VRAM banks, tile flips, row cropping and inversion.")


def ports(probe: Probe, work: Path, toolchain: Path):
    link, printer, packet = cartridges(work, toolchain, [("ports", ""), ("printer", ""), ("cable", "")])
    cable(probe, link)
    packets(probe, packet)
    interoperable(probe, work, toolchain)
    paper(probe, printer)
    (view,) = cartridges(work, toolchain, [("print_view", "")])
    live_paper(probe, view)
