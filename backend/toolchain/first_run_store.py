"""Shared by the gateway and broker. The directory lock orders admission across processes. A passive read takes no
lock and creates nothing. The file lives outside downloaded tools, so removing those preserves completion history.
"""

from __future__ import annotations

import fcntl
import hashlib
import json
import os
import re
import secrets
from contextlib import contextmanager
from pathlib import Path

from ..system import file_identity, paths, safe_io
from . import player_runtime

__all__ = [
    "FirstRunError",
    "build_ready",
    "deletion_stamp",
    "fingerprint",
    "incarnation",
    "locked",
    "names",
    "needs_repair",
    "new",
    "provider_decision",
    "read",
    "required",
    "save",
    "tool_identity",
]


def record_path() -> Path:
    return paths.hermretro_home() / "first-run" / "record.json"


class FirstRunError(ValueError):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def fingerprint(value) -> str:
    return hashlib.sha256(json.dumps(value, sort_keys=True).encode()).hexdigest()


def read() -> dict | None:
    try:
        record = json.loads(record_path().read_text(encoding="utf-8"))
    except FileNotFoundError:
        return None
    if not (
        isinstance(record, dict)
        and record.get("version") == 1
        and isinstance(record.get("session"), str)
        and re.fullmatch("[0-9a-f]{32}", record["session"])
        and isinstance(record.get("operation"), str)
        and re.fullmatch("[0-9a-f]{16}", record["operation"])
        and type(record.get("admitted")) is bool
        and type(record.get("completed")) is bool
        and all(key in record for key in ("origin", "profile", "deletion", "verified"))
        and all(
            isinstance(record.get(key), str) and Path(record[key]).is_absolute()
            for key in ("profile_path", "deletion_path")
        )
        and record.get("provider_decision") in ("pending", "legacy", "skipped", "imported", "empty", "selected")
        and record.get("image_decision") in (None, "pending", "skipped", "set")
    ):
        raise FirstRunError("STATE_UNAVAILABLE", "The first-run record could not be read.")
    # Older installs could be interrupted in the provider or image settings.
    # Keep the ownership distinction for legacy profiles. Never replay a transfer.
    if record.get("image_decision") == "pending":
        record["image_decision"] = "skipped"
    selected = record.pop("guided_model_selected", False)
    if "provider_before" in record:
        record["provider_decision"] = record.pop("provider_before")
    elif selected is True and record["provider_decision"] == "skipped":
        record["provider_decision"] = "selected"
    for field in (
        "provider_import",
        "provider_visit",
        "last_stage",
        "provider_finish",
        "provider_salt",
        "provider_request",
        "provider_request_visit",
        "connections",
        "selected_providers",
    ):
        record.pop(field, None)
    return record


