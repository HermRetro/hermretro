"""Drive the production SDK declarations without a Hermes installation.

Only model compilation and the host's event objects are substituted here. Integration
tests compare the wire schemas, exercise typed events and run the real approval gate.
"""

import importlib
import sys
from functools import partial
from pathlib import Path
from types import ModuleType, SimpleNamespace
from unittest.mock import Mock, patch

ROOT = Path(__file__).resolve().parents[3]


def load_plugin():
    package = ModuleType("hermretro_registration")
    package.__path__ = [str(ROOT)]
    sys.modules[package.__name__] = package
    hooks = Mock()
    hooks.ToolBlock = lambda message: {"action": "block", "message": message}
    hooks.RequestApproval = lambda message, **kw: {"action": "approve", "message": message, **kw}
    hooks.BlockTurn = hooks.ToolBlock
    hooks.AddContext = lambda text: {"context": text}
    for target, name in (
        (hooks.tool.before_call, "pre_tool_call"),
        (hooks.tool.finished, "post_tool_call"),
        (hooks.subagent.started, "subagent_start"),
        (hooks.subagent.stopped, "subagent_stop"),
        (hooks.session.compacted, "post_compaction"),
        (hooks.turn.before_start, "pre_llm_call"),
        (hooks.turn.reply_ready, "post_llm_call"),
    ):
        target.name = name
    modules = {
        "hermes_sdk": SimpleNamespace(hooks=hooks, middleware=Mock(), ToolCall=object, ToolParams=object),
        "pydantic": SimpleNamespace(Field=Mock(), StrictBool=bool, create_model=Mock()),
    }
    prefix = package.__name__ + ".backend"
    importlib.import_module(prefix + ".hermes")
    features = importlib.import_module(prefix + ".features").FEATURES
    # Restore only the two stand-ins. Restoring the entire module table would
    # orphan the SDK's imports and give the isolated studio a second host.
    previous = {name: sys.modules[name] for name in modules if name in sys.modules}
    try:
        sys.modules.update(modules)
        sdk = importlib.import_module(prefix + ".hermes.sdk")
    finally:
        for name in modules:
            sys.modules.pop(name, None)
        sys.modules.update(previous)

    def record(ctx):
        home = Path("/offline/profiles") / (ctx.profile_name or "default")
        host = OfflineHost(ctx, sdk, home)
        with (
            patch.object(sdk.api, "default_hermes_root", return_value=home.parents[1]),
            patch.object(sdk, "_params", side_effect=lambda item: item.schema),
        ):
            sdk.bind(host, prefix, features)
            host.initialize(host.context)

    package.register = record
    return package


class OfflineHost:
    def __init__(self, ctx, sdk, home):
        self.ctx = ctx
        self.sdk = sdk
        settings = SimpleNamespace(get=lambda *args: ctx.get_config(*args), set=getattr(ctx, "set_config", None))
        services = SimpleNamespace(profile=ctx.profile_name, profile_home=home, settings=settings)
        self.ctx.cleanups = []
        self.context = SimpleNamespace(services=services, session_id="", on_cleanup=self.ctx.cleanups.append)

    def setup(self, callback):
        self.initialize = callback

    def rpc(self, name):
        def bind(fn):
            def call(params, session_id=None, **kwargs):
                return fn(SimpleNamespace(services=self.context.services, session_id=session_id), params)

            self.ctx.register_rpc(name, call)

        return bind

    def on(self, target):
        def bind(fn):
            def call(**kwargs):
                with patch.object(self.sdk, "fields", return_value=[SimpleNamespace(name=k) for k in kwargs]):
                    return fn(self.context, SimpleNamespace(**kwargs))

            self.ctx.register_hook(target.name, call)

        return bind

    def middleware(self, target):
        def bind(fn):
            if hasattr(self.ctx, "register_middleware"):
                name = next(
                    key
                    for key in ("llm_request", "tool_execution", "tool_request")
                    if target is getattr(self.sdk.middleware, key)
                )
                self.ctx.register_middleware(name, partial(fn, self.context))
            return fn

        return bind

    def tool(self, fn, *, toolset, emoji, available):
        def handler(args, **kwargs):
            call = SimpleNamespace(
                services=self.context.services,
                **{key: kwargs.get(key) for key in ("session_id", "conversation_id", "task_id", "user_task")},
            )
            return fn(call, SimpleNamespace(model_dump=lambda **options: args))

        self.ctx.register_tool(
            name=fn.__name__,
            toolset=toolset,
            handler=handler,
            schema=fn.__annotations__["arguments"],
            emoji=emoji,
            check_fn=available,
        )

    def skill(self, name, path, description):
        self.ctx.register_skill(name, ROOT / path, description=description)

    def system_prompt_section(self, *args, **kwargs):
        self.ctx.register_system_prompt_section(*args, **kwargs)
