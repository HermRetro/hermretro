"""An opt-in repair trial. Only the copied example and its design brief go to the chat."""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

import bench
from check import dev_toolchain
from backend.system import engines, paths
from bench import evidence as bench_evidence

TOP = Path(__file__).resolve().parents[3]
from tests.engine_fixture import ENGINE

EXAMPLES = ENGINE / "examples"
WORKSHOP = TOP / "tests/engine/fixtures/starter"

BRIEFS = {
    "gbstudio": (
        "This is a one-room movement prototype. The courier should walk around the workshop in all four "
        "directions, facing the direction of travel, and stop at the walls. Keep the room, starting position, "
        "speed and original art. Walking around the room is the full game."
    ),
    "gbdk": (
        "In this one-screen game move the blue diamond with the D-pad. Press A beside the gold diamond to "
        "turn it green and freeze movement. B resets the game. Keep the layout, colors, art and movement speed."
    ),
}


def seed_c(game: Path) -> None:
    source = game / "src/main.c"
    text = source.read_text(encoding="utf-8")
    for correct, broken in (("RGB(31,23,8)", "RGB(2,4,8)"), ("dx >= -9", "dx >= -109")):
        if text.count(correct) != 1:
            raise bench.BenchError(f"C starter changed at {correct!r}. Check the repair trial against it.")
        text = text.replace(correct, broken)
    source.write_text(text, encoding="utf-8")


def seed_workshop(game: Path) -> None:
    sprite = game / "assets/sprites/workshop_player.png.gbsres"
    body = json.loads(sprite.read_text(encoding="utf-8"))
    north = body["states"][0]["animations"][2]["frames"][0]
    if not north["tiles"]:
        raise bench.BenchError("The workshop courier has no north-facing frame.")
    north["tiles"] = []
    sprite.write_text(json.dumps(body, indent=2) + "\n", encoding="utf-8")


def prepare(folder: Path, kind: str) -> list[Path]:
    engine, kind = kind, engines.of(kind).format
    brief = BRIEFS[kind]
    game = folder.resolve() / "game"
    if kind == "gbdk":
        shutil.copytree(EXAMPLES / "c", game)
        seed_c(game)
        project = game / "gbdk.json"
    else:
        shutil.copytree(WORKSHOP, game)
        seed_workshop(game)
        project = game / "project.gbsproj"
    prompt = folder / f"repair-{engine}.txt"
    prompt.write_text(
        f"Select my existing project at {project} with chromatic_project_select. {brief} "
        "Playtest the original, find and fix any defects, then verify the result in the emulator. "
        "Record before and after each fix. Archive unbound attempts. In your reply give the inputs, frame numbers "
        "and what you saw. Work unattended. Do not use hardware, generate pictures or publish.\n",
        encoding="utf-8",
    )
    return [prompt]


def emulator() -> Path:
    setup = paths.setup_root()
    dev = dev_toolchain.DEPS_ROOT / "toolchain"
    if not os.environ.get("GB_STUDIO_SETUP_ROOT") and not os.environ.get("HERMRETRO_DEPS_ROOT") and dev.is_dir():
        setup = dev
    python = setup / "toolchain/.local/pyboy-venv/bin/python"
    if not python.is_file() or not os.access(python, os.X_OK):
        fix = "Run python tools/ci/prepare_toolchain.py first."
        if os.environ.get("GB_STUDIO_SETUP_ROOT"):
            fix = "Point GB_STUDIO_SETUP_ROOT at a working setup or unset it before running python tools/ci/prepare_toolchain.py."
        raise bench.BenchError(f"No PyBoy interpreter at {python}. {fix}")
    return python


def current_rom(game: Path) -> bytes:
    rom = bench_evidence.current_build(game)
    data = Path(rom["path"]).read_bytes()
    if hashlib.sha256(data).hexdigest() != rom["sha256"]:
        raise bench.BenchError("The ROM changed during scoring. Try again when the build finishes.")
    return data


def score(folder: Path) -> int:
    """Score the game's current compiled behavior. Discovery and a repeat with the same inputs need evidence."""
    record = bench.run_record(folder)
    kind = record.get("kind")
    name = f"repair-{engines.recorded(record)}"
    if kind not in BRIEFS or list(record.get("games", {})) != [name]:
        raise bench.BenchError(f"{folder} is not a repair trial")
    entry = record["games"][name]
    print(f"Recorded inputs and outcomes: python tools/dev bench report --run {folder}", flush=True)
    print(f"Check {folder / entry['log']} for what the agent observed.", flush=True)
    if entry["exit"] != 0:
        raise bench.BenchError("The repair chat did not finish successfully.")
    data = current_rom(folder / "game")
    print(f"ROM checks for {kind} {hashlib.sha256(data).hexdigest()}", flush=True)
    probe = Path(__file__).with_name("probe.py")
    try:
        done = subprocess.run([str(emulator()), "-I", str(probe), kind], input=data, timeout=60, check=False)
    except subprocess.TimeoutExpired as error:
        raise bench.BenchError("The repair checks timed out.") from error
    return done.returncode


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Prepare a repair trial without a model or gateway.")
    parser.add_argument("kind", choices=engines.ENGINES)
    parser.add_argument("folder", type=Path, help="a new folder for the prompt and editable game")
    args = parser.parse_args()
    args.folder.mkdir(parents=True)
    print(*prepare(args.folder, args.kind))
