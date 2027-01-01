"""Local exports never consult Git, an account or the network."""

from __future__ import annotations

import ctypes
import errno
import hashlib
import os
from contextlib import nullcontext
import sys
import tempfile
import zipfile
from pathlib import Path

from ...game import game_card, release
from ...library.gateway import JobError
from . import package, pocket_export, publish_copy, publish_game, reviews, web_export


def _promote(src: Path, dest: Path):
    # Both paths are on the same volume. Exclusivity must also hold for empty directories.
    libc = ctypes.CDLL(None, use_errno=True)
    if sys.platform == "darwin":
        result = libc.renamex_np(os.fsencode(src), os.fsencode(dest), 4)  # RENAME_EXCL
    else:
        result = libc.renameat2(-100, os.fsencode(src), -100, os.fsencode(dest), 1)  # RENAME_NOREPLACE
    if result:
        error = ctypes.get_errno()
        raise OSError(error, os.strerror(error), dest)


def _write(copy, manifest, target, zipped, job):
    with tempfile.TemporaryDirectory(prefix=".hermretro-export-", dir=target.parent) as temp:
        stage = Path(temp) / target.name
        total = sum(item["size"] for item in manifest)
        done = 0
        if job:
            job.packing(done, total)
        if not zipped:
            stage.mkdir()
        with zipfile.ZipFile(stage, "x", zipfile.ZIP_DEFLATED) if zipped else nullcontext() as archive:
            for item in manifest:
                name = item["path"]
                if job:
                    job.checkpoint()
                if not archive:
                    (stage / name).parent.mkdir(parents=True, exist_ok=True)
                digest = hashlib.sha256()
                with (
                    (copy / name).open("rb") as source,
                    archive.open(name, "w") if archive else (stage / name).open("xb") as output,
                ):
                    while data := source.read(256 * 1024):
                        output.write(data)
                        digest.update(data)
                        done += len(data)
                        if job:
                            job.packing(done, total)
                if digest.hexdigest() != item["sha256"]:
                    raise JobError("REVIEW_CHANGED", "The export changed. Review it again.")
        if job:
            job.commit("saving")
        try:
            _promote(stage, target)
        except FileExistsError as error:
            raise JobError("EXISTS", "That name is taken. Choose another name.") from error


def _save(copy, manifest, target, zipped, job, *, create_downloads):
    # Both a tool call and a Desktop job can lose the volume after review. Do not
    # put the OS exception (which can contain a private path) in a chat or toast.
    try:
        if create_downloads:
            if job:
                job.checkpoint()
            target.parent.mkdir()
        _write(copy, manifest, target, zipped, job)
    except OSError as error:
        if error.errno in (errno.ENOSPC, errno.EDQUOT):
            message = "Not enough space. Free up space or choose another folder."
        elif error.errno in (errno.EACCES, errno.EPERM, errno.EROFS):
            message = "Choose a writable export folder."
        elif error.errno in (errno.ENOENT, errno.ENOTDIR):
            message = "Export folder unavailable. Choose another folder."
        else:
            message = "Export interrupted. Check the destination before retrying."
        raise JobError("IO_ERROR", message) from error


def _available(folder, name, fmt):
    stem = name[:-4] if fmt == "zip" and name.lower().endswith(".zip") else name
    for n in range(2, 102):
        candidate = f"{stem}-{n}"
        if len(candidate.encode()) > 240:
            break
        if not os.path.lexists(folder / (candidate + (".zip" if fmt == "zip" else ""))):
            return candidate
    return None


def _destination(root: Path, value) -> Path:
    if not isinstance(value, str) or not value.isprintable():
        raise JobError("BAD_PARAMS", "Choose an absolute destination folder.")
    try:
        folder = Path(value).expanduser()
        if not folder.is_absolute():
            raise JobError("BAD_PARAMS", "Choose an absolute destination folder.")
        folder = folder.resolve()
    except (OSError, RuntimeError, ValueError) as error:
        raise JobError("BAD_PARAMS", "Choose an accessible destination folder.") from error
    new_downloads = folder == Path.home() / "Downloads" and not os.path.lexists(folder)
    if folder.is_relative_to(root.resolve()) or not (new_downloads or folder.is_dir()):
        raise JobError("BAD_PARAMS", "Choose an existing folder outside the game.")
    return folder


def _validate_name(name):
    if (
        not isinstance(name, str)
        or not name.isprintable()
        or not name
        or name != name.strip()
        or name.startswith(".")
        or "/" in name
        or "\\" in name
        or len(name.encode()) > 240
    ):
        raise JobError("BAD_PARAMS", "Use a short file name without slashes or surrounding spaces.")


def export(root, game, options, scope, review=None, job=None):
    mode = options.get("mode", "source")
    fmt = options.get("format", "folder")
    if mode not in ("source", "game", "web", "pocket") or fmt not in ("folder", "zip"):
        raise JobError("BAD_PARAMS", "Choose source, game, web or pocket and folder or zip.")
    folder = _destination(root, options.get("destination", str(Path.home() / "Downloads")))
    name = options.get("name")
    if "name" in options:
        _validate_name(name)
    with publish_game._game_lock(root), publish_copy.staging(root) as work:
        copy = work / "game"
        checkpoint = job.checkpoint if job else None
        entry = publish_game._entry(game)
        ready = package.prepare(root, copy, entry, mode == "source", checkpoint=checkpoint)
        card = game_card.load(copy)
        slug = publish_game.suggested_repo("game", str(card.get("title") or ""), root).split("/")[1].lower()
        version = release.first_version(card)
        if mode == "web":
            output = work / "web"
            web_export.prepare(
                root, entry.get("lastBuild"), copy, output, ready, str(card.get("title") or slug), checkpoint
            )
            copy = output
        elif mode == "pocket":
            pocket_export.stage(root, copy, ready)
        suffix = f"-{mode}" if mode in ("web", "pocket") else ""
        name = name or f"{slug}-{version}{suffix}"
        target = folder / (name + ".zip" if fmt == "zip" and not name.lower().endswith(".zip") else name)
        conflict = os.path.lexists(target)
        if conflict:
            ready["problems"].append(package.finding("EXISTS", name, "That name is taken. Choose another name."))
        summary = {
            "destination": str(folder),
            "name": name,
            "path": str(target),
            "version": version,
            "mode": mode,
            "format": fmt,
            "files": len(ready["manifest"]),
            "rom": ready["rom"] if mode != "web" else None,
            **({"entryPoint": "index.html"} if mode == "web" and ready["manifest"] else {}),
        }
        try:
            stamp = folder.stat()
        except OSError as error:
            if error.errno != errno.ENOENT or folder != Path.home() / "Downloads":
                raise JobError("IO_ERROR", "Export folder unavailable. Choose another folder.") from error
            stamp = None
        value = [ready, summary, (stamp.st_dev, stamp.st_ino) if stamp else None]
        if review:
            review.verify(value)
            _save(copy, ready["manifest"], target, fmt == "zip", job, create_downloads=stamp is None)
            return {"ok": True, **summary}
        answer = {
            "ok": not ready["problems"],
            **summary,
            "webSupported": True,
            "manifest": ready["manifest"],
            "warnings": ready["warnings"],
            "blocking": ready["problems"],
        }
        if conflict:
            answer["availableName"] = _available(folder, name, fmt)
        if answer["ok"]:
            chosen = {"mode": mode, "format": fmt, "destination": str(folder), "name": name}
            answer["review"] = reviews.issue(scope, chosen, summary, value)
        return answer
