from __future__ import annotations

from .. import runs
from ..hermes import host
from ..hermes.declare import hook, on_studio_start
from ..toolchain import provision
from .profile import studio_profile, studio_settings
from .tools import APPROVAL_ACTIONS, DEVICE_CLI_TOOL


@on_studio_start
def refresh_studio_profile() -> None:
    """New chats read SOUL.md and the profile's config, so what an earlier release pinned there is replaced however the
    plugin was updated. It never stops registration."""

    def attempt(what, refresh):
        try:
            return refresh(host.profile_home())
        except OSError:
            host.logger.warning("hermretro could not update the hermretro profile's %s", what, exc_info=True)
        except Exception:  # no Hermes storage or config to ask (an older Hermes, a test): it stays as it is
            host.logger.debug("hermretro could not find the hermretro profile's %s", what, exc_info=True)

    attempt("SOUL.md", studio_profile.refresh_soul)
    attempt("disabled toolsets", studio_settings.refresh_disabled_toolsets)
    if not attempt("settings", studio_settings.defaults_current):
        # Each migration still rereads its key and checks ownership immediately before a write.
        attempt("compaction cap", studio_settings.refresh_compaction_cap)
        attempt("turn limit", studio_settings.refresh_turn_limit)
        attempt("memory settings", studio_settings.refresh_memory)


@hook("pre_tool_call")
def approve_device_cli_install(tool_name=None, args=None, **_kwargs):
    """Ask before the vendor download; denial, timeout or nobody to ask leave the tool unrun."""
    if tool_name == DEVICE_CLI_TOOL["name"]:
        if not isinstance(args, dict) or args.get("action") not in APPROVAL_ACTIONS:
            return None  # status is passive
        ids = [str(_kwargs.get("conversation_id") or ""), str(_kwargs.get("session_id") or "")]
        if runs.session_of(ids) is not None:
            return None  # a benchmark run's chat is refused by the tool itself: nothing to approve
        try:
            machine = provision.host_target()
            pins = provision.cli_pins(machine["target"]) if machine["target"] else None
        except Exception:
            pins = None
        if pins is None:
            return None  # nothing can be installed here; the tool explains why
        megabytes = pins["package"]["bytes"] / 1_000_000
        return {
            "action": "approve",
            "message": (
                f"Download ModRetro's Chromatic CLI {pins['version']} ({megabytes:.1f} MB) from "
                f"{pins['package']['url']} into hermretro's folder in the Hermes home. It is proprietary "
                f"ModRetro software; approving means you agree to ModRetro's terms "
                f"({provision.VENDOR_TERMS_URL}). Nothing is sent to a device."
            ),
            # One key per CLI release: "always" covers a reinstall, never a different version.
            "rule_key": f"hermretro:device-cli-install:{pins['version']}",
        }
    return None
