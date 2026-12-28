"""Compile and run the V2 or V3 hardware tests, or audit a supplied CGB ROM."""

from __future__ import annotations

import argparse
import json
import os
import struct
import tempfile
from pathlib import Path

from core import MAX_FRAMES, Probe, controller
from regressions import camera, crowd, display, fixtures, play, require, saves
from v3 import journal
from v3_models import models
from v3_ports import ports
from v3_showcases import showcases
from v3_video import video


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, required=True, help="SameBoy 1.0.5 with its boot ROMs built")
    parser.add_argument("--toolchain", type=Path, default=os.environ.get("GB_STUDIO_TOOLCHAIN_ROOT"))
    parser.add_argument("--rom", type=Path, help="audit this ROM instead of the regression set")
    route = parser.add_mutually_exclusive_group()
    route.add_argument("--frames", type=int, help="neutral frames after boot (default 600)")
    route.add_argument("--inputs", help="buttons and frame counts, e.g. --inputs='-:120 right+a:60'")
    parser.add_argument(
        "--all-cuts",
        action="store_true",
        help="reboot after every SRAM byte in four saves and retry each missed V3 write",
    )
    parser.add_argument(
        "--v3",
        action="store_true",
        help="test V3 games, peripherals, video timing, save recovery, migrations and plugin state",
    )
    parser.add_argument("--models", action="store_true", help="exercise the V3 dual-mode cartridge on seven models")
    args = parser.parse_args()
    if args.models and (args.v3 or args.rom or args.all_cuts):
        parser.error("Run --models separately with all SameBoy boot ROMs built")
    if args.rom and args.v3:
        parser.error("Use --v3 for the V3 fixtures or --rom for a supplied ROM")
    if not args.rom and (args.inputs is not None or args.frames is not None):
        parser.error("Use --inputs or --frames with --rom")
    if args.rom and args.all_cuts:
        parser.error("--all-cuts is only available on the save regression fixture")
    if args.frames is not None and not 1 <= args.frames <= MAX_FRAMES:
        parser.error(f"Choose 1–{MAX_FRAMES} frames")
    try:
        keys = controller(args.inputs) if args.inputs is not None else bytes(args.frames or 600)
    except ValueError as error:
        parser.error(str(error))
    if not args.rom and not args.toolchain:
        parser.error("Pass --toolchain or set GB_STUDIO_TOOLCHAIN_ROOT")
    with tempfile.TemporaryDirectory(prefix="gb-") as folder:
        work = Path(folder).resolve()
        probe = Probe(args.source.resolve(), work)
        if args.rom:
            run = probe.run(args.rom.resolve(), keys)
            print(json.dumps(run.stats))
            run.check()
            return
        if args.models:
            models(probe, work, args.toolchain.resolve())
            return
        if args.v3:
            showcases(probe, work, args.toolchain.resolve())
            ports(probe, work, args.toolchain.resolve())
            video(probe, work, args.toolchain.resolve())
            journal(probe, work, args.toolchain.resolve(), args.all_cuts)
            return
        games = fixtures(
            work,
            args.toolchain.resolve(),
            ["unsafe", "display", "compiler", "save", "world", "starter", "crowd", "camera"],
        )
        display(probe, games)
        crowd(probe, games["crowd"])
        camera(probe, games["camera"])
        play(probe, games)
        run = probe.run(games["compiler"], bytes(245))
        run.check()
        safe, wider, wrong, trials, shift, copied, lost, chosen, count, done = struct.unpack_from(
            "<10H", run.ram, 0xC00
        )
        require(done == 0x5A and trials == 4480 and count == 256, "Compiler test did not finish")
        require(not (safe or wrong or copied or chosen), f"Compiler mismatch: {run.ram[0xC00:0xC14]!r}")
        for name, actual, known in (("widen", wider, 128), ("shift", shift, 255), ("parameter", lost, 128)):
            require(actual in (known, 0), f"Unexpected change in {name}: {actual} differences")
        print(
            f"Safe forms passed {count} byte cases and {trials} velocities. Known failures out of {count}: "
            f"cast {wider}, shifted field {shift}, overwritten parameter {lost}."
        )
        saves(probe, games["save"], args.all_cuts)


if __name__ == "__main__":
    main()
