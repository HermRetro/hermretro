"""Connect emulated cartridges by their serial pins and infrared callbacks."""

from __future__ import annotations

import json
import struct
import subprocess
from pathlib import Path

from core import Probe, controller
from regressions import require
from v3 import cartridges


def exercise(probe: Probe, rom: Path, mode: str, *routes: str):
    keys = [controller(route) for route in routes]
    length = max(map(len, keys))
    job = subprocess.run(
        [probe.command, "--ports", mode, probe.boot, rom, str(length)],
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


def ports(probe: Probe, work: Path, toolchain: Path):
    link, printer = cartridges(work, toolchain, [("ports", ""), ("printer", "")])
    cable(probe, link)
    paper(probe, printer)
