"""Translate the feature declarations into one Hermes SDK package for the serving profile."""

import json
import threading
from importlib import import_module
from copy import deepcopy
from dataclasses import fields
from types import SimpleNamespace
from typing import Any, ClassVar

from hermes_sdk import ToolCall, ToolParams, hooks, middleware
from pydantic import Field, StrictBool, create_model

from ..system import fingerprint, paths, profiles
from . import api, declare, deferred_forms, dispatch
from .rpc_index import RPC_FACTORIES, STARTUP_MODULES

_HOOKS = (
    hooks.tool.before_call,
    hooks.tool.finished,
    hooks.subagent.started,
    hooks.subagent.stopped,
    hooks.session.compacted,
    hooks.turn.before_start,
    hooks.turn.reply_ready,
)
_TYPES = {"string": str, "boolean": bool, "integer": int, "number": int | float, "array": list, "object": dict}


class Parameters(ToolParams):
    wire_schema: ClassVar[dict]

    @classmethod
    def model_json_schema(cls, **kwargs):
        return deepcopy(cls.wire_schema)


def _params(tool):
    """Keep the full engine schema, including unions and nested arguments, on the wire.
    Validate the outer fields through ToolParams. Domain validation stays with each tool.
    """
    schema = tool.schema["parameters"]
    required = schema.get("required", ())

    definitions = {}
    for index, (name, spec) in enumerate(schema["properties"].items()):
        kind = _TYPES.get(spec.get("type"), Any)
        # The converter runs a project helper. Never coerce a number or string into consent.
        if tool.name == "chromatic_rom_build" and name in ("convert", "pocket"):
            kind = StrictBool
        default = ... if name in required else None
        if default is None and kind is not Any:
            kind = kind | None
        definitions[f"arg_{index}"] = kind, Field(default, alias=name, description=spec.get("description"))
    model = create_model(tool.name, __base__=Parameters, **definitions)
    model.wire_schema = deferred_forms.probe(tool.name, schema)
    return model


def _context(services):
    settings = services.settings
    return SimpleNamespace(profile_name=services.profile, get_config=settings.get, set_config=settings.set)


class PageActivation:
    """One handler cache per SDK activation. A replaced package must never supply new code to an old context."""

    def __init__(self, services, package, revision):
        self.ctx = _context(services)
        self.package = package
        self.revision = revision
        self.lock = threading.Lock()
        self.handlers = {}

    def _resolve(self, handlers, name, load):
        """Only the first use of a handler needs to check for an in-place update."""
        with self.lock:
            if name in handlers:
                return handlers[name]
            if fingerprint.activation_fingerprint() != self.revision:
                return None
            try:
                handler = load()
            except Exception:
                # An update can replace or remove the module while it is loading.
                if fingerprint.activation_fingerprint() != self.revision:
                    return None
                raise
            if fingerprint.activation_fingerprint() != self.revision:
                return None
            handlers[name] = handler
            return handler

    def rpc(self, name):
        def load():
            module, symbol = RPC_FACTORIES[name]
            factory = getattr(import_module(f"{self.package}.{module}"), symbol)
            if getattr(factory, "_hermretro_rpc", None) != name:
                raise RuntimeError(f"Invalid HermRetro RPC declaration for {name}")
            return factory(self.ctx)

        handler = self._resolve(self.handlers, name, load)
        if handler is None:
            return _restart_status if name == "status" else _reloaded
        return handler


def _restart_status(params, **kwargs):
    if params.get("restart_only") is True:
        return {"ok": True, "restart_needed": True}
    return _reloaded(params)


def _reloaded(params, **kwargs):
    return {
        "ok": False,
        "restart_needed": True,
        "code": "RESTART_REQUIRED",
        "error": "Restart Hermes to load the updated plugin.",
    }


class Activation(PageActivation):
    def __init__(self, services, package, revision, declared):
        super().__init__(services, package, revision)
        ctx = self.ctx
        # Bind the serving directory and update fingerprint now. Other page handlers
        # use the same revision-checked lazy lookup as the installer.
        self.handlers.update((name, factory(ctx)) for name, factory in declared.rpcs)
        self.tools = {item.name: item.handler_for(ctx) for item in declared.tools if item.load is None}
        self.hooks = {name: declared.hook(name, ctx) for name in declared.hook_names()}
        self.middleware = {}
        self.approvals = dispatch.Approvals()
        self.actions = {item.name: item.approval_actions for item in declared.tools if item.approval_actions}

    def tool(self, item):
        if item.load is None:
            return self.tools[item.name]
        return self._resolve(self.tools, item.name, item.load)

    def catalog(self):
        # Model and tool middleware share one policy module for this activation.
        return self._resolve(self.middleware, "catalog", lambda: import_module(f"{self.package}.hermes.catalog"))

    def guarded(self, name, args):
        from . import host

        return host.needs_hardware_approval(name, args) or args.get("action") in self.actions.get(name, ())


def _rpc(active, name):
    def invoke(ctx, params):
        return active(ctx).rpc(name)(params, session_id=ctx.session_id or None)

    return invoke


def _tool(active, item):
    from . import image_access, scope

    name = item.name
    params = _params(item)

    def invoke(call: ToolCall, arguments: params):
        args = arguments.model_dump(by_alias=True, exclude_unset=True)
        activation = active(call)
        if activation.guarded(name, args) and not activation.approvals.consume(name, args, call.session_id):
            return dispatch.changed()
        refusal = scope.authorize(name, args, call.session_id, call.conversation_id)
        if refusal:
            return json.dumps({"error": refusal["message"], "code": "ENGINE_MISMATCH", "dispatched": False})
        handler = activation.tool(item)
        if handler is None:
            return dispatch.changed()
        with image_access.delivering(call.session_id):
            return handler(
                args,
                session_id=call.session_id,
                conversation_id=call.conversation_id,
                task_id=call.task_id,
                user_task=call.user_task,
            )

    invoke.__name__ = name
    invoke.__doc__ = item.schema["description"]
    return invoke


