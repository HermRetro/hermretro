"""Public Hermes SDK services and profile-scoped CLI operations."""

from __future__ import annotations

import functools
import importlib
import json
import os
import re
import threading
from pathlib import Path

from ..system import locks, safe_io
from . import gateway_client, profile_config, routes
from .profile_config import ConfigWriterUnavailable as ConfigWriterUnavailable
from .api_chats import (  # noqa: F401 - re-exported
    ChatDeleteError,
    ChatStoreError,
    all_session_ids,
    chat_footprints,
    chat_usage,
    delete_chat as _delete_with_cli,
    lineage_tool_messages,
    listed_chat_count,
    root_chat_ids,
    run_profile_command,
    session_lookup as _lookup_local,
)

USED = (
    ("hermes_sdk", "Plugin"),
    ("hermes_sdk", "ToolParams"),
    ("hermes_sdk", "ToolCall"),
    ("hermes_sdk.services", "is_default_soul"),
    ("hermes_sdk.middleware", "tool_execution"),
    ("hermes_sdk.middleware", "tool_request"),
    ("hermes_sdk.middleware", "llm_request"),
    ("hermes_sdk.middleware", "BlockRequest"),
)


def _lacking(names) -> list[str]:
    gone = []
    for module, attribute in names:
        try:
            functools.reduce(getattr, attribute.split("."), importlib.import_module(module))
        except Exception:  # a module that fails to import is as good as missing
            gone.append(f"{module}.{attribute}")
    return gone


def missing() -> list[str]:
    return _lacking(USED)


# Hermes loads one package namespace per serving home. Setup runs before callbacks.
# Cleanup from a previous activation must never clear the replacement.
_services = None


def attach(ctx):
    global _services
    services = ctx.services

    def clear():
        global _services
        if _services is services:
            _services = None

    ctx.on_cleanup(clear)
    _services = services


def plugin_data_dir(plugin_id: str) -> Path:
    if _services is None or plugin_id != "hermretro":
        raise RuntimeError("HermRetro storage is unavailable.")
    return _services.data_dir


def session_lookup(
    profile_home: Path, title_ids: set[str], check_ids: set[str]
) -> tuple[dict[str, str], set[str] | None]:
    """Read exact IDs on the serving profile. Unknown availability must never orphan a game."""
    ids = title_ids | check_ids
    if not ids:
        return {}, set()
    try:
        database = profile_home / "state.db"
        if database.is_symlink() or not database.is_file():
            return {}, None if check_ids else set()
        services = _services
        # Older SDKs lack get(). A full shelf needs one snapshot instead of
        # an unbounded number of round trips through the isolated plugin host.
        if len(ids) > 8 or services is None or services.profile_home.resolve() != profile_home.resolve():
            return _lookup_local(profile_home, title_ids, check_ids)
        get = getattr(services.sessions, "get", None)
        if not callable(get):
            return _lookup_local(profile_home, title_ids, check_ids)
        titles, existing = {}, set()
        for identifier in sorted(ids):
            row = get(identifier)
            if row is None:
                continue
            if row.session_id != identifier:
                return {}, None if check_ids else set()
            if identifier in title_ids and row.title:
                titles[identifier] = row.title
            if identifier in check_ids:
                existing.add(identifier)
        return titles, existing
    except Exception:
        return {}, None if check_ids else set()


def delete_chat(profile_home: Path, session_id: str) -> None:
    """The SDK acts on the serving profile only. Never retry an ambiguous delete."""
    if (profile_home / "state.db").is_symlink():
        raise ChatDeleteError("Cannot verify the Hermes session database.")
    services = _services
    if services is None or services.profile_home.resolve() != profile_home.resolve():
        _delete_with_cli(profile_home, session_id)
        return
    try:
        removed = services.sessions.delete(session_id)
    except Exception as error:
        raise ChatDeleteError(str(error)) from error
    if not isinstance(removed, (list, tuple)) or session_id not in removed:
        raise ChatDeleteError("Hermes did not confirm deletion of the selected session.")


def tool_results_take_images() -> bool:
    try:
        return _services.media.accepts_images() is True
    except Exception:
        return False


