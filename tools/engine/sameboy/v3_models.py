"""Observe the receiver's actual palettes, regions and border on a shared cartridge."""

from itertools import pairwise
from pathlib import Path

from core import Probe, Run, controller
from regressions import fixtures, require
from v3 import cartridges
from v3_ports import symbols

HANDHELDS = {"dmg": 1, "mgb": 1, "cgb": 2, "agb": 3}
BASE = [32767, 22197, 10570, 0]
RED = [32767, 31, 2126, 6]
GREEN = [32767, 992, 320, 64]
BLUE = [32767, 31744, 10240, 2048]


def region(x: int, y: int, action: int) -> int:
    if action == 3:
        if not (4 <= x <= 11 and 5 <= y <= 10):
            return 3
        return 2 if x in (4, 11) or y in (5, 10) else 1
    if action == 2:
        return int(1 <= x <= 2 and 3 <= y <= 4)
    if x == 19 and y == 17:
        return 3
    if (4 <= x <= 5 and 2 <= y <= 4) or (action == 1 and 1 <= x <= 4 and y < 2):
        return 2
    return int(1 <= x <= 18 and y <= 2)


def screen(run: Run, model: str, action: int):
    stats = run.stats
    commands = [17, 17, 23, 19, 19, 20, 23, 0, 1, 4, 4]
    commands += [[], [4], [0, 1, 4], [0, 1, 4], [1]][action]
    packets = stats["packets"]
    require([p[1] for p in packets] == commands, f"{model}: incomplete SGB transfer {packets}")
    for (start, command), (end, _) in pairwise(packets):
        require(end - start >= (6 if command in (19, 20) else 4), f"{model}: short interval {packets}")
    groups = {
        2: (BLUE, BASE, BASE),
        3: (GREEN, RED, BLUE),
        4: (RED, GREEN, GREEN),
    }.get(action, (RED, GREEN, BLUE))
    colors = BASE + [value for row in groups for value in row]
    require(stats["mask"] == 0 and stats["palettes"] == colors, f"{model}: mask or palette {stats}")
    for y in range(18):
        for x in range(20):
            expected = region(x, y, action)
            require(int(stats["regions"][20 * y + x]) == expected, f"{model}: area at {x},{y} after {action}")
            if expected:
                rgb = {31: 0xFF0000, 992: 0x00FF00, 31744: 0x0000FF}[groups[expected - 1][1]]
                actual = run.pixels[256 * (44 + y * 8) + 52 + x * 8]
                require(actual == rgb, f"{model}: panel ({x},{y}) expected {rgb:06X}, saw {actual:06X}")
    for y in range(224):
        for x in range(256):
            if 48 <= x < 208 and 40 <= y < 184:
                continue
            color = 0x0000FF if y >= 208 else 0xFF0000
            if 8 <= y < 48:
                if y % 8 == 0:
                    color = 0xFFFF00 if x % 8 == 0 else 0x00FF00 if x % 8 == 7 else 0xFF0000
                else:
                    bit = (32 * (y // 8) + x // 8) & (128 >> (x % 8))
                    color = 0xFF0000 if bit else 0x00FF00
            actual = run.pixels[y * 256 + x]
            if actual != color:
                raise ValueError(f"{model}: border ({x},{y}) expected {color:06X}, saw {actual:06X}")


def controllers(probe: Probe, work: Path, toolchain: Path):
    pair, group = cartridges(work, toolchain, [("controllers", "2"), ("controllers", "4")])
    for count, rom in ((2, pair), (4, group)):
        fields = symbols(rom)
        for model in ("sgb", "pal", "sgb2", "dmg", "cgb"):
            active = 1 if model in HANDHELDS else count
            for release in (False, True):
                suffix = " -:14" if release else ""
                inputs = [controller(f"-:230 {key}:24{suffix}") for key in ("a", "left", "b", "down")[:count]]
                extra = () if active == 1 else tuple(inputs[1:])
                run = probe.run(rom, inputs[0], bounce=False, render=True, model=model, extra_pads=extra)
                run.check()
                seen = {key: run.ram[fields[key]] for key in ("pads", "vm_pad")}
                require(seen["pads"] == active, f"{model}: expected {active} pads, got {seen}")
                require(seen["vm_pad"] == (2 if active > 1 and not release else 0), f"{model}: GBVM {seen}")
                for i, mask in enumerate((16, 2, 32, 8)[:count], 1):
                    wanted = mask if i <= active else 0
                    state = [run.ram[fields[f"{name}{i}"]] for name in ("live", "seen", "lifted", "taps")]
                    expected = [0 if release else wanted, wanted, wanted if release else 0, int(i <= active)]
                    require(state == expected, f"{model}: controller {i}/{count} expected {expected}, got {state}")
        print(f"SGB {count} pads: independent down, held, up, GBVM and handheld fallback passed.")


def models(probe: Probe, work: Path, toolchain: Path):
    controllers(probe, work, toolchain)
    (rom,) = cartridges(work, toolchain, [("supergb", "")])
    fields = symbols(rom)
    for model, device in {**HANDHELDS, "sgb": 4, "pal": 4, "sgb2": 4}.items():
        for action, key in enumerate(["-", "a", "b", "select", "start"]):
            route = controller(f"-:420 {key}:8 -:72")
            run = probe.run(rom, route, bounce=False, render=True, model=model)
            run.check()
            require(run.ram[fields["device"]] == device, f"{model}: wrong hardware detection")
            require(run.ram[fields["seen"]] == action, f"{model}: button {key} failed")
            if model not in HANDHELDS:
                screen(run, model, action)
        print(f"{model}: detected, booted, palette, region and style actions complete")
    unsafe = fixtures(work, toolchain, ["unsafe"])["unsafe"]
    for model in ("sgb", "cgb", "dmg"):
        control = probe.run(unsafe, bytes(50), model=model, render=True)
        require(control.stats["lcdOff"] > 0, f"{model}: missed a shutdown on line 32")
    print("V3 verified dual-mode fallbacks, two SGB tile banks, timing, colors, border and LCD controls.")
