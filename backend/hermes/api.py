"""Every place hermretro reaches into Hermes itself, behind one door (with api_chats.py).

Hermes is imported inside each function, so this module loads anywhere (the broker, tests, CI without Hermes). Some of
these names are not a public plugin API yet: `tools/ci/hermes_api_check.py` checks every name in ``USED`` against the oldest supported Hermes and Hermes `main`.
"""

from __future__ import annotations

import functools
import importlib
import json
import os
import re
import threading
from pathlib import Path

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
    session_lookup,
)

# (module, attribute) for every Hermes name used below, in api_chats.py; a dotted attribute is a
# class's method.
BENCHMARK = (
    ("hermes_cli.gateway_client", "connect_gateway"),
    ("hermes_cli.gateway_client", "GatewayRPCError"),
    ("hermes_cli.fallback_config", "get_fallback_chain"),
    ("hermes_cli.config_effective", "load_user_config_effective"),
    ("hermes_cli.providers", "normalize_provider"),
)

USED = (
    ("hermes_constants", "get_hermes_home"),
    ("hermes_cli.default_plugins", "wait_out_other_pass"),
    ("hermes_cli.plugins_cmd_catalog", "catalog_install_record"),
    ("hermes_constants", "get_default_hermes_root"),
    ("hermes_constants", "get_scratch_dir"),
    ("hermes_constants", "PROFILE_ID_RE"),
    ("hermes_constants", "named_profile_home"),
    ("hermes_cli.config", "read_user_config_raw"),
    ("hermes_constants", "set_hermes_home_override"),
    ("hermes_constants", "reset_hermes_home_override"),
    ("hermes_cli.config", "get_config_backend"),
    ("hermes_cli.managed_scope", "is_key_managed"),
    ("hermes_cli.config_backend", "write_config_keys"),
    ("hermes_cli.config", "supports_file_tooling"),
    ("hermes_cli.gateway_multiplex_served", "notify_multiplexer_profiles_changed"),
    ("persistence_assembly", "open_persistence_reader"),
    *BENCHMARK,
)


def _lacking(names) -> list[str]:
    gone = []
    for module, attribute in names:
        try:
            functools.reduce(
                getattr, attribute.split("."), importlib.import_module(module)
            )
        except Exception:  # a module that fails to import is as good as missing
            gone.append(f"{module}.{attribute}")
    return gone


def missing() -> list[str]:
    """The names above that this Hermes does not have (empty when everything is there)."""
    return _lacking(USED)


def active_profile_home() -> Path:
    """The serving home, including the current task's override on a shared gateway."""
    from hermes_constants import get_hermes_home

    return Path(get_hermes_home())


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


def delete_chat(profile_home: Path, session_id: str) -> None:
    """The SDK acts on the serving profile only. Never retry an ambiguous delete."""
    services = _services
    if services is None or services.profile_home.resolve() != profile_home.resolve():
        _delete_with_cli(profile_home, session_id)
        return
    try:
        removed = services.sessions.delete(session_id)
    except Exception as error:
        raise ChatDeleteError(str(error)) from error
    if session_id not in removed:
        raise ChatDeleteError(
            "Hermes did not confirm deletion of the selected session."
        )


def tool_results_take_images() -> bool:
    try:
        return _services.media.accepts_images() is True
    except Exception:
        return False


def default_hermes_root() -> Path | None:
    """The home that holds every profile."""
    try:
        from hermes_constants import get_default_hermes_root

        return Path(get_default_hermes_root())
    except Exception:  # no Hermes here: tests, CI, the broker's own process
        return None


def scratch_dir() -> Path | None:
    """Also the ``TMPDIR`` Hermes gives the agent's commands."""
    try:
        from hermes_constants import get_scratch_dir

        return Path(get_scratch_dir(prune=False))
    except Exception:  # no Hermes here: tests, CI, the broker's own process
        return None


