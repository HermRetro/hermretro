"""Studio entry point. The only tool increments a counter, with no broker or device."""

from uuid import uuid4

from hermes_sdk import Plugin, ToolCall, middleware, tool
from hermes_sdk.hooks import ModifyArgs, RequestApproval, ToolBlock

from .page import page

plugin = Plugin()
plugin.include(page)
plugin.skill("game-design", "skills/game-design/SKILL.md", "Game design")
plugin.system_prompt_section("hermretro.guide", "SDK studio probe", max_chars=2000)


# An unchanged module can be reused across reloads. Each setup has its own
# Services object. Its generation identifies a load, never an approval.
generations: dict[int, str] = {}


@plugin.setup
def studio_only(ctx):
    if ctx.services.profile != "hermretro":
        raise RuntimeError("The agent package requires the studio profile")
    key = id(ctx.services)
    generations[key] = uuid4().hex
    ctx.on_cleanup(lambda: generations.pop(key, None))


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
    if not event.args.get("generation") or event.args["generation"] != generations.get(id(ctx.services)):
        return ToolBlock("Studio changed before approval")
    return RequestApproval("Simulate " + event.args["label"], rule_key=f"hermretro:probe:request:{uuid4().hex}")


# Register after the decision hook so it is removed first on unload.
@plugin.on(tool.edit_args)
def stamp(ctx, event):
    if event.tool_name == "chromatic_sdk_probe":
        return ModifyArgs({"generation": generations[id(ctx.services)]})


@plugin.tool(toolset="chromatic")
def chromatic_sdk_probe(call: ToolCall, label: str, generation: str = "") -> dict:
    """Record a simulated operation in the studio."""
    # Services belong to the activation, even when Hermes reuses this module.
    if not enabled(call.services):
        return {"error": "Probe disabled"}
    if not generation or generation != generations.get(id(call.services)):
        return {"error": "Studio changed during approval", "code": "TOOL_CHANGED", "dispatched": False}
    state = call.services.state
    count = state.get("dispatches", 0) + 1
    state.set("dispatches", count)
    return {"label": label, "count": count}
