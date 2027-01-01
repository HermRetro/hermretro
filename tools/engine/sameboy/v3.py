"""Check V3 SRAM recovery after interrupted, missing and damaged writes on SameBoy."""

from __future__ import annotations

import binascii
import json
import shutil
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from core import Probe, Run, controller
from regressions import ROOT, require


def cartridges(
    work: Path,
    toolchain: Path,
    recipes: list[tuple[str, str]],
    *,
    plugins: dict[str, list[str]] | None = None,
    sources: dict[str, Path] | None = None,
) -> list[Path]:
    fixtures = ROOT / "tests/engine/fixtures/v3"
    roots = []
    for game, version in recipes:
        folder = work / f"{game}{version}"
        roots.append(folder)
        shutil.copytree(ROOT / "engine/examples/v3", folder, ignore=shutil.ignore_patterns("__pycache__", "*.pyc"))
        shutil.copyfile(fixtures / f"{game}.py", folder / "assets/art/make.py")
        if sources and game in sources:
            shutil.copyfile(sources[game], folder / "assets/source.zip")
        for plugin in (plugins or {}).get(game, []):
            source = fixtures / plugin
            shutil.copytree(source, folder / "assets/plugins" / source.name)
        subprocess.run(
            [toolchain / ".local/pyboy-venv/bin/python", "-B", "assets/art/make.py", str(version)],
            cwd=folder,
            timeout=30,
            check=True,
        )
    subprocess.run(
        [
            "node",
            "--import",
            "./tests/engine/register.mjs",
            "tools/engine/sameboy/build.mjs",
            toolchain,
            "--v3",
            *roots,
        ],
        cwd=ROOT,
        timeout=180,
        check=True,
    )
    return [p / "build/game.gbc" for p in roots]


def end_of_sequence(battery: bytes, capacity: int) -> bytes:
    """Make the next transaction wrap the one-byte sequence counter."""
    result = bytearray(battery)
    for start, seq in ((12, 255), (12 + capacity, 254)):
        size = int.from_bytes(result[start + 3 : start + 5], "little")
        result[start + 2] = seq
        crc = binascii.crc_hqx(result[start + 1 : start + 5] + result[start + 7 : start + size], 0xFFFF)
        result[start + 5 : start + 7] = crc.to_bytes(2, "little")
    return bytes(result)


