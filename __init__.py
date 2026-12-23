"""Registration is fast and offline. It starts no process, downloads nothing and touches no USB:
the broker and engine workers start lazily on the first tool call.
"""

from __future__ import annotations

import json
from functools import wraps

# Linux and macOS only. Checked before the rest of the backend is imported (it uses POSIX-only modules), so
# Windows gets one plain sentence in `hermes plugins list` instead of an import error. backend.system.host_os is
# stdlib-only.
from .backend.system.host_os import unsupported_reason

_UNSUPPORTED = unsupported_reason()

if not _UNSUPPORTED:
    # backend.hermes first: importing it tells backend.system how to ask Hermes for its home.
    from .backend.hermes import catalog, contracts, declare, image_access, prompt, scope
    from .backend.features import FEATURES
    from .backend.system import profiles


def register_native(ctx):
    if _UNSUPPORTED:
        raise RuntimeError(_UNSUPPORTED)
    profile = ctx.profile_name
    studio = profiles.is_studio(profile)
    declared = declare.collect(f"{__name__}.backend", FEATURES, include_agent=studio)
    # The page's RPCs answer in every profile the plugin is on: the profile it was installed into sets up
    # the hermretro profile and the shared library. Everything an agent sees (tools, skills, hooks, the
    # prompt section) exists only in the hermretro profile.
    for name, factory in declared.rpcs:
        ctx.register_rpc(name, factory(ctx))
    if studio:
        _register_agent(ctx, declared)
    if profile == profiles.STUDIO_PROFILE:  # never another profile, even one opted in for development
        for start in declared.studio_start:
            start()


def _register_agent(ctx, declared):
    # Hermes unloads in reverse order. Keep the guards installed until the last tool is gone.
    for name in declared.hook_names():
        ctx.register_hook(name, declared.hook(name, ctx))
    catalog.register(ctx)
    for tool in declared.tools:
        _register_tool(ctx, tool)
    for name, path in declared.skills:
        ctx.register_skill(name, path, description=prompt.SKILL_DESCRIPTIONS.get(name, ""))
    for name, text, options in declared.sections:
        ctx.register_system_prompt_section(name, text, **options)


def _register_tool(ctx, tool):
    handler = tool.handler_for(ctx)
    registration = None

    @wraps(handler)
    def guarded(*args, **kwargs):
        # A caller can still hold the old handler after Hermes has disposed its registration.
        if registration is not None and not registration.active:
            return json.dumps(
                {
                    "error": "HermRetro reloaded before the tool ran.",
                    "code": "TOOL_CHANGED",
                    "dispatched": False,
                    "nextStep": "Stop. A new call requires a fresh check of the tool and its approvals.",
                }
            )
        refusal = scope.authorize(
            tool.name, args[0] if args else kwargs.get("args"), kwargs.get("session_id"), kwargs.get("conversation_id")
        )
        if refusal:
            return json.dumps({"error": refusal["message"], "code": "ENGINE_MISMATCH", "dispatched": False})
        with image_access.delivering(kwargs.get("session_id")):
            return handler(*args, **kwargs)

    registration = ctx.register_tool(
        name=tool.name,
        toolset=contracts.TOOLSET,
        schema=tool.schema,
        handler=guarded,
        emoji=tool.emoji,
        check_fn=tool.check_fn,
    )


# Keep the existing entry until the first SDK release can be pinned. A callable register
# would override the declaration on SDK hosts, so never export both.
if not _UNSUPPORTED:
    try:
        import hermes_sdk
    except ModuleNotFoundError as error:
        if error.name != "hermes_sdk":
            raise
        hermes_sdk = None

if _UNSUPPORTED or hermes_sdk is None:
    register = register_native
else:
    from .backend.hermes import sdk

    plugin = hermes_sdk.Plugin()
    sdk.bind(plugin, f"{__name__}.backend", FEATURES)