def _profile_root() -> Path:
    """Resolve the process root separately from the SDK's serving profile."""
    native = Path.home() / (".hermes" + os.environ.get("HERMES_DATA_DIR_SUFFIX", ""))
    raw = os.environ.get("HERMES_HOME", "").strip()
    home = Path(os.path.expandvars(raw)).expanduser() if raw else native
    if not home.is_absolute() or ".." in home.parts:
        raise ValueError("Invalid Hermes profile root.")
    if home.resolve().is_relative_to(native.resolve()):
        return native
    return home.parent.parent if home.parent.name == "profiles" else home


def default_hermes_root() -> Path | None:
    """Optional root for paths also used outside Hermes."""
    try:
        return _profile_root()
    except Exception:  # no Hermes here: tests, CI, the broker's own process
        return None


def scratch_dir() -> Path | None:
    """Also the ``TMPDIR`` Hermes gives the agent's commands."""
    try:
        # Only an existing operations file is read here. Hermes owns directory
        # creation and permissions. TMPDIR can belong to another gateway profile.
        home = _services.profile_home
        scratch = home / "cache" / "scratch"
        return scratch if scratch.is_dir() else None
    except Exception:  # no Hermes here: tests, CI, the broker's own process
        return None


def profile_dir(name: str, *, inspect_leaf: bool = False) -> Path:
    """Resolve only canonical disk IDs. Keep the lexical profiles/ parent for Hermes commands."""
    root = _profile_root()
    # Always construct from the host's trusted root and a single disk ID.
    # Never infer the root from a path supplied by an installation or a chat.
    if not root.is_absolute() or ".." in root.parts:
        raise ValueError("Invalid Hermes profile root.")
    if not isinstance(name, str) or not re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,63}", name):
        raise ValueError("Invalid Hermes profile location.")
    home = root if name == "default" else root / "profiles" / name
    if name != "default" and not inspect_leaf and home.is_symlink():
        raise ValueError("Cannot verify the Hermes profile directory.")
    # A shared gateway can serve a different profile from its process home.
    # Refuse a disagreement with the SDK before touching the serving profile.
    services = _services
    if services is not None and services.profile == name and home.resolve() != services.profile_home.resolve():
        raise ValueError("Hermes profile location changed.")
    return home


def _setting(home, key):
    result = run_profile_command(home, "config", "get", key, "--json", timeout=20)
    if result.returncode:
        if f"Config key not set: {key}" in result.stderr:
            return None
        raise ValueError("Hermes could not read the requested setting.")
    return json.loads(result.stdout)


def fallback_routes(profile_home: Path) -> list[dict]:
    """Use the CLI's effective, redacted settings. Never return endpoint or authentication fields."""
    if profile_config.local():
        read_profile_config(profile_home)  # malformed YAML must not silently select last-known-good routes
    return routes.destinations(_setting(profile_home, "fallback_providers"), _setting(profile_home, "fallback_model"))


def same_route(first: dict, second: dict) -> bool:
    return routes.identity(first) == routes.identity(second)


def read_profile_config(profile_home: Path) -> dict:
    if os.environ.get("HERMES_IGNORE_USER_CONFIG") == "1":
        return {}
    if profile_config.local():
        return profile_config.read(profile_home)
    # Existing remotely configured profiles still need their turn limit and plugin settings.
    config = {}
    for key in (
        "agent.max_turns",
        "plugins.entries.hermretro",
        "memory",
        "compression",
        "agent.disabled_toolsets",
        "terminal.cwd",
    ):
        value = _setting(profile_home, key)
        if value is not None:
            profile_config.assign(config, {key: value})
    return config


def write_profile_config_key(profile_home: Path, key: str, value, *, expected: dict | None = None) -> bool:
    """Refresh only a setting we still own. None removes a key, an empty mapping resets it."""
    if (profile_home / "config.yaml").is_symlink():
        raise ValueError("Expected a private studio configuration.")
    if expected is not None and read_profile_config(profile_home) != expected:
        return False
    if _services is not None and _services.policy.is_managed(key) is not False:
        raise ValueError("This Hermes setting is managed.")
    if profile_config.local() and _services is not None:
        return profile_config.patch(profile_home, {key: value}, expected)
    args = ("unset", key) if value is None else ("set", key, value if isinstance(value, str) else json.dumps(value))
    if run_profile_command(profile_home, "config", *args).returncode:
        raise ValueError("Hermes could not update the studio configuration.")
    return True