def missed_writes(
    probe: Probe, rom: Path, pool: ThreadPoolExecutor, initial: bytes, good: Run, exhaustive: bool
) -> int:
    """Withhold one changing write, let the game finish, then retry from a cold boot."""
    positions = good.changing_writes(initial)
    require(bool(positions), "The reference save changed no bytes")
    if not exhaustive:
        positions = sorted({positions[0], positions[len(positions) // 2], positions[-1]})

    def check(position: int) -> None:
        keys = bytes([16]) * 80
        failed = probe.run(rom, keys, initial, drop_write=position)
        failed.check()
        require(failed.ram[0xC05:0xC07] == bytes([2, 0x5A]), f"Missed write {position} went undetected")
        retry = probe.run(rom, keys, failed.battery)
        retry.check()
        # The fixture records the restored fields before attempting the next write.
        require(retry.ram[0xC00:0xC07] == good.ram[0xC00:0xC07], f"Missed write {position} lost prior state")
        require(retry.battery == good.battery, f"Retry after missed write {position} changed the result")

    list(pool.map(check, positions))
    return len(positions)


def full_slot(probe: Probe, rom: Path) -> None:
    """Exercise the last commit of a full first write and the final byte of a full second copy."""
    keys = bytes(480)
    directory, capacity = 12, 4090
    first_end = directory + capacity
    # Invalidate the target marker before writing the complete record.
    first_writes = first_end + 1
    for blank in (0, 255):
        empty = bytes([blank]) * 8192
        first = probe.run(rom, keys, empty)
        first.check()
        require(first.stats["sramWrites"] == first_writes, "Expected a 4,090-byte record plus markers and directory")
        # Reconstruct the complete bus trace, including the final commit.
        last = first.changing_writes(empty)[-1]
        require(last == first_writes and first.battery[first_end - 1] == 1, "Incomplete first record")
        partial = probe.run(rom, keys, empty, drop_write=last)
        partial.check()
        retry = probe.run(rom, keys, partial.battery)
        retry.check()
        require(retry.battery == first.battery, "Missed commit changed the first record on retry")

        second = probe.run(rom, keys, first.battery)
        second.check()
        require(second.battery[-1] == 3, "Last SRAM byte did not carry the restored counter")
        third = probe.run(rom, keys, second.battery)
        third.check()
        require(third.battery[first_end - 1] == 6, "Last SRAM byte did not survive a cold boot")
        damaged = bytearray(second.battery)
        damaged[-1] ^= 1
        repaired = probe.run(rom, keys, bytes(damaged))
        repaired.check()
        require(repaired.battery == second.battery, "Damage at the end of the bank escaped recovery")
    print("V3 filled both 4,090-byte records and recovered the missing commit and final byte on both blank patterns.")


def slot_operations(probe: Probe, rom: Path, upgrade: Path, unsupported: Path, initial: bytes) -> None:
    """Test read-only migration, then cut or withhold each marker write of a two-copy erase."""

    def press(binary: Path, button: str, image: bytes, drop: int = 0) -> Run:
        result = probe.run(binary, controller(f"{button}:90"), image, drop_write=drop)
        result.check()
        require(result.ram[0xC06] == 0x5A, f"{button} did not finish")
        return result

    for old in (initial, end_of_sequence(initial, (8192 - 12) // 6)):
        saved = press(rom, "right", old).battery
        latest = press(rom, "-", saved).ram[0xC02]
        preview = press(upgrade, "left", saved)
        require(not preview.writes and preview.battery == saved, "Reading a save field wrote SRAM")
        require(preview.ram[0xC07:0xC0A] == bytes([1, latest, latest + 10]), "Preview ran a migration or changed play")
        refused = press(unsupported, "select", saved)
        require(not refused.writes and refused.ram[0xC05] == 3, "Erased an incompatible save")
        erased = press(rom, "select", saved)
        require(erased.stats["sramWrites"] == 2 and erased.ram[0xC07] == 1, "Expected both markers retired")
        for cut, image in enumerate(erased.cuts(saved)):
            cold = press(rom, "down", image)
            expected = latest if cut < 2 else 0
            require(not cold.writes and cold.ram[0xC02] == expected, f"Stale slot at erase cut {cut}")
            require(cold.ram[0xC07:0xC09] == bytes([1, 75]), "Erasing the first slot affected a neighbor")
        for drop in (1, 2):
            failed = press(rom, "select", saved, drop)
            require(failed.ram[0xC05:0xC08] == bytes([2, 0x5A, 0]), f"Missed erase {drop} undetected")
            retry = press(rom, "select", failed.battery)
            require(retry.ram[0xC02] == latest and retry.battery == erased.battery, "Erase retry lost progress")
        empty = press(rom, "select", erased.battery)
        require(not empty.writes and empty.ram[0xC07] == 1, "Erasing twice changed an empty slot")
    print("V3 verified previews and both erase orders across power cuts, missed writes and retries.")


def journal(probe: Probe, work: Path, toolchain: Path, exhaustive: bool) -> None:
    recipes = [("journal", str(i)) for i in (1, 2, 3)]
    rom, upgrade, unsupported, maximum = cartridges(work, toolchain, [*recipes, ("full_slot", "")])
    full_slot(probe, maximum)
    index = json.loads((rom.parents[1] / "src/baked/index.json").read_text())
    layout = index["profile"]["save"]
    size, capacity = layout["recordBytes"], layout["capacity"]

    def verify(item: tuple[int, bytes, int]) -> int:
        cut, image, expected = item
        run = probe.run(rom, bytes(35), image)
        run.check()
        require(not run.writes and run.battery == image, "Read changed the battery")
        result = run.ram[0xC00:0xC07]
        target = bytes([0x57, bool(expected), expected, expected, expected + 20 if expected else 76])
        require(result[:5] == target and result[6] == 0x5A, f"Cut {cut}, expected {list(target)}, got {list(result)}")
        return 1

    total = missed = 0
    battery = bytes([255]) * 8192
    verify((0, bytes(8192), 0))
    with ThreadPoolExecutor(max_workers=4) as pool:
        for generation in range(1, 5):
            if generation == 4:
                battery = end_of_sequence(battery, capacity)
            written = probe.run(rom, bytes([16]) * 80, battery)
            written.check()
            result = written.ram[0xC00:0xC07]
            count = written.stats["sramWrites"]
            require(result[2] == generation - 1 and result[5:] == bytes([0, 0x5A]), f"Store failed: {list(result)}")
            require(count == size + 1 + (12 if generation == 1 else 0), f"Unexpected journal writes {count}")
            cases = (
                (cut, data, generation if cut == count else generation - 1)
                for cut, data in enumerate(written.cuts(battery))
                if exhaustive or cut in (0, 1, 2, 6, 11, 12, 13, count // 2, count - 1, count)
            )
            total += sum(pool.map(verify, cases))
            missed += missed_writes(probe, rom, pool, battery, written, exhaustive)
            battery = written.battery
        require(battery[12 + capacity + 2] == 0, "Generation did not wrap")
        corruptions = []
        for offset in range(size):
            broken = bytearray(battery)
            broken[12 + capacity + offset] ^= 0x80
            corruptions.append((offset, bytes(broken), 3))
        sum(pool.map(verify, corruptions))

    slot_operations(probe, rom, upgrade, unsupported, battery)
    migrated = probe.run(upgrade, bytes(40), battery)
    migrated.check()
    require(migrated.battery == battery and not migrated.writes, "Migration must wait for the next save")
    require(migrated.ram[0xC00:0xC07] == bytes([0x57, 1, 14, 4, 24, 0, 0x5A]), "Field migration or plugin state failed")
    upgraded = probe.run(upgrade, bytes([16]) * 80, battery)
    upgraded.check()
    require(upgraded.writes and upgraded.ram[0xC05] == 0, "Migrated save failed")
    older = probe.run(rom, bytes([16]) * 80, upgraded.battery)
    older.check()
    require(older.ram[0xC05] == 3 and not older.writes and upgraded.battery == older.battery, "Downgrade wrote SRAM")
    blocked = probe.run(unsupported, bytes([16]) * 80, battery)
    blocked.check()
    require(
        blocked.ram[0xC05] == 3 and not blocked.writes and battery == blocked.battery, "Unsupported upgrade wrote SRAM"
    )
    print(
        f"V3 passed {total} interrupted reboots, {missed} missed writes and retries, "
        f"{size} corruptions, sequence wrap, migration and downgrade protection."
    )
