"""Reusable source snapshots. The shipped examples remain the canonical C files."""

from __future__ import annotations

import json
import os
import re
from dataclasses import dataclass
from pathlib import Path

from ...system import capture_staging, paths
from .. import source_files

PIECES = paths.PLUGIN_ROOT / "skills/c-game-development/templates/pieces"
LIMIT = 256 << 10
MAX_LOCAL = 128
KEY = re.compile(r"[a-z][a-z0-9_-]{0,39}")
SOURCE = re.compile(r"src/[a-zA-Z0-9_][a-zA-Z0-9_-]{0,62}\.[ch]")


@dataclass(frozen=True)
class Component:
    description: str
    use: str
    cost: str
    dependencies: tuple[str, ...] = ()


SHIPPED = {
    "input": Component(
        "Button edges and held controls",
        "input_update() after vsync(), then input_pressed or input_held",
        "3 button bytes",
    ),
    "loop": Component(
        "Title, play, pause and retry states",
        "Call game_loop() from main or edit loop.c",
        "Owns the frame loop",
        ("input",),
    ),
    "body": Component(
        "Movement, physics and tile collision",
        "body_move(&body, solid)",
        "10 bytes/body, 1/16 px units, 8 px/frame max",
    ),
    "sprites": Component(
        "Draw, flip and clip metasprites",
        "sprites_begin(first), sprites_draw(...), sprites_end()",
        "40 objects total, 10 per scanline",
    ),
    "hud": Component(
        "Window text, numbers and score", "hud_init(rows), hud_text(x,y,text)", "VRAM bank 1 tiles 0–42, BG palette 7"
    ),
    "fade": Component(
        "Palette transitions",
        "fade_colors(...), fade_in(), fade_update() per frame",
        "16 frames, owns palettes during fade",
    ),
    "scroll": Component(
        "Tilemap camera scrolling",
        "scroll_map(...), scroll_to(x,y)",
        "Up to 255 × 255 tiles, map and attributes in one bank",
    ),
    "levels": Component("Banked sample level data", "level_tile(level,x,y)", "Auto-banked ROM"),
    "far": Component("Copy banked ROM data", "far_copy(dest,bank,src,length)", "Switches banks during copy"),
    "save": Component(
        "Battery save and load",
        "save_load(&data,sizeof data), save_store(&data,sizeof data)",
        "Needs saveKiB 8, 32 or 128",
    ),
    "sound": Component("Music and audio effects", "sound_init(), sound_update() per frame", "4 sound channels"),
    "tune": Component("Example music and sound effects", "music_play(tune)", "Uses sound's channels", ("sound",)),
    "random": Component(
        "Seeded random numbers", "random_tick() until input, random_seed(), random_below(n)", "Uses GBDK random state"
    ),
}


def key(value):
    if not isinstance(value, str) or not KEY.fullmatch(value):
        raise ValueError("Use a short lowercase component name with letters, digits, _ or -.")
    return value


def names(values, *, empty=False):
    if not isinstance(values, list) or len(values) > 16 or (not empty and not values):
        raise ValueError("Supply up to 16 component names.")
    return tuple(dict.fromkeys(map(key, values)))


def filenames(values):
    if (
        not isinstance(values, list)
        or not 1 <= len(values) <= 16
        or not all(isinstance(path, str) and SOURCE.fullmatch(path) and path.lower() != "src/main.c" for path in values)
        or len(set(p.lower() for p in values)) != len(values)
    ):
        raise ValueError("Choose 1–16 distinct src/name.c or src/name.h files. Keep main.c in the game.")
    return values


def snapshot(description, files, dependencies):
    if not isinstance(description, str) or not 1 <= len(description.strip()) <= 120 or not description.isprintable():
        raise ValueError("Describe the component in 1–120 characters on one line.")
    if not isinstance(files, dict) or not all(isinstance(v, str) and "\0" not in v for v in files.values()):
        raise ValueError("Expected UTF-8 C source files.")
    filenames(list(files))
    return {"description": description.strip(), "files": files, "dependencies": list(names(dependencies, empty=True))}


def packaged(name):
    if name == "loop":
        # Keep the game's main.c and give the example its own entry point.
        source = source_files.read(PIECES / "main.c").decode()
        return {
            "src/loop.c": source.replace("void main(void)", "void game_loop(void)"),
            "src/loop.h": "void game_loop(void);\n",
        }
    return {f"src/{name}.{ext}": source_files.read(PIECES / f"{name}.{ext}").decode() for ext in ("c", "h")}


class Catalog:
    def __init__(self, local: Path | None):
        self.local = local
        self.loaded = {}

    def local_names(self):
        if self.local is None:
            return []
        try:
            with capture_staging.open_path(self.local) as folder:
                readable = os.open(".", capture_staging.READ_DIRECTORY, dir_fd=folder)
                try:
                    found = [f[:-5] for f in os.listdir(readable) if f.endswith(".json") and KEY.fullmatch(f[:-5])]
                finally:
                    os.close(readable)
        except FileNotFoundError:
            return []
        return sorted(set(found) - SHIPPED.keys())

    def get(self, name):
        key(name)
        if name not in self.loaded:
            if name in SHIPPED:
                self.loaded[name] = SHIPPED[name], packaged(name)
            else:
                if self.local is None:
                    raise ValueError(f"Unknown component {name}.")
                try:
                    data = json.loads(source_files.read(self.local / f"{name}.json", LIMIT))
                except FileNotFoundError:
                    raise ValueError(f"Unknown component {name}. Search or write your own.") from None
                if not isinstance(data, dict):
                    raise ValueError(f"Invalid local component {name}.")
                item = snapshot(**data)
                meta = Component(
                    item["description"], "Edit the copied source", "Game-specific", tuple(item["dependencies"])
                )
                self.loaded[name] = meta, item["files"]
        return self.loaded[name]

    def resolve(self, requested):
        ordered = {}
        visiting = set()

        def visit(name):
            if name in ordered:
                return
            if name in visiting or len(visiting) + len(ordered) >= 32:
                raise ValueError(f"Circular or excessive dependencies at {name}.")
            visiting.add(name)
            meta, files = self.get(name)
            for dependency in meta.dependencies:
                visit(dependency)
            visiting.remove(name)
            ordered[name] = files

        for name in requested:
            visit(name)
        return ordered

    def save(self, name, item):
        existing = self.local_names()
        if self.local is None or name in SHIPPED or name in existing:
            raise ValueError("Use a new local component name, e.g. jump-v2.")
        if len(existing) >= MAX_LOCAL:
            raise ValueError("Local library is full.")
        files = self.resolve(item["dependencies"])
        check_collisions({**files, name: item["files"]})
        data = json.dumps(item, ensure_ascii=False).encode()
        if len(data) > LIMIT:
            raise ValueError("A local component may occupy up to 256 KiB.")
        source_files.write(self.local / f"{key(name)}.json", data)


def check_collisions(items):
    owners = {}
    for name, files in items.items():
        for path in files:
            other = owners.setdefault(path.lower(), name)
            if other != name:
                raise ValueError(f"{path} belongs to both {other} and {name}.")