def wait_for_plugin_install() -> tuple[bool, bool]:
    """Observe the existing unattended install lock without creating or changing it."""
    path = _profile_root() / "cache/default-plugins.lock"
    waited = False
    try:
        try:
            with locks.file_lock(path, shared=True, create=False, blocking=False):
                return True, False
        except locks.LockBusy:
            # The installer itself may be activating the plugin. Do not wait on ourselves.
            stamp, _ = safe_io.read_nofollow(path, max_bytes=4096)
            if stamp.split()[:1] == [str(os.getpid()).encode()]:
                return True, False
            waited = True
        with locks.file_lock(path, shared=True, create=False, timeout=30):
            return True, True
    except FileNotFoundError:
        return True, waited
    except locks.LockBusy:
        return False, True
    except OSError as error:
        raise RuntimeError("Hermes cannot verify plugin readiness.") from error


def follows_catalog(root: Path) -> bool:
    """Only the installing profile's metadata can prove a reviewed pin."""
    try:
        plugins = (_services.profile_home if _services else _profile_root()) / "plugins"
        if root.parent.resolve() != plugins.resolve():
            return False
        data, _ = safe_io.read_nofollow(plugins / ".install-metadata.json", max_bytes=8 * 1024 * 1024)
        record = json.loads(data)[root.name]
        block = record.get("catalog")
        if isinstance(block, dict):
            name, pin = block.get("name"), block.get("pin")
        else:
            name, pin = record.get("catalog_name"), record.get("revision")
    except (AttributeError, KeyError, OSError, TypeError, ValueError):
        return False
    return bool(
        isinstance(name, str) and name.strip() and isinstance(pin, str) and re.fullmatch(r"[0-9a-fA-F]{40}", pin)
    )


def serving_plugin_enabled(target: Path, plugin_id: str, version: str) -> bool:
    """A repair may reuse only the serving SDK's own live registration and local selection."""
    services = _services
    if services is None or not profile_config.local():
        return False
    try:
        if services.profile != target.name or services.profile_home.resolve() != target:
            return False
        if any(services.policy.is_managed(key) is not False for key in ("plugins.enabled", "plugins.disabled")):
            return False
        inventory = services.inventory()
        matches = [item for item in inventory.plugins if plugin_id in (item.key, item.name)]
        if len(matches) != 1:
            return False
        plugin = matches[0]
        return plugin.enabled is True and plugin.key == plugin.name == plugin_id and plugin.version == version
    except Exception:
        # Older or disconnected hosts cannot attest this profile. Use the ordinary CLI.
        return False


def seed_profile_config(staging: Path, defaults: dict) -> bool:
    """Only group explicitly permitted local settings, before publishing the studio."""
    if not profile_config.local() or _services is None:
        return False
    if any(_services.policy.is_managed(key) is not False for key in defaults):
        return False
    try:
        return profile_config.patch(staging, defaults)
    except ConfigWriterUnavailable:
        return False


def prepare_profile(staging: Path, *, description: str, soul: str) -> None:
    """Initialize only an empty, unpublished directory. No profile clone or model seed."""
    if not profile_config.local():
        raise ValueError("Creating the studio profile requires Hermes's local file configuration backend.")
    if staging.is_symlink():
        raise ValueError("Expected a private studio directory.")
    staging.mkdir(mode=0o700, exist_ok=True)
    if any(staging.iterdir()):
        raise ValueError("Expected an empty studio directory.")
    (staging / "SOUL.md").write_text(soul, encoding="utf-8")
    (staging / "profile.yaml").write_text("description: " + json.dumps(description) + "\n", encoding="utf-8")
    # Hermes documents the presence of this file as the opt-out for bundled skills.
    # Only initialize it in the empty private home. Repairs still use the CLI.
    (staging / "skills").mkdir(mode=0o700)
    (staging / ".no-bundled-skills").touch(mode=0o600, exist_ok=False)


