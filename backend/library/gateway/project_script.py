"""Project helper scripts operate on copies. Only validated, current source files are published."""

from __future__ import annotations

import hashlib
import json
import os
import subprocess
import tempfile
from pathlib import Path

from ...build import plan_stages
from ...hermes import host
from ...hermes.tool_args import tool_error
from ...system import engines, script_runner
from ..components.catalog import ART_FILES
from .. import access, workspace, source_files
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
MAX_TOTAL = 64 << 20
MAX_FILES = 2048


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
        data = source_files.read(source)
        (work / relative).parent.mkdir(parents=True, exist_ok=True)
        (work / relative).write_bytes(data)
        before[relative] = hashlib.sha256(data).digest()
    return before


def _publish(scope, work, before, registry, profile, ids):
    changes = {}
    for relative in _files(work):
        data = source_files.read(work / relative)
        if before.get(relative) == hashlib.sha256(data).digest():
            continue
        target = scope.root / relative
        if not workspace.allowed(scope.root, scope.engine, str(target), write=True):
            raise ValueError("A script output is outside the editable project.")
        if relative in before:
            if hashlib.sha256(source_files.read(target)).digest() != before[relative]:
                raise ValueError("A source changed while the helper was running.")
        elif target.exists():
            raise ValueError("Another writer created a script output.")
        changes[target] = data
    current = _check(scope, registry, profile, ids)
    if not all(current.writable(str(path)) for path in changes):
        raise ValueError(plan_stages.KEPT)
    message = file_guard.refusal([(str(path), False) for path in changes], registry, profile, ids)
    if message:
        raise ValueError(message)
    for path, data in changes.items():
        source_files.write(path, data, before.get(path.relative_to(scope.root)))
    return [str(path.relative_to(scope.root)) for path in changes]


def _check(scope, registry, profile, ids):
    current = access.resolve(registry, profile, ids)
    if not scope.root or current != scope:
        raise ValueError("Select the current game first.")
    if message := current.refusal(NAME):
        raise ValueError(message)
    return current


def _failure(code, output, engine):
    message = output or f"Script exited with code {code}."
    hint = None
    if engines.of(engine).authoring_helpers:
        if code in (-9, 137):
            hint = (
                "Possible resource limit (20s CPU, Linux 512 MiB). Split the work into smaller batches. "
                "Return successfully to keep progress in scratch/. This run published nothing."
            )
        elif "FileNotFoundError" in output and ("gbdk.json" in output or "build/" in output):
            hint = "Only editable project folders are staged. Pass needed values via args."
        elif "BlockingIOError" in output or "multiprocessing" in output:
            hint = "Use a single process. Save intermediate results in scratch/ on successful exit."
    return tool_error(message, "SCRIPT_FAILED", hint)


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
            # A sibling art.py shadows the installed art/ namespace, even when the root comes first.
            prefer_art = (
                engines.of(scope.engine).authoring_helpers
                and scope.components
                and script.with_name("art.py") in before
                and any(Path(name) in before for name in ART_FILES)
            )
            try:
                code, output = script_runner.run(work, str(script), params, prefer_art)
            except subprocess.TimeoutExpired:
                if not engines.of(scope.engine).authoring_helpers:
                    raise
                return tool_error(
                    "Script exceeded 30s wall time. No changes kept.",
                    "SCRIPT_FAILED",
                    "Use shorter batches within 20s CPU. Save progress in scratch/ on successful exit.",
                )
            if code:
                return _failure(code, output, scope.engine)
            changed = _publish(scope, work, before, registry, profile, ids)
            return json.dumps({"ok": True, "output": output, "changed": changed})
    except (OSError, ValueError, TypeError, KeyError, subprocess.TimeoutExpired) as error:
        return tool_error(str(error), "SCRIPT_REFUSED")
