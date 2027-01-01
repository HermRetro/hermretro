"""Drive the installed studio via Hermes's real hook, middleware and tool pipeline."""

import time
from uuid import uuid4

from hermes_cli.plugins import get_plugin_manager
from tools.calls import handle_function_call

from tests.acceptance.studio import Studio, observed, payload


class InstalledStudio:
    engine = Studio.engine

    def __init__(self, chat, rpc):
        self.rpc = rpc
        self.chat = chat
        self.calls = 0
        self.first_calls = {}
        self.outcomes = []
        self.manager = get_plugin_manager()

    def first_turn(self, engine):
        self.manager.invoke_hook(
            "pre_llm_call",
            **self.chat,
            user_message="Build Golden Path",
            conversation_history=[],
            is_first_turn=True,
        )

    def call(self, name, args=None):
        self.calls += 1
        started = time.monotonic()
        result = handle_function_call(
            name,
            args or {},
            **self.chat,
            tool_call_id=uuid4().hex,
            enabled_toolsets=["chromatic"],
        )
        if name not in self.first_calls:
            self.first_calls[name] = round((time.monotonic() - started) * 1000, 1)
        self.outcomes.append((name, observed(result)[0]))
        return payload(result) or {}

    def close(self):
        self.manager.unload()