@contextmanager
def locked():
    directory = record_path().parent
    directory.mkdir(mode=0o700, parents=True, exist_ok=True)
    fd = os.open(directory, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        fcntl.flock(fd, fcntl.LOCK_EX)
        yield
    finally:
        os.close(fd)


def save(record: dict) -> None:
    # A gateway still running the previous release validates this field before discovering the new
    # studio. It knows the import was skipped, but not the guided model choice.
    if record.get("provider_decision") == "selected":
        record = {**record, "provider_decision": "skipped", "guided_model_selected": True}
    safe_io.atomic_write_json(record_path(), record, indent=None, create_parent=False, prefix=".record-")


def new(profile_path: Path, snapshot: str, *, legacy: bool) -> dict:
    return {
        "version": 1,
        "session": secrets.token_hex(16),
        "profile_path": str(profile_path),
        "origin": snapshot,
        "operation": secrets.token_hex(8),
        "admitted": False,
        "provider_decision": "legacy" if legacy else "pending",
        "image_decision": None if legacy else "skipped",
        "verified": None,
        "completed": False,
    }


def required(session: str) -> dict:
    current = read()
    if not current or current["session"] != session:
        raise FirstRunError("SETUP_CHANGED", "Setup changed. Read its current status.")
    return current


def provider_decision(record: dict) -> str:
    decision = record.get("provider_before", record["provider_decision"])
    if decision == "pending" and record["completed"] and "provider_visit" not in record:
        return "skipped"
    return decision


def incarnation(path: Path) -> list[int] | None:
    try:
        return file_identity.inode(path.lstat())
    except FileNotFoundError:
        return None


def deletion_stamp(path: Path) -> list[int] | None:
    try:
        return file_identity.stamp(path.lstat())
    except FileNotFoundError:
        return None


def names(record: dict, target: Path, deletion_path: Path | None = None) -> bool:
    deletion_path = Path(record["deletion_path"]) if deletion_path is None else deletion_path
    return file_identity.same(record["profile"], incarnation(target)) and file_identity.same(
        record["deletion"], deletion_stamp(deletion_path)
    )


def tool_identity(*, build_only=False, checked=None) -> dict:
    """During a probe, verify the player. Passive reads only stat the previously verified source."""
    root = paths.setup_root().resolve()
    players = player_runtime.candidates(root)
    source = checked.get("player") if checked is not None else player_runtime.verified(root)[0]
    local = root / "toolchain" / ".local"
    receipts = ("cli", "gbdk") if build_only else ("cli", "emulator", "gbdk", "uv")
    artifacts = [
        *(root / "receipts" / f"{name}.json" for name in receipts),
        local / "vendor/gb-studio/out/cli/gb-studio-cli.js",
        *(
            local / "vendor/gb-studio" / name
            for name in (
                "out/cli/buildWorker.js",
                "out/cli/quickjs.cjs",
                "out/cli/hash-wasm.cjs",
                "appData/music/template.uge",
                "appData/engine/gbvm/lib/gbt_player.lib",
                "appData/engine/gbvm/lib/hUGEDriver.lib",
            )
        ),
        players["vendor"],
        local / "gbdk/bin/lcc",
        local / "gbdk/include/gbdk/version.h",
    ]
    if source in ("app", "cache"):
        artifacts.append(players[source])
    stamps = [deletion_stamp(path) for path in artifacts]
    if not build_only:
        venv = local / "pyboy-venv"
        python = venv / "bin/python"
        stamps.extend(
            deletion_stamp(path) for path in (python, venv / "pyvenv.cfg", venv / ".codex-setup-emulator.json")
        )
        # A Hermes update can remove or replace the base behind an unchanged venv link.
        try:
            stamps.append(file_identity.stamp(python.stat()))
        except OSError:
            stamps.append(None)
    return {
        "engine": paths.ENGINE_IDENTITY,
        "root": str(root),
        "directory": incarnation(root),
        "artifacts": stamps,
        "player": source,
    }


def build_ready(record: dict) -> bool:
    checked = record.get("build_verified")
    return isinstance(checked, dict) and _same_tools(checked, tool_identity(build_only=True, checked=checked))


def needs_repair(record: dict) -> bool:
    if record.get("without_gb"):
        return False
    return record.get("repair_needed", False) or (
        record["verified"] is not None
        and not _same_tools(record["verified"], tool_identity(checked=record["verified"]))
    )


def _same_tools(checked: dict, now: dict) -> bool:
    def stable(tools):
        return {
            **tools,
            "directory": file_identity.without_device(tools.get("directory")),
            "artifacts": [file_identity.without_device(stamp) for stamp in tools.get("artifacts") or []],
        }

    return stable(checked) == stable(now)


@contextmanager
def admission(session: str, operation: str):
    """The broker holds this only through the durable claim and worker admission."""
    with locked():
        record = required(session)
        target = Path(record["profile_path"])
        if (
            operation != record.get("operation")
            or record.get("choose_engines")
            or record.get("without_gb")
            or (record["verified"] is not None and not needs_repair(record))
            or not names(record, target)
        ):
            raise FirstRunError("SETUP_CHANGED", "The installation changed. Read its current status.")
        yield record
