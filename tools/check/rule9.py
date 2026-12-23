"""Hermes catalog rule 9. Each entry covers one reported site in one shipped file.

Keep the reasons and retirement criteria in the testing skill's install-scanner guide.
Hermes decides which imports are private. A newly public name can drop out on newer hosts.
"""

from __future__ import annotations

import json
from collections import Counter
from pathlib import Path

RUNTIME = {
    "backend/hermes/api.py": (
        "hermes_cli.config_backend.write_config_keys",
        "hermes_cli.managed_scope",
        "hermes_cli.profiles._bootstrap_profile_dir",
        "hermes_cli.profiles.seed_profile_skills",
        "hermes_cli.profiles.NO_BUNDLED_SKILLS_MARKER",
        "hermes_cli.profiles_initialization.finish_profile_layout",
        "hermes_cli.gateway_multiplex_served.notify_multiplexer_profiles_changed",
        "hermes_cli.config_effective.load_user_config_effective",
        "hermes_cli.fallback_config.get_fallback_chain",
        "hermes_cli.providers.normalize_provider",
        "hermes_cli.gateway_client.GatewayRPCError",
        "hermes_cli.gateway_client.connect_gateway",
        "hermes_cli.default_plugins.wait_out_other_pass",
        "hermes_cli.plugins_cmd_catalog.catalog_install_record",
        "tools.vision_tools._should_use_native_vision_fast_path",
    ),
}

INTEGRATION = {
    "tests/integration/hermes/build_session_check.py": (
        "hermes_cli.gateway_runtime.discover_gateway_endpoint",
        "hermes_cli.gateway_client.GatewayRPCError",
        "hermes_cli.gateway_client.connect_gateway",
        "hermes_cli.gateway_client",
    ),
    "tests/integration/hermes/desktop_agent.py": ("hermes_cli.plugins_cmd_install.dashboard_install_plugin",),
    "tests/integration/hermes/discovery_check.py": (
        "tools.calls.handle_function_call",
        "hermes_cli.middleware.apply_llm_request_middleware",
        "hermes_cli.middleware.run_tool_execution_middleware",
        "hermes_cli.plugin_rpc.plugin_rpc_handler",
        "hermes_yaml",
        "tools.schemas.get_tool_definitions",
        "hermes_cli.plugins.get_plugin_manager",
        "hermes_cli.plugins.discover_plugins",
    ),
    "tests/integration/hermes/sdk_check.py": (
        "hermes_cli.middleware.apply_llm_request_middleware",
        "hermes_cli.plugin_rpc.plugin_rpc_handler",
        "tools.calls.handle_function_call",
        "hermes_cli.plugins.get_plugin_manager",
    ),
    "tests/integration/hermes/update_inside.py": (
        "hermes_cli.plugin_rpc.plugin_rpc_handler",
        "hermes_cli.default_plugins.install_and_record",
    ),
}

TOOLING = {
    "tools/engine/capture_approval.py": (
        "approval.gate.request_tool_approval",
        "hermes_cli.plugins.PluginManager",
        "hermes_cli.plugins.PluginManifest",
    ),
}

# The isolated discovery test observes dispatch during a forced reload, after unload.
ATTRIBUTES = {"tests/integration/hermes/discovery_check.py": ("manager._discover_and_load_inner",)}


def reviewed_imports() -> dict[str, tuple[str, str]]:
    """Preserve the distinction between import module and from module import name."""
    names = {name for sites in (RUNTIME | TOOLING | INTEGRATION).values() for name in sites}
    modules = {"hermes_cli.gateway_client", "hermes_yaml"}
    return {name: (name, "") if name in modules else tuple(name.rsplit(".", 1)) for name in sorted(names)}


# Public neighbors already reviewed. None covers the corresponding private operation.
_REVIEWED_EXPORTS = {
    "hermes_cli.config_effective:load_root_config",
    "hermes_cli.config_effective:RootConfigUnavailable",
    "hermes_cli.plugin_rpc:PluginClientRequestError",
    "hermes_cli.plugins:PluginContext",
    "hermes_yaml:safe_load",
    "hermes_yaml:safe_dump",
}


def public_candidates(source: Path, promoted: list[str]) -> str:
    """Flag nearby exports for human review, without assuming they have compatible semantics."""
    targets = set(reviewed_imports().values())
    # The classifier sees a module import here. Look for the policy function we use as well.
    targets.add(("hermes_cli.managed_scope", "is_key_managed"))
    modules = {module for module, name in targets}
    symbols = {name.lstrip("_") for module, name in targets if name}
    try:
        registry = json.loads((source / "hermes_cli/data/plugin_api.json").read_text(encoding="utf-8-sig"))
        exports = {entry for group in registry["groups"] for entry in group["entries"]}
        possible = []
        for entry in sorted(exports - _REVIEWED_EXPORTS):
            module, _, name = entry.partition(":")
            if entry.replace(":", ".") in promoted:
                continue
            if module in modules or name in symbols:
                possible.append(entry)
    except (OSError, ValueError, KeyError, TypeError, AttributeError):
        return ". Public replacement search unavailable on this host"
    return ". Review possible public replacements: " + ", ".join(possible) if possible else ""


def check_surfaces(report: dict) -> str:
    failures = [f"core override: {site}" for site in report["overrides"]]
    counts = Counter()
    for kind, inventory in (("imports", RUNTIME | TOOLING | INTEGRATION), ("attributes", ATTRIBUTES)):
        remaining = Counter((path, name) for path, names in inventory.items() for name in names)
        for site in report[kind]:
            location, _, name = site.partition(" ")
            path, _, line = location.rpartition(":")
            if not line.isdecimal() or not remaining[path, name]:
                failures.append(f"unreviewed private {kind}: {site}")
                continue
            remaining[path, name] -= 1
            group = "integration" if path in INTEGRATION else "tooling" if path in TOOLING else "runtime"
            counts[group] += 1
    if failures:
        raise AssertionError(
            "\n".join(failures)
            + "\nFIX: remove core overrides and use public Hermes APIs. Review new private dependencies against catalog rule 9."
        )
    advice = ""
    if report.get("public"):
        advice = ". Review imports now public on this host: " + ", ".join(report["public"])
    elif report.get("public_check_failed"):
        advice = ". Public API comparison unavailable on this host"
    return (
        f"Rule 9: no core overrides, private sites: {counts['runtime']} runtime, "
        f"{counts['tooling']} tooling, {counts['integration']} integration{advice}"
    )