def _hook(active, name):
    from . import host

    def receive(ctx, event):
        activation = active(ctx)
        data = {f.name: getattr(event, f.name) for f in fields(event) if f.name not in ("present", "empty_ids")}
        if name == "post_tool_call":
            activation.approvals.finished(event)
        if (
            name == "pre_tool_call"
            and host.needs_hardware_approval(event.tool_name, event.args)
            and ctx.services.settings.get("hardware_enabled", False) is not True
        ):
            return hooks.ToolBlock("Chromatic hardware tools are turned off.")
        result = activation.hooks[name](**data)
        if not result:
            return None
        if name == "pre_tool_call":
            if result.get("action") == "block":
                return hooks.ToolBlock(result["message"])
            if result.get("action") == "approve":
                activation.approvals.proposed(event)
                return hooks.RequestApproval(result["message"], rule_key=result["rule_key"])
        if name == "pre_llm_call":
            if result.get("action") == "block":
                return hooks.BlockTurn(result["message"])
            if result.get("context"):
                return hooks.AddContext(result["context"])
        return None

    return receive


def _discovery(catalog, event, next_call, schemas):
    forwarded = None

    def downstream(_args):
        nonlocal forwarded
        forwarded = next_call()
        return forwarded.value

    value = catalog.discovery(
        event.tool_name,
        event.args,
        downstream,
        event.session_id,
        event.conversation_id,
        original_args=event.original_args,
        schemas=schemas,
    )
    if forwarded is not None and value is forwarded.value:
        return forwarded
    return middleware.Return(value)


def bind(plugin, package, features, *, studio_package=False):
    # Hermes scopes module names to the serving home. A reload can reuse the module,
    # but every activation has distinct services, handlers and outstanding approvals.
    studio = studio_package or profiles.is_studio(None)
    revision = fingerprint.activation_fingerprint()
    declared = declare.collect(package, features, startup_modules=STARTUP_MODULES) if studio else None
    activations = {}

    def active(ctx):
        activation = activations.get(id(ctx.services))
        if activation is None:
            raise RuntimeError("HermRetro reloaded before the call ran.")
        return activation

    @plugin.setup
    def activate(ctx):
        nonlocal studio, declared
        services = ctx.services
        # Older installations link the entire package into the studio. The SDK
        # supplies the serving profile at setup, before binding the handlers.
        if not studio and profiles.is_studio(services.profile):
            declared = declare.collect(package, features, startup_modules=STARTUP_MODULES)
            _bind_agent(plugin, active, declared, studio_package)
            studio = True
        if profiles.is_studio(services.profile) != studio:
            raise RuntimeError("The Hermes profile changed while loading HermRetro.")
        api.attach(ctx)
        key = id(services)
        activations[key] = (
            Activation(services, package, revision, declared) if studio else PageActivation(services, package, revision)
        )
        ctx.on_cleanup(lambda: activations.pop(key, None))
        if services.profile == profiles.STUDIO_PROFILE:
            for start in declared.studio_start:
                start()

    for name in RPC_FACTORIES:
        plugin.rpc(name)(_rpc(active, name))
    if studio:
        _bind_agent(plugin, active, declared, studio_package)


def _bind_agent(plugin, active, declared, studio_package):
    from . import contracts, prompt

    schemas = declare.described_here(declared.tools)
    targets = {hook.name: hook for hook in _HOOKS}
    for name in declared.hook_names():
        plugin.on(targets[name])(_hook(active, name))

    @plugin.middleware(middleware.llm_request)
    def request(ctx, event):
        catalog = active(ctx).catalog()
        if catalog is None:
            return middleware.BlockRequest("Restart Hermes to load the updated plugin.")
        answer = catalog.request(
            event.request, session_id=event.session_id, api_call_count=event.api_call_count, turn_id=event.turn_id
        )
        return middleware.ReplaceRequest(answer["request"])

    @plugin.middleware(middleware.tool_request)
    def narrow(ctx, event):
        catalog = active(ctx).catalog()
        if catalog is None:
            # This stage can only edit arguments. Execution refuses a changed package.
            return None
        args = catalog.tool_request(event.tool_name, event.args, event.session_id, event.conversation_id, schemas)
        return middleware.ReplaceArgs(args) if args != event.args else None

    @plugin.middleware(middleware.tool_execution)
    def execute(ctx, event, next_call):
        activation = active(ctx)
        if activation.guarded(event.tool_name, event.args):
            with activation.approvals.executing(event) as allowed:
                return next_call() if allowed else middleware.Return(dispatch.changed())
        catalog = activation.catalog()
        if catalog is None:
            return middleware.Return(dispatch.changed())
        return _discovery(catalog, event, next_call, schemas)

    for item in declared.tools:
        plugin.tool(_tool(active, item), toolset=contracts.TOOLSET, emoji=item.emoji, available=item.check_fn)
    package_root = paths.PLUGIN_ROOT / "skills" if studio_package else paths.PLUGIN_ROOT
    for name, path in declared.skills:
        plugin.skill(name, path.resolve().relative_to(package_root.resolve()), prompt.SKILL_DESCRIPTIONS[name])
    for name, text, options in declared.sections:
        plugin.system_prompt_section(name, text, max_chars=options["max_chars"])