def profile_dir(name: str, *, inspect_leaf: bool = False) -> Path:
    """Resolve only canonical disk IDs. Keep the lexical profiles/ parent for Hermes commands."""
    from hermes_constants import PROFILE_ID_RE, named_profile_home

    root = default_hermes_root()
    if (
        root is None
        or not root.is_absolute()
        or not isinstance(name, str)
        or not PROFILE_ID_RE.fullmatch(name)
    ):
        raise ValueError("Invalid Hermes profile location.")
    if name == "default":
        return root
    home = root / "profiles" / name
    # Setup inspects the directory entry itself to distinguish an occupied name from a missing studio.
    if named_profile_home(home) != home or (not inspect_leaf and home.is_symlink()):
        raise ValueError("Cannot verify the Hermes profile directory.")
    return home


def fallback_routes(profile_home: Path) -> list[dict]:
    """What a profile's Hermes turns to when a model's sign-in fails, each provider under its canonical id. Raises when
    the config cannot be read."""
    from hermes_cli.config_effective import load_user_config_effective
    from hermes_cli.fallback_config import get_fallback_chain

    # The effective config, as Hermes's own fallback refresh reads it (overlays and ${VAR} applied).
    chain = get_fallback_chain(
        load_user_config_effective(profile_home / "config.yaml", fail_closed=True)
    )
    return [
        {"provider": provider_id(entry["provider"]), "model": entry["model"]}
        for entry in chain
    ]


def provider_id(name: str) -> str:
    """A provider's canonical id: Hermes's aliases of one provider answer the same."""
    from hermes_cli.providers import normalize_provider

    return normalize_provider(name)


def read_profile_config(profile_home: Path) -> dict:
    """A profile's config.yaml exactly as written: no defaults filled in (empty when it has none)."""
    from hermes_cli.config import read_user_config_raw

    return read_user_config_raw(profile_home / "config.yaml")


class ConfigWriterUnavailable(ImportError):
    """No write has been attempted. Staged setup may use the CLI."""


def _config_writer():
    try:
        from hermes_cli.config_backend import write_config_keys
    except ImportError as error:
        raise ConfigWriterUnavailable(
            "Hermes configuration writer is unavailable."
        ) from error
    if not callable(write_config_keys):
        raise ConfigWriterUnavailable("Hermes configuration writer is unavailable.")
    return write_config_keys


def write_profile_config_key(profile_home: Path, key: str, value) -> None:
    """None removes it. Hermes reads the file afresh and changes only that key, keeping its comments; a config.yaml that
    is a link is written through to its target."""
    _config_writer()(profile_home / "config.yaml", {key: value})


def wait_for_plugin_install() -> tuple[bool, bool]:
    """Return (ready, waited). Each default plugin activation temporarily withdraws all studio tools."""
    waited = False

    def waiting():
        nonlocal waited
        waited = True

    try:
        from hermes_cli.default_plugins import wait_out_other_pass

        ready = wait_out_other_pass(30, on_wait=waiting)
    except (ImportError, AttributeError, TypeError) as error:
        raise RuntimeError("Hermes cannot verify plugin readiness.") from error
    return ready is True, waited


def follows_catalog(root: Path) -> bool:
    """Only the installing profile can distinguish a reviewed pin from a user's --ref override."""
    try:
        from hermes_cli.plugins_cmd_catalog import catalog_install_record

        record = catalog_install_record(root)
    except (
        Exception
    ):  # keep the installed row available for recovery, without an update offer
        return False
    pin = record.get("pin") if isinstance(record, dict) else None
    return isinstance(pin, str) and re.fullmatch(r"[0-9a-fA-F]{40}", pin) is not None


def seed_profile_config(staging: Path, defaults: dict) -> bool:
    """Use Hermes's grouped writer only on an unpublished, file-backed profile.
    An older Hermes or a managed key needs the CLI's own checks and diagnostics.
    """
    config = staging / "config.yaml"
    if config.is_symlink():
        raise ValueError("Expected a private studio configuration.")
    try:
        from hermes_cli import managed_scope
        from hermes_cli.config import get_config_backend

        write = _config_writer()
        backend = get_config_backend()
        if any(
            managed_scope.is_key_managed(key) or backend.locked(staging, key)
            for key in defaults
        ):
            return False
    except (ImportError, AttributeError):
        return False
    write(config, defaults)
    return True


