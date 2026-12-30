"""Reusable source snapshots. The shipped examples remain the canonical C files."""

from __future__ import annotations

import json
import os
import re
from pathlib import Path

from ...system import capture_staging, paths
from .. import source_files
from .shipped import Component, SHIPPED

PIECES = paths.PLUGIN_ROOT / "skills/c-game-development/templates/pieces"
GENERATORS = {
    "kit:lettering": ("art/gbfont.py", "art/gbatlas.py"),
    "kit:illustration": ("art/gbpaint.py",),
    "kit:sprite_sheet": ("art/gbsheet.py",),
    "kit:search_batches": ("art/gbbatch_search.py",),
    "pixel_art": ("art/gbart.py", "art/gbtiles.py", "art/gbexport.py"),
    "kit:tilemaps": ("art/gbmap.py",),
    "kit:art_preview": ("art/gbpreview.py",),
    "kit:world": ("art/gbworld.py",),
    "kit:composer": ("art/gbmusic.py",),
    "kit:asset_batch": ("art/gbbatch.py",),
}
ART_FILES = {path: name for name, files in GENERATORS.items() for path in files}
LIMIT = 256 << 10
MAX_LOCAL = 128
KEY = re.compile(r"[a-z][a-z0-9_-]{0,39}")
SOURCE = re.compile(r"src/[a-zA-Z0-9_][a-zA-Z0-9_-]{0,62}\.[ch]")


def key(value):
    if not isinstance(value, str) or (value not in SHIPPED and not KEY.fullmatch(value)):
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
    if name in GENERATORS:
        return {path: source_files.read(PIECES.parent / path).decode() for path in GENERATORS[name]}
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

    def _local(self, name):
        if self.local is None:
            raise ValueError(f"Unknown component {name}.")
        try:
            data = json.loads(source_files.read(self.local / f"{name}.json", LIMIT))
        except FileNotFoundError:
            raise ValueError(f"Unknown component {name}. Search or write your own.") from None
        if not isinstance(data, dict):
            raise ValueError(f"Invalid local component {name}.")
        item = snapshot(**data)
        meta = Component(item["description"], "Edit the copied source", "Game-specific", tuple(item["dependencies"]))
        return meta, item["files"]

    def summaries(self):
        """Search one snapshot at a time without retaining every local source file."""
        yield from SHIPPED.items()
        for name in self.local_names():
            try:
                yield name, self._local(name)[0]
            except (OSError, ValueError, TypeError, RecursionError):
                # A broken local snapshot must not hide the rest of the library.
                continue

    def get(self, name):
        key(name)
        if name not in self.loaded:
            self.loaded[name] = (SHIPPED[name], packaged(name)) if name in SHIPPED else self._local(name)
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
