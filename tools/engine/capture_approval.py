"""Interactive bridge for the manual Mac comparison. Run with the Hermes runtime."""

from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path


def check_profile(root: Path, profile: Path, temporary: Path, real_home: Path) -> None:
    if not root.is_absolute() or not profile.is_absolute():
        raise SystemExit("Select an explicit temporary root and profile.")
    root = root.resolve(strict=True)
    expected = root / "profiles" / "hermretro"
    temporary = temporary.resolve(strict=True)
    if (
        root == temporary
        or not root.is_relative_to(temporary)
        or root.is_relative_to(real_home.resolve())
        or not expected.is_dir()
        or profile.resolve(strict=True) != expected
        or expected.resolve(strict=True) != expected
        or (expected / "config.yaml").is_symlink()
    ):
        raise SystemExit("Use a temporary HermRetro profile outside the regular Hermes home.")


def main() -> None:
    if sys.platform != "darwin" or not sys.stdin.isatty() or not sys.stdout.isatty() or os.environ.get("CI"):
        raise SystemExit("Manual capture requires an interactive Mac terminal.")
    check_profile(
        Path(os.environ.get("HERMRETRO_QUALIFICATION_ROOT", "")),
        Path(os.environ.get("HERMES_HOME", "")),
        Path(tempfile.gettempdir()),
        Path.home() / ".hermes",
    )
    from approval.gate import request_tool_approval
    from hermes_cli.plugins import PluginContext, PluginManager, PluginManifest

    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
    context = PluginContext(PluginManifest(name="hermretro"), PluginManager())
    require_approval(context, json.loads(sys.argv[1]) if len(sys.argv) > 1 else None, request_tool_approval)


def require_approval(context, request, gate) -> None:
    from backend.hermes.host import make_pre_tool_call

    if context.get_config("hardware_enabled") is not True:
        raise SystemExit("Hardware is disabled in this profile.")
    if request is None:
        return
    name = "chromatic_device_capture"
    batch = request == {"action": "comparison_batch"}
    operation = {"action": "connect"} if batch else request
    rule = make_pre_tool_call(context)(name, operation)
    if not rule or rule.get("action") != "approve":
        raise SystemExit("No hardware approval rule.")
    accepted = False

    def confirm(_command, description, **_kwargs):
        nonlocal accepted
        script = """
on run argv
    activate
    set response to display dialog (item 1 of argv) with title "Hermes — HermRetro comparison" buttons {"Deny", "Approve Once"} default button "Deny" giving up after 50
    if gave up of response then return "deny"
    if button returned of response is "Approve Once" then return "once"
    return "deny"
end run
"""
        choice = subprocess.check_output(["/usr/bin/osascript", "-e", script, description], text=True, timeout=55)
        accepted = choice.strip() == "once"
        return "once" if accepted else "deny"

    message = rule["message"]
    if batch:
        message = (
            "Run one comparison on Chromatic Player 01 for up to 45 minutes? "
            "Shipped, Core Image and Accelerate will each preview and save three local clips: "
            "45 seconds with USB audio, 45 seconds video only and 10 minutes with USB audio. "
            "No raw replay, reconnect or cartridge writes."
        )
    if request.get("replay") is True:
        pair = "H.264 and HEVC" if request.get("encoders") is True else "Core Image and Accelerate"
        message += f" Temporarily store raw video locally for a matched {pair} comparison."
    result = gate(name, message, rule_key=rule["rule_key"], approval_callback=confirm)
    if not accepted or result.get("approved") is not True:
        raise SystemExit("No interactive approval.")


if __name__ == "__main__":
    main()
