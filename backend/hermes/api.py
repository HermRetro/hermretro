"""Every place hermretro reaches into Hermes itself, behind one door (with api_chats.py).

Hermes is imported inside each function, so this module loads anywhere (the broker, tests, CI without Hermes). Some of
these names are not a public plugin API yet: `tools/ci/hermes_api_check.py` checks every name in ``USED`` against the oldest supported Hermes and Hermes `main`.
"""

from __future__ import annotations

import functools
import importlib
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
    delete_chat,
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
    ("plugins.plugin_storage", "plugin_data_dir"),
    ("tools.vision_tools", "_should_use_native_vision_fast_path"),  # private: no public helper yet
    ("hermes_constants", "get_default_hermes_root"),
    ("hermes_constants", "get_scratch_dir"),
    ("hermes_constants", "PROFILE_ID_RE"),
    ("hermes_constants", "named_profile_home"),
    ("hermes_cli.config", "read_user_config_raw"),
    ("hermes_constants", "set_hermes_home_override"),
    ("hermes_constants", "reset_hermes_home_override"),
    ("hermes_cli.config", "DEFAULT_SOUL_MD"),
    ("hermes_cli.config", "get_config_backend"),
    ("hermes_cli.managed_scope", "is_key_managed"),
    ("hermes_cli.config_backend", "write_config_keys"),
    ("hermes_cli.profiles", "_bootstrap_profile_dir"),
    ("hermes_cli.profiles", "seed_profile_skills"),
    ("hermes_cli.profiles", "NO_BUNDLED_SKILLS_MARKER"),
    ("hermes_cli.profiles_initialization", "finish_profile_layout"),
    ("hermes_cli.config", "supports_file_tooling"),
    ("hermes_constants", "named_profile_has_identity"),
    ("hermes_constants", "named_profile_is_deleted"),
    ("hermes_constants", "profile_tombstone_path"),
    ("hermes_cli.gateway_multiplex_served", "notify_multiplexer_profiles_changed"),
    ("hermes_cli.plugin_events", "broadcast_plugin_event"),
    ("hermes_cli.plugins", "PluginContext.set_config"),  # the plugin_setting RPC's ctx.set_config
    ("persistence_assembly", "open_persistence_reader"),
    *BENCHMARK,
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
    """The names above that this Hermes does not have (empty when everything is there)."""
    return _lacking(USED)


def active_profile_home() -> Path:
    """The serving home, including the current task's override on a shared gateway."""
    from hermes_constants import get_hermes_home

    return Path(get_hermes_home())


def plugin_data_dir(plugin_id: str) -> Path:
    from plugins.plugin_storage import plugin_data_dir as data_dir

    return Path(data_dir(plugin_id))


def tool_results_take_images() -> bool:
    try:
        from tools.vision_tools import _should_use_native_vision_fast_path

        return _should_use_native_vision_fast_path() is True
    except Exception:  # any failure means the route takes no images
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
    from hermes_constants import PROFILE_ID_RE, get_default_hermes_root, named_profile_home

    root = Path(get_default_hermes_root())
    if not root.is_absolute() or not isinstance(name, str) or not PROFILE_ID_RE.fullmatch(name):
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
    chain = get_fallback_chain(load_user_config_effective(profile_home / "config.yaml", fail_closed=True))
    return [{"provider": provider_id(entry["provider"]), "model": entry["model"]} for entry in chain]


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
        raise ConfigWriterUnavailable("Hermes configuration writer is unavailable.") from error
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
    except Exception:  # keep the installed row available for recovery, without an update offer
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
        if any(managed_scope.is_key_managed(key) or backend.locked(staging, key) for key in defaults):
            return False
    except (ImportError, AttributeError):
        return False
    write(config, defaults)
    return True


