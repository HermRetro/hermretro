"""Project paths accepted by studio file tools and by the script staging area."""

from __future__ import annotations

import os
import stat
from contextlib import contextmanager
from pathlib import Path

from ..game import descriptors, ownership
from ..system import capture_staging, engines, file_identity, paths
from . import source_files

__all__ = ["allowed", "draft_source", "optional_files", "project_paths", "read_route"]

PRIVATE = frozenset({".hermretro", ".git", ".hg", ".svn"})
MANAGED = frozenset({"build", "license", "game.json"})
SCRIPT_FOLDERS = frozenset({"src", "art", "scratch", "assets", "docs", "plugins"})
GBDK_HEADERS = frozenset({"gb.h", "cgb.h", "hardware.h", "metasprites.h"})


def _single_file(info: os.stat_result) -> bool:
    return stat.S_ISREG(info.st_mode) and info.st_nlink == 1


def ordinary(path: Path, *, directory=False) -> bool:
    info = path.lstat()
    return stat.S_ISDIR(info.st_mode) if directory else _single_file(info)


def _private(name: str) -> bool:
    return name.startswith(".") or name.lower() in PRIVATE


def _resource(name: str) -> bool:
    return name.lower().endswith((".gbsproj", ".gbsres"))


def _candidate(root: Path, engine: str, value: str, *, write=False, entry=False, artifact=False) -> tuple[str, ...]:
    """Check the requested name before inspecting it or walking its contents."""
    if not isinstance(value, str) or not value or "\0" in value or not root.is_absolute():
        return ()
    path = Path(value)
    if not path.is_relative_to(root) or ".." in path.parts or path == root or root.resolve() != root:
        return ()
    parts = path.relative_to(root).parts
    top = parts[0].lower()
    if any(_private(part) for part in parts):
        return ()
    # A standalone ROM can also go directly in build/. The broker reserves both game ROM names.
    output = artifact and top == "build" and len(parts) == 2 and path.suffix.lower() in (".gb", ".gbc")
    if write and ((top in MANAGED and not output) or not ownership.editable(root)):
        return ()
    studio_project = engines.of(engine).format == "gbstudio"
    if not studio_project and top in ("plugins", "project"):
        return ()
    if _resource(path.name):
        return ()
    if path.name.lower() == "gbdk.json" and (
        studio_project or entry or len(parts) != 1 or path.name not in descriptors.project_entries(root)[0]
    ):
        return ()
    return parts


def draft_file(folder: Path, value: str, *, write=False) -> bool:
    """Before a project exists the only file grant is a .c source in this chat's reserved src/."""
    if not isinstance(value, str) or any(ord(c) < 32 for c in value) or "\\" in value:
        return False
    path = Path(value)
    if path.parent != folder or path.suffix != ".c" or _private(path.name):
        return False
    root = folder.parent
    try:
        if folder.resolve() != folder or any(descriptors.project_files(p) for p in root.parents):
            return False
        if any(item != folder for item in root.iterdir()) or descriptors.project_entries(folder)[0]:
            return False
        return ordinary(path)
    except FileNotFoundError:
        return write
    except (OSError, RuntimeError):
        return False


def draft_source(folder: Path, args: dict) -> Path | None:
    """Validate the single-file recipe before converting the draft to a library game."""
    value = args.get("sourcePath")
    mode = args.get("colorMode", "dmg")
    timeout = args.get("timeoutMs", 1000)
    if (
        not isinstance(value, str)
        or len(value) > 4096
        or mode not in ("dmg", "gbc", "gbc-only")
        or type(timeout) is not int
        or not 1000 <= timeout <= 600000
        or "projectPath" in args
        or args.get("captureDebugArtifacts", False) is not False
    ):
        return None
    source = folder / value.strip()
    if not draft_file(folder, str(source)):
        return None
    rom = folder.parent / ("build/game.gb" if mode == "dmg" else "build/game.gbc")
    output = args.get("outputPath", str(rom))
    if not isinstance(output, str) or len(output) > 4096 or folder.parent / output.strip() != rom:
        return None
    return source


def project_paths(root: Path | None, engine: str, tool: str, args: dict) -> bool:
    """Discovery and single-file builds stay in this conversation's game, including deferred calls."""
    if engines.of(engine).release:
        for key in ("romPath", "recordingPath"):
            if (value := args.get(key)) is None:
                continue
            if not root or not isinstance(value, str) or value.startswith("~"):
                return False
            if not allowed(root, engine, str(root / value.strip()), directory=key == "recordingPath"):
                return False
    if tool == "project_discover" and "projectPath" in args:
        value = args["projectPath"]
        return bool(
            root
            and isinstance(value, str)
            and value.strip()
            and root / value.strip() in (root, descriptors.game_project_file(root))
        )
    if tool != "rom_build" or "sourcePath" not in args:
        return True
    source = args["sourcePath"]
    if not root or not isinstance(source, str) or not allowed(root, engine, str(root / source.strip())):
        return False
    if (root / source.strip()).suffix.lower() != ".c":
        return False
    suffix = ".gbc" if args.get("colorMode") in ("gbc", "gbc-only") else ".gb"
    output = args.get("outputPath", "build/" + Path(source.strip()).name.removesuffix(".c") + suffix)
    if not isinstance(output, str):
        return False
    path = root / output.strip()
    if path.suffix.lower() not in (".gb", ".gbc"):
        return False
    return allowed(root, engine, str(path), write=True, artifact=True)


