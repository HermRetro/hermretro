from __future__ import annotations

import json
import os
import stat
from functools import lru_cache
from pathlib import Path

from . import engine_tree, paths


def bundled_tools() -> list[dict]:
    """The legacy toolset is optional in a studio with no bundled runtime."""
    try:
        return json.loads(paths.PINNED_TOOLS.read_text())["tools"]
    except FileNotFoundError:
        if paths.ENGINE_ROOT.exists():
            raise
        return []


def verify_engine() -> dict:
    return _verified(paths.ENGINE_ROOT, paths.ENGINE_ROOT.is_dir())


@lru_cache(maxsize=4)
def _verified(root: Path, present: bool) -> dict:
    return check_bundled_engine()


verify_engine.cache_clear = _verified.cache_clear


def check_bundled_engine() -> dict:
    """The packed vendor archives and the Linux capture builds may be absent: that is the distributable form."""
    if not (paths.ENGINE_ROOT / "scripts" / "start-mcp.mjs").is_file():
        return {"present": False, "identity": None, "verified": False, "detail": "Bundled engine is missing."}
    try:
        problems = engine_tree.compare_tree(
            paths.ENGINE_ROOT,
            {e["path"]: e["sha256"] for e in loaded_entries()},
            optional=frozenset(paths.VENDOR_ARCHIVES + paths.CAPTURE_FFMPEG),
        )
        return {
            "present": True,
            "identity": paths.engine_identity(),
            "verified": not problems,
            "detail": engine_tree.describe_problems(problems),
            "vendor_archives_bundled": all((paths.ENGINE_ROOT / rel).is_file() for rel in paths.VENDOR_ARCHIVES),
        }
    except (OSError, ValueError, KeyError, TypeError) as error:
        return {"present": True, "identity": None, "verified": False, "detail": f"Could not verify: {error}"}


def runtime_file(relative: str) -> bool:
    """The server already contains the source modules. These browser scripts and data are read from disk."""
    if relative.startswith("src/"):
        return (
            relative.startswith(("src/web-annotations/", "src/device-capture/"))
            or relative == "src/events/gb-studio-events.json"
        )
    return relative not in paths.VENDOR_ARCHIVES


@lru_cache(maxsize=4)
def _loaded_entries_cached(
    manifest_path: str, stamp: tuple[int, int, int, int, int], expected_identity: str | None
) -> tuple[dict, ...]:
    manifest = json.loads(Path(manifest_path).read_text())
    if paths._identity(manifest) != expected_identity:
        raise ValueError("the engine changed since this process loaded it")
    if engine_tree.manifest_digest(manifest["entries"]) != manifest["aggregate_sha256"]:
        raise ValueError("the engine's manifest entries do not match its digest")
    return tuple(manifest["entries"])


def _manifest_stamp(path: Path) -> tuple[int, int, int, int, int]:
    info = path.stat()
    return info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns


def loaded_entries() -> list[dict]:
    path = paths.ENGINE_MANIFEST
    return list(_loaded_entries_cached(str(path), _manifest_stamp(path), paths.ENGINE_IDENTITY))


def staged_engine_problems(stage: Path) -> list[str]:
    """Only an exact copy of the runtime this process loaded can be published or started."""
    if stage.is_symlink():
        return ["the runtime directory is a link"]
    entries = loaded_entries()
    return engine_tree.compare_tree(
        stage,
        {e["path"]: e["sha256"] for e in entries if runtime_file(e["path"])},
        optional=frozenset(paths.CAPTURE_FFMPEG),
        engine_folder=False,
        executable=engine_tree.executable(entries),
    )


def _tree_stamp(root: Path) -> tuple | None:
    try:
        top = root.lstat()
    except OSError:
        return None
    if stat.S_ISLNK(top.st_mode) or not stat.S_ISDIR(top.st_mode):
        return None
    stamps: list[tuple] = [("", top.st_dev, top.st_ino, top.st_mode, top.st_mtime_ns, top.st_ctime_ns)]
    stack: list[tuple[str, str]] = [("", str(root))]
    try:
        while stack:
            prefix, current = stack.pop()
            with os.scandir(current) as entries:
                for entry in entries:
                    rel = f"{prefix}/{entry.name}" if prefix else entry.name
                    info = entry.stat(follow_symlinks=False)
                    if stat.S_ISDIR(info.st_mode):
                        stamps.append((rel, info.st_dev, info.st_ino, info.st_mode, info.st_mtime_ns, info.st_ctime_ns))
                        stack.append((rel, entry.path))
                    else:
                        stamps.append(
                            (
                                rel,
                                info.st_dev,
                                info.st_ino,
                                info.st_mode,
                                info.st_nlink,
                                info.st_size,
                                info.st_mtime_ns,
                                info.st_ctime_ns,
                            )
                        )
    except OSError:
        return None
    stamps.sort(key=lambda item: item[0])
    return tuple(stamps)


@lru_cache(maxsize=4)
def _verify_prepared_cached(
    prepared_path: str,
    tree_stamp: tuple,
    manifest_path: str,
    manifest_stamp: tuple[int, int, int, int, int],
    expected_identity: str | None,
) -> tuple[bool, str]:
    problems = staged_engine_problems(Path(prepared_path))
    return not problems, engine_tree.describe_problems(problems)


def verify_prepared_engine() -> dict:
    prepared = paths.PREPARED_ENGINE
    if not prepared.is_dir():
        return {"present": False, "verified": False, "detail": ""}
    try:
        tree = _tree_stamp(prepared)
        if tree is None:
            problems = staged_engine_problems(prepared)
            return {"present": True, "verified": not problems, "detail": engine_tree.describe_problems(problems)}
        verified, detail = _verify_prepared_cached(
            str(prepared),
            tree,
            str(paths.ENGINE_MANIFEST),
            _manifest_stamp(paths.ENGINE_MANIFEST),
            paths.ENGINE_IDENTITY,
        )
        return {"present": True, "verified": verified, "detail": detail}
    except (OSError, ValueError, KeyError, TypeError) as error:
        return {"present": True, "verified": False, "detail": str(error)}


def select_engine() -> dict:
    prepared = verify_prepared_engine()
    if prepared["verified"]:
        return {"root": paths.PREPARED_ENGINE, "prepared": True, "check": {"verified": True}}
    return {"root": paths.ENGINE_ROOT, "prepared": False, "check": verify_engine()}
