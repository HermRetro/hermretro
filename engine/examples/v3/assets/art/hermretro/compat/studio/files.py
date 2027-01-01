"""Read GB Studio data files in memory. No extraction, project discovery outside the input or plugin execution."""

import json
import math
import re
import stat
import zipfile
import zlib
from pathlib import Path, PurePosixPath

MIB = 1 << 20
MAX_FILES = 8192
MAX_TOTAL = 64 * MIB
DATA = {".gbsproj", ".gbsres", ".png", ".wav", ".sav", ".vgm", ".vgz", ".uge", ".mod"}
CATEGORIES = ("project/", "assets/", "plugins/")


def _distinct(pairs):
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError(f"Duplicate JSON key {key!r}")
        obj[key] = value
    return obj


def _invalid(value):
    raise ValueError(f"Invalid number {value}")


def _finite(value):
    parsed = float(value)
    return parsed if math.isfinite(parsed) else _invalid(value)


def document(data, path):
    try:
        result = json.loads(
            data.decode("utf-8-sig"), object_pairs_hook=_distinct, parse_constant=_invalid, parse_float=_finite
        )
    except (ValueError, RecursionError) as exc:
        raise ValueError(f"{path}: cannot read project JSON ({exc})") from None
    if not isinstance(result, dict):
        raise ValueError(f"{path}: expected a JSON object")
    return result


def valid_path(name):
    p = PurePosixPath(name)
    return (
        bool(p.parts)
        and p.as_posix() == name
        and not p.is_absolute()
        and len(name) <= 512
        and len(p.parts) <= 16
        and ".." not in p.parts
        and not re.search(r"[:\\\x00-\x1f]", name)
    )


def _record(files, seen, name, size, read):
    if not valid_path(name) or name.casefold() in seen:
        raise ValueError(f"Invalid or duplicate archive path {name!r}")
    if len(seen) >= MAX_FILES:
        raise ValueError(f"Use at most {MAX_FILES} project files")
    seen.add(name.casefold())
    if any(part.startswith(".") or part == "__MACOSX" for part in PurePosixPath(name).parts):
        return 0
    suffix = PurePosixPath(name).suffix.lower()
    font_info = suffix == ".json" and name.startswith("assets/fonts/")
    if suffix not in DATA and not font_info:
        # Keep the names of executable extensions for preflight, never their contents.
        files[name] = None
        return 0
    if not 0 <= size <= {".png": 8, ".uge": 4, ".mod": 4}.get(suffix, 2) * MIB:
        raise ValueError(f"{name}: use smaller project resources")
    payload = read()
    if len(payload) != size:
        raise ValueError(f"{name}: project changed while reading")
    files[name] = payload
    return size


def _archive(path):
    files, seen, total = {}, set(), 0
    if not path.is_file() or path.stat().st_size > MAX_TOTAL:
        raise ValueError("Supply a GB Studio ZIP up to 64 MiB")
    try:
        with zipfile.ZipFile(path) as source:
            if len(source.infolist()) > MAX_FILES:
                raise ValueError(f"Use at most {MAX_FILES} archive entries")
            for entry in source.infolist():
                if stat.S_ISLNK(entry.external_attr >> 16) or entry.flag_bits & 1:
                    raise ValueError("Linked and encrypted project entries are unsupported")
                if not valid_path(entry.orig_filename.removesuffix("/")):
                    raise ValueError(f"Invalid archive path {entry.orig_filename!r}")
                if entry.is_dir():
                    continue
                if entry.compress_type not in (zipfile.ZIP_STORED, zipfile.ZIP_DEFLATED):
                    raise ValueError("Use a stored or deflated ZIP")
                total += _record(files, seen, entry.filename, entry.file_size, lambda entry=entry: source.read(entry))
                if total > MAX_TOTAL:
                    raise ValueError("Project data exceeds 64 MiB")
    except (OSError, zipfile.BadZipFile, NotImplementedError, zlib.error, EOFError) as exc:
        raise ValueError(f"Cannot open GB Studio archive: {exc}") from None
    return files


def _directory(root):
    files, seen, total = {}, set(), 0
    queue = [root]
    while queue:
        folder = queue.pop()
        for item in folder.iterdir():
            if item.name.startswith("."):
                continue
            name = item.relative_to(root).as_posix()
            if (
                not name.startswith(CATEGORIES)
                and name not in ("assets", "project", "plugins")
                and item.suffix != ".gbsproj"
            ):
                continue
            if item.is_symlink() or not valid_path(name):
                raise ValueError(f"{name}: linked or invalid project path")
            if item.is_dir():
                if len(seen) >= MAX_FILES:
                    raise ValueError("Too many project entries")
                seen.add(name.casefold())
                queue.append(item)
                continue
            info = item.stat()
            if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:
                raise ValueError(f"{name}: use ordinary project files")
            total += _record(files, seen, name, info.st_size, item.read_bytes)
            if total > MAX_TOTAL:
                raise ValueError("Project data exceeds 64 MiB")
    return files


def read_project(source):
    path = Path(source)
    if path.is_symlink():
        raise ValueError("Choose an ordinary GB Studio project")
    if path.suffix.lower() == ".zip":
        files = _archive(path)
    else:
        if path.suffix.lower() == ".gbsproj":
            if not path.is_file():
                raise ValueError(f"Missing {path}")
            path = path.parent
        if not path.is_dir():
            raise ValueError("Choose a .gbsproj, its folder or a ZIP")
        files = _directory(path)
    names = [p for p in files if p.lower().endswith(".gbsproj")]
    if len(names) != 1:
        raise ValueError("Supply exactly one .gbsproj and its project and assets folders")
    name = names[0]
    prefix = name[: -len(PurePosixPath(name).name)]
    subset = {
        p[len(prefix) :]: b
        for p, b in files.items()
        if p.startswith(prefix) and p[len(prefix) :].startswith(CATEGORIES)
    }
    return document(files[name], name), subset