def prepare_profile(staging: Path, *, description: str, soul: str) -> None:
    """Build a private profile without inheriting credentials or a model from the caller."""
    from hermes_cli.config import supports_file_tooling
    from hermes_cli.profiles import _bootstrap_profile_dir, seed_profile_skills
    from hermes_cli.profiles_initialization import finish_profile_layout

    if not supports_file_tooling():
        raise ValueError("Creating the studio profile requires Hermes's local file configuration backend.")
    _bootstrap_profile_dir(staging, None, seed_model=False)
    finish_profile_layout(staging, no_skills=True, clone_all=False, description=description, soul=soul)
    from hermes_cli.profiles import NO_BUNDLED_SKILLS_MARKER

    marker = staging / NO_BUNDLED_SKILLS_MARKER
    if marker.is_symlink() or not marker.is_file():
        raise ValueError("Hermes could not mark the studio as opted out of bundled skills.")
    seed_profile_skills(staging, quiet=True)


def default_soul() -> bytes | None:
    """The template Hermes CLI commands seed on first use of a home."""
    try:
        from hermes_cli.config import DEFAULT_SOUL_MD
    except ImportError:
        return None
    return DEFAULT_SOUL_MD.encode("utf-8") if isinstance(DEFAULT_SOUL_MD, str) and DEFAULT_SOUL_MD else None


def profile_has_identity(profile_home: Path) -> bool:
    try:
        from hermes_constants import named_profile_has_identity
    except ImportError:
        # Older Hermes and callers outside the host use the same identity checks.
        markers = ("config.yaml", ".env", "SOUL.md", "profile.yaml", "auth.json", "state.db")
        return any((profile_home / name).is_file() or (profile_home / name).is_symlink() for name in markers)
    return named_profile_has_identity(profile_home)


def profile_is_deleted(profile_home: Path) -> bool:
    try:
        from hermes_constants import named_profile_is_deleted
    except ImportError:
        return profile_tombstone(profile_home).exists()
    return named_profile_is_deleted(profile_home)


def profile_tombstone(profile_home: Path) -> Path:
    try:
        from hermes_constants import profile_tombstone_path
    except ImportError:
        return profile_home.parent / ".deleted" / profile_home.name
    return profile_tombstone_path(profile_home)


def notify_profile_created(profile_home: Path) -> None:
    try:
        from hermes_cli.gateway_multiplex_served import notify_multiplexer_profiles_changed

        notify_multiplexer_profiles_changed(profile_home.name)
    except Exception:
        # The studio is already published. The gateway also rescans profiles periodically.
        pass


def broadcast(event: str, payload: dict) -> None:
    """Delivery is per process. Nothing happens where Hermes cannot be reached: the page reads again on its own."""
    from ..system.paths import PLUGIN_ID  # here, not at import: backend.hermes hands Hermes's home over first

    try:
        from hermes_cli.plugin_events import broadcast_plugin_event

        broadcast_plugin_event(PLUGIN_ID, event, payload)
    except Exception:  # an event is a prompt to read again, never the outcome itself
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
        raise GatewayRefused("Hermes lacks benchmark support: " + ", ".join(missing_names))


def on_gateway(profile_home: Path, work):
    """Run ``await work(client)`` on a connection to ``profile_home``'s gateway and answer its result. On a thread of
    its own with its own event loop (a plugin RPC may be answered on Hermes's loop), in that profile's Hermes home."""
    try:
        from hermes_cli.gateway_client import GatewayRPCError, connect_gateway
        from hermes_constants import reset_hermes_home_override, set_hermes_home_override
    except ImportError as error:
        raise GatewayError("Hermes gateway support is unavailable.") from error

    if os.environ.get("HERMES_TUI_GATEWAY_URL", "").strip():
        raise GatewayError("HERMES_TUI_GATEWAY_URL sends Hermes's clients to another gateway.")
    outcome: dict = {}

    async def connected():
        async with connect_gateway() as client:
            return await work(client)

    def run():
        import asyncio

        token = set_hermes_home_override(str(profile_home))
        try:
            outcome["value"] = asyncio.run(asyncio.wait_for(connected(), GATEWAY_TIMEOUT))
        except GatewayRPCError as error:
            kind = GatewayRefused if str(error) in _REFUSED_BEFORE_COMMIT else GatewayError
            outcome["error"] = kind(f"{type(error).__name__}: {error}"[:300])
        except Exception as error:  # a transport's own errors (WebSocket) are not importable here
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