def allowed(root: Path, engine: str, value: str, *, write=False, directory=False, entry=False, artifact=False) -> bool:
    """Reject ambiguous paths, linked entries, devices, nested games and managed writes."""
    parts = _candidate(root, engine, value, write=write, entry=entry, artifact=artifact)
    if not parts:
        return False
    here = root
    for index, part in enumerate(parts):
        here /= part
        is_dir = index < len(parts) - 1 or directory
        try:
            if not ordinary(here, directory=is_dir):
                return False
        except FileNotFoundError:
            return write
        if is_dir and descriptors.project_entries(here)[0]:
            return False
    return True


def optional_files(access) -> dict[str, list[str]]:
    """Describe only known text inputs in this game. Never offer to create a protected path."""
    if not access.root or access.workspace or access.child or not engines.of(access.engine).game_plugins:
        return {}
    files = {}
    for name in ("README.md", "play-routes.json", "docs/game/TEST-PLAN.md"):
        path = access.root / name
        try:
            if not access.writable(str(path)):
                continue
            if access.readable(str(path)):
                files.setdefault("readBeforeReplacing", []).append(name)
            else:
                path.lstat()
        except FileNotFoundError:
            files.setdefault("absentOptionalFiles", []).append(name)
        except OSError:
            continue
    return files


@contextmanager
def _search_directory(folder: Path):
    """Open a queued directory without following a link in any component."""
    with capture_staging.open_path(folder.parent) as parent:
        fd = os.open(folder.name, capture_staging.READ_DIRECTORY, dir_fd=parent)
        try:
            yield fd
        finally:
            os.close(fd)


def searchable(root: Path, engine: str, value: str, *, root_stamp: list[int] | None = None) -> bool:
    """Check ancestors for nested games, then every entry native search can reach."""
    parts = _candidate(root, engine, value)
    if not parts:
        return False
    path = root.joinpath(*parts)
    # Visit ancestors first. Only descriptor names matter outside the requested subtree.
    pending = [path, *path.parents[: len(parts) - 1]]
    files = []
    try:
        stamps = {root: root_stamp or file_identity.stamp(root.lstat())}
        while pending:
            folder = pending.pop()
            searching = folder.is_relative_to(path)
            names = []
            with _search_directory(folder) as fd, os.scandir(fd) as entries:
                stamps[folder] = file_identity.stamp(os.fstat(fd))
                for item in entries:
                    if descriptors.is_project_name(item.name):
                        return False
                    if not searching:
                        continue
                    if _private(item.name) or _resource(item.name):
                        return False
                    info = item.stat(follow_symlinks=False)
                    if stat.S_ISDIR(info.st_mode):
                        pending.append(folder / item.name)
                    elif _single_file(info):
                        names.append(item.name)
                    else:
                        return False
            if names:
                files.append((str(folder), names))
        # A hard link created elsewhere changes the file's link count without touching this directory.
        for parent, names in files:
            if not all(_single_file(os.lstat(os.path.join(parent, name))) for name in names):
                return False
        # A new descriptor or a replaced directory invalidates the earlier listing.
        return root.resolve() == root and all(file_identity.stamp(p.lstat()) == stamp for p, stamp in stamps.items())
    except OSError:
        return False


def gbdk_header(name: str) -> Path | None:
    """Resolve a public header by basename. Only the configured setup root may point to a cache."""
    if name not in GBDK_HEADERS:
        return None
    try:
        home = paths.setup_root().resolve(strict=True)
        path = home / "toolchain/.local/gbdk/include/gb" / name
        if path.resolve(strict=True) == path and ordinary(path):
            return path
    except (OSError, RuntimeError, ValueError):
        pass
    return None


def _studio_entry(value: str, *, directory=False) -> bool:
    home, local, path = paths.studio_engine(), paths.toolchain_local(), Path(value)
    if not path.is_relative_to(home) or ".." in path.parts:
        return False
    try:
        return (
            path.relative_to(home).parts[:1] in (("src",), ("include",))
            and path.resolve() == local.resolve() / path.relative_to(local)
            and ordinary(path, directory=directory)
        )
    except (OSError, ValueError):
        return False


def studio_source(value: str, *, search=False) -> bool:
    """GB Studio's own C, to read and never to write. The rest of the toolchain stays closed."""
    return _studio_entry(value) or (
        search
        and _studio_entry(value, directory=True)
        and all(
            _studio_entry(str(Path(parent, name)), directory=name in dirs)
            for parent, dirs, files in os.walk(value)
            for name in dirs + files
        )
    )


def read_route(root: Path, engine: str, value: str) -> bytes:
    """Route files are editable project inputs. Never accept external or managed paths."""
    if not isinstance(value, str) or not value.startswith("scratch/") or not value.endswith(".json"):
        raise ValueError("Expected scratch/*.json")
    path = root / value
    if not allowed(root, engine, str(path)):
        raise ValueError("Invalid route path")
    return source_files.read(path, 64 * 1024)
