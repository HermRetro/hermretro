from __future__ import annotations

from . import chat_state, host, image_access, image_generation, scope

HOOKS = (
    ("pre_tool_call", scope.guard_engine, False),
    ("pre_tool_call", host.make_pre_tool_call, True),
    ("pre_tool_call", image_generation.make_pre_tool_call, True),
    ("post_tool_call", image_access.remember, False),
    ("subagent_start", host.on_subagent_start, False),
    ("subagent_start", chat_state.child_started, False),
    ("subagent_stop", host.on_subagent_stop, False),
    ("subagent_stop", chat_state.child_stopped, False),
    ("post_compaction", image_access.rotate, False),
    ("post_compaction", chat_state.compacted, False),
)
