"""Development-only bus probes. Supply a local SameBoy 1.0.5 source tree with its CGB boot ROM built."""

from __future__ import annotations

import json
import re
import struct
import subprocess
from dataclasses import dataclass
from itertools import pairwise
from pathlib import Path

EXCLUDED = {"cheat_search", "cheats", "debugger", "rewind", "sm83_disassembler", "symbol_hash"}
FAULTS = ("vram", "oam", "palette", "dma", "lcdOff", "sramOff")


BUTTONS = {name: 1 << bit for bit, name in enumerate(["right", "left", "up", "down", "a", "b", "select", "start"])}
MAX_FRAMES = 36000
# A new single-slot bank can need 4,103 bus writes, including the directory and markers.
MAX_WRITES = 8192


def controller(inputs: str) -> bytes:
    """Return a SameBoy key mask for each frame following the boot ROM."""
    keys = bytearray()
    for token in inputs.split():
        held, _, count = token.partition(":")
        if not re.fullmatch("[1-9][0-9]{0,4}", count) or len(keys) + int(count) > MAX_FRAMES:
            raise ValueError(f"Use inputs like '-:120 right+a:30' totalling 1–{MAX_FRAMES} frames")
        buttons = [] if held == "-" else held.lower().split("+")
        if any(name not in BUTTONS for name in buttons) or len(set(buttons)) != len(buttons):
            raise ValueError(f"Choose distinct buttons from {', '.join(BUTTONS)} or - for none")
        if {"up", "down"}.issubset(buttons) or {"left", "right"}.issubset(buttons):
            raise ValueError("Choose one direction per axis")
        keys.extend(bytes([sum(BUTTONS[name] for name in buttons)]) * int(count))
    if not keys:
        raise ValueError("Supply a sequence of buttons and frame counts")
    return bytes(keys)


@dataclass
class Run:
    stats: dict
    ram: bytes
    video: bytes
    sprites: bytes
    battery: bytes
    writes: bytes
    pixels: tuple[int, ...] = ()

    def check(self, stack: int = 0xDE00) -> None:
        if any(self.stats[key] for key in FAULTS) or self.stats["minSP"] < stack:
            raise ValueError(f"Hardware check failed: {self.stats}")
        if self.stats["minSP"] == 0xE000:
            raise ValueError("No game stack in WRAM was observed.")

    def cuts(self, initial: bytes):
        """Reconstruct each prefix of a bank-zero save transaction, from writes observed on the bus."""
        if not self.writes or len(self.writes) != 3 * self.stats["sramWrites"]:
            raise ValueError("Missing or truncated save journal")
        image = bytearray(initial)
        yield bytes(image)
        for address, value in struct.iter_unpack("<HB", self.writes):
            image[address] = value
            yield bytes(image)
        if image != self.battery:
            raise ValueError("Save journal does not match the resulting SRAM.")

    def changing_writes(self, initial: bytes) -> list[int]:
        """One-based bus positions at which dropping a byte would change the image."""
        return [i for i, (before, after) in enumerate(pairwise(self.cuts(initial)), 1) if before != after]


class Probe:
    def __init__(self, source: Path, work: Path):
        self.command = work / "probe"
        self.boot = source / "build/bin/BootROMs/cgb_boot.bin"
        if not self.boot.is_file() or self.boot.stat().st_size != 2304:
            raise ValueError(f"Build SameBoy's CGB boot ROM first ({self.boot}).")
        modules = [str(p) for p in sorted((source / "Core").glob("*.c")) if p.stem not in EXCLUDED]
        subprocess.run(
            [
                "clang",
                "-O2",
                "-std=gnu11",
                "-D_GNU_SOURCE",
                "-DGB_INTERNAL",
                f"-DHR_MAX_WRITES={MAX_WRITES}",
                '-DGB_VERSION="1.0.5"',
                '-DGB_COPYRIGHT_YEAR="2026"',
                "-DNDEBUG",
                "-D_USE_MATH_DEFINES",
                *(f"-DGB_DISABLE_{name}" for name in ("DEBUGGER", "CHEATS", "CHEAT_SEARCH", "REWIND", "TIMEKEEPING")),
                "-I",
                str(source),
                str(Path(__file__).with_name("probe.c")),
                str(Path(__file__).with_name("ports.c")),
                *modules,
                "-lm",
                "-o",
                str(self.command),
            ],
            check=True,
            timeout=120,
        )

    def run(
        self,
        rom: Path,
        keys: bytes,
        battery: bytes = b"",
        fill: int = -1,
        *,
        render: bool = False,
        bounce: bool = True,
        drop_write: int = 0,
        model: str = "cgb",
        extra_pads: tuple[bytes, ...] = (),
    ) -> Run:
        if model not in ("dmg", "mgb", "cgb", "agb", "sgb", "sgb2", "pal"):
            raise ValueError(f"Unknown Game Boy model {model}")
        boot = self.boot.with_name(("sgb" if model == "pal" else model) + "_boot.bin")
        if not boot.is_file():
            raise ValueError(f"Build SameBoy's bootroms target first ({boot})")
        if not 0 <= drop_write <= MAX_WRITES:
            raise ValueError("Choose a recorded SRAM write or zero for a normal boot")
        if len(extra_pads) > 3 or any(len(pad) != len(keys) for pad in extra_pads):
            raise ValueError("Use up to three extra controllers of the same duration")
        done = subprocess.run(
            [
                self.command,
                boot,
                rom,
                str(len(keys)),
                str(fill),
                str(int(render)),
                str(int(bounce)),
                str(drop_write),
                model,
                str(1 + len(extra_pads)),
            ],
            input=keys + b"".join(extra_pads) + battery,
            capture_output=True,
            timeout=90,
        )
        if done.returncode:
            raise RuntimeError(f"SameBoy probe exited {done.returncode}: {done.stderr[:500]!r}")
        header, data = done.stdout.split(b"\n", 1)
        stats = json.loads(header)
        end = 0xC0A0 + stats["sramBytes"]
        screen = end + min(stats["sramWrites"], MAX_WRITES) * 3
        count = 256 * 224 if model in ("sgb", "sgb2", "pal") else 160 * 144
        if len(data) != screen + (count * 4 if render else 0):
            raise ValueError("Incomplete SameBoy result")
        pixels = struct.unpack_from(f"={count}I", data, screen) if render else ()
        return Run(
            stats, data[:0x8000], data[0x8000:0xC000], data[0xC000:0xC0A0], data[0xC0A0:end], data[end:screen], pixels
        )