def verify_profile_skills(staging: Path) -> None:
    marker = staging / ".no-bundled-skills"
    skills = staging / "skills"
    if marker.is_symlink() or not marker.is_file() or skills.is_symlink() or any(skills.iterdir()):
        raise ValueError("Hermes could not opt the studio out of bundled skills.")


def is_default_soul(data: bytes | None) -> bool:
    try:
        from hermes_sdk.services import is_default_soul as matches

        return bool(data) and matches(data.decode("utf-8"))
    except (ImportError, UnicodeError):
        return False


def profile_has_identity(profile_home: Path) -> bool:
    # Include dangling links, since even an incomplete profile owns its name.
    markers = ("config.yaml", ".env", "SOUL.md", "profile.yaml", "auth.json", "state.db")
    return any((profile_home / name).is_file() or (profile_home / name).is_symlink() for name in markers)


def profile_is_deleted(profile_home: Path) -> bool:
    return profile_tombstone(profile_home).exists()


def profile_tombstone(profile_home: Path) -> Path:
    return profile_home.parent / ".deleted" / profile_home.name


def broadcast(event: str, payload: dict) -> None:
    """An event prompts a fresh read. The page also refreshes when delivery is unavailable."""
    try:
        _services.events.emit(event, payload)
    except Exception:
        pass


class GatewayError(Exception):
    """The profile's gateway could not be reached: what it did with the call is not known."""


class GatewayRefused(GatewayError):
    """The profile's gateway answered and refused the call: it did nothing."""


# The refusals Hermes raises before it writes anything (its own list: tui_gateway/owner_forward.py). Any other
# answer, ``storage_unavailable`` and an internal error among them, can follow a committed write: not a refusal.
_REFUSED_BEFORE_COMMIT = frozenset(
    {
        "invalid_params",
        "runtime_draining",
        "runtime_retired",
        "profile_mismatch",
        "permission_denied",
        "not_found",
        "stale_epoch",
        "admission_conflict",
        "queue_full",
    }
)


GATEWAY_TIMEOUT = 60


def require_benchmark_api() -> None:
    """Check only at launch. A missing routing helper must not strand an existing receipt."""
    missing_names = missing()
    if missing_names:
        raise GatewayRefused("Hermes lacks benchmark support: " + ", ".join(missing_names))
    try:
        aliases = same_route({"provider": "claude", "model": "check"}, {"provider": "anthropic", "model": "check"})
    except Exception as error:
        raise GatewayRefused("Hermes could not check benchmark provider aliases.") from error
    if not aliases:
        raise GatewayRefused("Hermes cannot compare benchmark provider aliases.")


def on_gateway(profile_home: Path, work):
    """Run ``await work(client)`` on a connection to ``profile_home``'s gateway and answer its result. On a thread of
    its own with its own event loop (a plugin RPC may be answered on Hermes's loop), in that profile's Hermes home."""
    if os.environ.get("HERMES_TUI_GATEWAY_URL", "").strip():
        raise GatewayError("HERMES_TUI_GATEWAY_URL sends Hermes's clients to another gateway.")
    outcome: dict = {}

    async def connected():
        async with gateway_client.connect(profile_home) as client:
            return await work(client)

    def run():
        import asyncio

        try:
            outcome["value"] = asyncio.run(asyncio.wait_for(connected(), GATEWAY_TIMEOUT))
        except gateway_client.RpcError as error:
            kind = GatewayRefused if str(error) in _REFUSED_BEFORE_COMMIT else GatewayError
            outcome["error"] = kind(f"{type(error).__name__}: {error}"[:300])
        except Exception as error:
            # Even a failed handshake may contain the ticket in its diagnostic.
            outcome["error"] = GatewayError(f"{type(error).__name__}: gateway request failed.")

    thread = threading.Thread(target=run, name="hermretro-gateway-call", daemon=True)
    thread.start()
    thread.join(GATEWAY_TIMEOUT + 15)
    if "error" in outcome:
        raise outcome["error"]
    if "value" not in outcome:
        raise GatewayError("The gateway did not answer in time.")
    return outcome["value"]