def prepare_profile(staging: Path, *, description: str, soul: str) -> None:
    """Initialize only an empty, unpublished directory. No profile clone or model seed."""
    from hermes_cli.config import supports_file_tooling

    if not supports_file_tooling():
        raise ValueError(
            "Creating the studio profile requires Hermes's local file configuration backend."
        )
    if staging.is_symlink():
        raise ValueError("Expected a private studio directory.")
    staging.mkdir(mode=0o700, exist_ok=True)
    if any(staging.iterdir()):
        raise ValueError("Expected an empty studio directory.")
    (staging / "SOUL.md").write_text(soul, encoding="utf-8")
    (staging / "profile.yaml").write_text(
        "description: " + json.dumps(description) + "\n", encoding="utf-8"
    )
    done = run_profile_command(staging, "skills", "opt-out")
    marker = staging / ".no-bundled-skills"
    if (
        done.returncode
        or marker.is_symlink()
        or not marker.is_file()
        or any((staging / "skills").iterdir())
    ):
        raise ValueError("Hermes could not opt the studio out of bundled skills.")


def is_default_soul(data: bytes | None) -> bool:
    try:
        from hermes_sdk.services import is_default_soul as matches

        return bool(data) and matches(data.decode("utf-8"))
    except (ImportError, UnicodeError):
        return False


def profile_has_identity(profile_home: Path) -> bool:
    # Include dangling links, since even an incomplete profile owns its name.
    markers = (
        "config.yaml",
        ".env",
        "SOUL.md",
        "profile.yaml",
        "auth.json",
        "state.db",
    )
    return any(
        (profile_home / name).is_file() or (profile_home / name).is_symlink()
        for name in markers
    )


def profile_is_deleted(profile_home: Path) -> bool:
    return profile_tombstone(profile_home).exists()


def profile_tombstone(profile_home: Path) -> Path:
    return profile_home.parent / ".deleted" / profile_home.name


def notify_profile_created(profile_home: Path) -> None:
    try:
        from hermes_cli.gateway_multiplex_served import (
            notify_multiplexer_profiles_changed,
        )

        notify_multiplexer_profiles_changed(profile_home.name)
    except Exception:
        # The studio is already published. The gateway also rescans profiles periodically.
        pass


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
    missing_names = _lacking(BENCHMARK)
    if missing_names:
        raise GatewayRefused(
            "Hermes lacks benchmark support: " + ", ".join(missing_names)
        )


def on_gateway(profile_home: Path, work):
    """Run ``await work(client)`` on a connection to ``profile_home``'s gateway and answer its result. On a thread of
    its own with its own event loop (a plugin RPC may be answered on Hermes's loop), in that profile's Hermes home."""
    try:
        from hermes_cli.gateway_client import GatewayRPCError, connect_gateway
        from hermes_constants import (
            reset_hermes_home_override,
            set_hermes_home_override,
        )
    except ImportError as error:
        raise GatewayError("Hermes gateway support is unavailable.") from error

    if os.environ.get("HERMES_TUI_GATEWAY_URL", "").strip():
        raise GatewayError(
            "HERMES_TUI_GATEWAY_URL sends Hermes's clients to another gateway."
        )
    outcome: dict = {}

    async def connected():
        async with connect_gateway() as client:
            return await work(client)

    def run():
        import asyncio

        token = set_hermes_home_override(str(profile_home))
        try:
            outcome["value"] = asyncio.run(
                asyncio.wait_for(connected(), GATEWAY_TIMEOUT)
            )
        except GatewayRPCError as error:
            kind = (
                GatewayRefused if str(error) in _REFUSED_BEFORE_COMMIT else GatewayError
            )
            outcome["error"] = kind(f"{type(error).__name__}: {error}"[:300])
        except (
            Exception
        ) as error:  # a transport's own errors (WebSocket) are not importable here
            outcome["error"] = GatewayError(f"{type(error).__name__}: {error}"[:300])
        finally:
            reset_hermes_home_override(token)

    thread = threading.Thread(target=run, name="hermretro-gateway-call", daemon=True)
    thread.start()
    thread.join(GATEWAY_TIMEOUT + 15)
    if "error" in outcome:
        raise outcome["error"]
    if "value" not in outcome:
        raise GatewayError("The gateway did not answer in time.")
    return outcome["value"]
