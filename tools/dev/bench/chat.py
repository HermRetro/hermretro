"""How each chat of a bench run starts: the command and the folder it starts in."""

from __future__ import annotations

import subprocess
import uuid
from pathlib import Path

import local_hermes as hermes
from backend import library
from backend.system import paths
from bench.sessions import BenchError

REASONING = "high"
# The studio profile's working folder when its terminal.cwd names none (backend/setup/profile/studio_profile.py): a studio chat
# starts there, so Hermes reads no project's guide into its system prompt, as it would in a checkout.
WORKSPACE = "workspace"


def command(prompt: Path, profile: str, session: str | None = None) -> list[str]:
    args = ["hermes", "-p", profile, "chat", "--query-file", str(prompt), "--oneshot", "-Q", "--reasoning", REASONING]
    if session:
        args.extend(["--resume", session])
    return args


def repair_session(profile: str, cwd: Path, folder: Path, engine: str) -> str:
    """Bind the seeded game on the running gateway before the one-shot client submits anything."""
    try:
        game = library.Registry(paths.library_dir()).upsert(str(folder / "game"), engine=engine)
        if not game:
            raise BenchError("Could not register the seeded repair project.")
        created = hermes.gateway_rpc(
            profile,
            "session.create",
            {"request_id": uuid.uuid4().hex, "source": "oneshot", "reasoning": REASONING, "cwd": str(cwd)},
        )
        stored = created.get("stored_session_id")
        if not isinstance(stored, str) or not stored:
            raise BenchError("The gateway did not create a repair session.")
        bound = hermes.plugin_rpc(profile, "build", {"action": "bind", "game": game["id"], "stored": stored})
        if bound.get("game") != game["id"] or (bound.get("session") or {}).get("storedId") != stored:
            raise BenchError("The gateway did not confirm the repair session's game.")
        return stored
    except (library.BindingError, hermes.GatewayError) as error:
        raise BenchError(str(error)) from error


def workspace(profile: str, home: Path, checkout: Path | None) -> tuple[Path, str | None]:
    """Never inside the checkout, whose guide Hermes would put in every chat's system prompt."""
    asked = subprocess.run(
        ["hermes", "-p", profile, "config", "get", "terminal.cwd"], capture_output=True, text=True, check=False
    )
    configured = Path(asked.stdout.strip()).expanduser() if asked.returncode == 0 and asked.stdout.strip() else None
    fallback = home / WORKSPACE
    if configured is None or not configured.is_absolute():
        return fallback, f"terminal.cwd is not set, so the chats start in {fallback}"
    if not configured.is_dir():
        return fallback, f"terminal.cwd {configured} is not a folder, so the chats start in {fallback}"
    if checkout and (
        configured.resolve().is_relative_to(checkout.resolve())
        or repository(configured) in {repository(checkout)} - {None}
    ):
        return (
            fallback,
            f"terminal.cwd {configured} is inside a checkout of hermretro, so the chats start in {fallback}",
        )
    return configured, None


def repository(folder: Path) -> Path | None:
    asked = subprocess.run(
        ["git", "-C", str(folder), "rev-parse", "--path-format=absolute", "--git-common-dir"],
        capture_output=True,
        text=True,
        check=False,
    )
    return Path(asked.stdout.strip()).resolve() if asked.returncode == 0 and asked.stdout.strip() else None
