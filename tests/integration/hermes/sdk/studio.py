"""Studio entry point. The only tool increments a counter, with no broker or device."""

from uuid import uuid4

from hermes_sdk import Plugin, ToolCall, middleware, tool
from hermes_sdk.hooks import RequestApproval, ToolBlock

from .dispatch import Approvals, changed
from .page import page

plugin = Plugin()
plugin.include(page)
plugin.skill("game-design", "skills/game-design/SKILL.md", "Game design")
plugin.system_prompt_section("hermretro.guide", "SDK studio probe", max_chars=2000)


approvals: dict[int, Approvals] = {}


@plugin.setup
def studio_only(ctx):
    if ctx.services.profile != "hermretro":
        raise RuntimeError("The agent package requires the studio profile")
    key = id(ctx.services)
    approvals[key] = Approvals()
    ctx.on_cleanup(lambda: approvals.pop(key, None))


@plugin.rpc("plugin_setting")
def setting(ctx, params):
    ctx.services.settings.set("hardware_enabled", params["enabled"] is True)
    return {"ok": True}


def enabled(services):
    return services.profile == "hermretro" and services.settings.get("hardware_enabled", False) is True


@plugin.middleware(middleware.llm_request)
def filter_tools(ctx, event):
    tools = event.request.get("tools")
    if tools and not enabled(ctx.services):
        visible = [entry for entry in tools if entry.get("function", {}).get("name") != "chromatic_sdk_probe"]
        return middleware.ReplaceRequest({**event.request, "tools": visible})
    return None


@plugin.on(tool.before_call)
def confirm(ctx, event):
    if event.tool_name != "chromatic_sdk_probe":
        return None
    if not enabled(ctx.services):
        return ToolBlock("Probe disabled")
    approvals[id(ctx.services)].proposed(event)
    return RequestApproval("Simulate " + event.args["label"], rule_key=f"hermretro:probe:request:{uuid4().hex}")


@plugin.on(tool.finished)
def finished(ctx, event):
    approvals[id(ctx.services)].finished(event)


@plugin.middleware(middleware.tool_execution)
def execute(ctx, event, next_call):
    if event.tool_name != "chromatic_sdk_probe":
        return next_call()
    with approvals[id(ctx.services)].executing(event) as allowed:
        return next_call() if allowed else middleware.Return(changed())


@plugin.tool(toolset="chromatic")
def chromatic_sdk_probe(call: ToolCall, label: str):
    """Record a simulated operation in the studio."""
    if not enabled(call.services):
        return {"error": "Probe disabled"}
    if not approvals[id(call.services)].consume("chromatic_sdk_probe", {"label": label}, call.session_id):
        return changed()
    state = call.services.state
    count = state.get("dispatches", 0) + 1
    state.set("dispatches", count)
    return {"label": label, "count": count}
