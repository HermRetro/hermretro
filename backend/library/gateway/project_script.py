"""Project helper scripts operate on copies. Only validated, current source files are published."""

from __future__ import annotations

import hashlib
import json
import os
import secrets
import stat
import subprocess
import tempfile
from pathlib import Path

from ...build import plan_stages
from ...hermes import host
from ...hermes.tool_args import tool_error
from ...system import capture_staging, safe_io, script_runner
from .. import access, workspace
from . import file_guard

NAME = "chromatic_project_script"
SCHEMA = {
    "name": NAME,
    "description": (
        "Run an offline Python helper from scratch/ or art/ in this game's copy. "
        "Use project-relative paths. New and changed source and artwork files return to the game. "
        "Deletions, managed files and changes from failed scripts are discarded."
    ),
    "parameters": {
        "type": "object",
        "additionalProperties": False,
        "required": ["script"],
        "properties": {
            "script": {"type": "string", "description": "Project-relative .py file under scratch/ or art/."},
            "args": {"type": "array", "items": {"type": "string"}, "maxItems": 32},
        },
    },
}
MAX_FILE = 16 << 20
MAX_TOTAL = 64 << 20
MAX_FILES = 2048


def _read(path: Path) -> bytes:
    with capture_staging.open_path(path.parent) as folder:
        return _read_at(folder, path.name)


def _read_at(folder, name):
    flags = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK
    with os.fdopen(os.open(name, flags, dir_fd=folder), "rb") as stream:
        info = os.fstat(stream.fileno())
        if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1 or info.st_size > MAX_FILE:
            raise ValueError("A project script needs ordinary files of at most 16 MiB.")
        data = stream.read(MAX_FILE + 1)
        if len(data) > MAX_FILE:
            raise ValueError("A project file grew during the copy.")
        return data


def _files(base: Path):
    size = count = 0
    for folder in sorted(workspace.SCRIPT_FOLDERS):
        start = base / folder
        if not start.exists():
            continue
        if not workspace.ordinary(start, directory=True):
            raise ValueError("Linked source folders cannot be staged.")
        for parent, dirs, files in os.walk(start):
            for name in dirs:
                if not workspace.ordinary(Path(parent, name), directory=True):
                    raise ValueError("Linked folders are not allowed.")
            for name in files:
                path = Path(parent, name)
                if not workspace.ordinary(path):
                    raise ValueError("Only single-link files are allowed.")
                count += 1
                size += path.stat().st_size
                if size > MAX_TOTAL or count > MAX_FILES:
                    raise ValueError("Script workspace exceeds 64 MiB or 2048 files.")
                yield path.relative_to(base)


def _stage(scope, work: Path) -> dict:
    before = {}
    for relative in _files(scope.root):
        source = scope.root / relative
        if not workspace.allowed(scope.root, scope.engine, str(source)):
            continue
        data = _read(source)
        (work / relative).parent.mkdir(parents=True, exist_ok=True)
        (work / relative).write_bytes(data)
        before[relative] = hashlib.sha256(data).digest()
    return before


def _write(path, data, original):
    """Pin every parent before making a sibling. A new file can never replace a concurrent edit."""
    with capture_staging.open_path(path.parent, create=True) as folder:
        temporary = ".script-" + secrets.token_hex(16)
        fd = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600, dir_fd=folder)
        try:
            with os.fdopen(fd, "wb") as stream:
                stream.write(data)
            if original is None:
                safe_io.rename_unoccupied(temporary, path.name, source_dir=folder, target_dir=folder)
            else:
                if hashlib.sha256(_read_at(folder, path.name)).digest() != original:
                    raise ValueError("A source changed while the helper was running.")
                os.replace(temporary, path.name, src_dir_fd=folder, dst_dir_fd=folder)
        finally:
            capture_staging.unlink(folder, temporary)


def _publish(scope, work, before, registry, profile, ids):
    changes = {}
    for relative in _files(work):
        data = _read(work / relative)
        if before.get(relative) == hashlib.sha256(data).digest():
            continue
        target = scope.root / relative
        if not workspace.allowed(scope.root, scope.engine, str(target), write=True):
            raise ValueError("A script output is outside the editable project.")
        if relative in before:
            if hashlib.sha256(_read(target)).digest() != before[relative]:
                raise ValueError("A source changed while the helper was running.")
        elif target.exists():
            raise ValueError("Another writer created a script output.")
        changes[target] = data
    _check(scope, registry, profile, ids)
    message = file_guard.refusal([(str(path), False) for path in changes], registry, profile, ids)
    if message:
        raise ValueError(message)
    for path, data in changes.items():
        _write(path, data, before.get(path.relative_to(scope.root)))
    return [str(path.relative_to(scope.root)) for path in changes]


def _check(scope, registry, profile, ids):
    if not scope.root or access.resolve(registry, profile, ids) != scope:
        raise ValueError("Select the current game first.")
    _, bound = registry.binding_for(profile, ids)
    if message := plan_stages.refusal(plan_stages.own(bound, profile), NAME):
        raise ValueError(message)


def handle(args, session_id=None, conversation_id=None, **_kwargs):
    try:
        if host.is_child(session_id):
            raise ValueError("Only the parent game chat can run a helper.")
        ids = [value for value in (conversation_id, session_id) if value]
        registry, profile = host.registry(), host.profile_identity()
        scope = access.resolve(registry, profile, ids)
        _check(scope, registry, profile, ids)
        script = Path(args["script"])
        params = args.get("args", [])
        if (
            not script.parts
            or script.parts[0] not in ("scratch", "art")
            or ".." in script.parts
            or script.suffix != ".py"
            or not isinstance(params, list)
            or len(params) > 32
            or not all(isinstance(arg, str) for arg in params)
        ):
            raise ValueError("Use a relative .py file under scratch/ or art/ and a list of strings.")
        with tempfile.TemporaryDirectory(prefix="hermretro-script-") as directory:
            work = Path(directory).resolve(strict=True)
            before = _stage(scope, work)
            if script not in before:
                raise ValueError("The script is not an editable file in this project.")
            code, output = script_runner.run(work, str(script), params)
            if code:
                return tool_error(output or f"Script exited with code {code}.", "SCRIPT_FAILED")
            changed = _publish(scope, work, before, registry, profile, ids)
            return json.dumps({"ok": True, "output": output, "changed": changed})
    except (OSError, ValueError, TypeError, KeyError, subprocess.TimeoutExpired) as error:
        return tool_error(str(error), "SCRIPT_REFUSED")
