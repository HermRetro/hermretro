"""How a backend feature declares what it adds to Hermes, in its own rpcs.py (*_rpcs.py), tools.py, hooks.py and prompt.py.

Several features may hook the same Hermes hook: it is registered once, at its first declaration's place, and calls
callbacks in feature order (``chain``). A veto wins, otherwise the first non-None result is used.
"""

from __future__ import annotations

import importlib
import inspect
from collections.abc import Callable
from dataclasses import dataclass, field
from pathlib import Path

from ..features import declarations, rpc_files


def rpc(name: str):
    """Decorates ``rpc_x(ctx)``, which returns the handler ``(params, **kwargs)``."""

    def mark(factory: Callable):
        factory._hermretro_rpc = name
        return factory

    return mark


def hook(name: str, *, needs_ctx: bool = False):
    """``needs_ctx``: the function is a factory given the plugin ctx."""

    def mark(function: Callable):
        function._hermretro_hook = (name, needs_ctx)
        return function

    return mark


def on_studio_start(function: Callable):
    """Callback run once when the plugin registers in the ``hermretro`` studio profile."""
    function._hermretro_studio_start = True
    return function


@dataclass(frozen=True)
class Tool:
    """``handler(args, **kwargs)``, ``make(ctx)`` at activation, or ``load()`` returning the handler on first use.
    ``step_words``: (while it runs, once it is done) for the Build page's step list; None hides the step."""

    schema: dict
    handler: Callable | None = None
    step_words: tuple[str, str] | None = None
    make: Callable | None = None
    emoji: str = "🎮"
    check_fn: Callable | None = None
    approval_actions: tuple[str, ...] = ()
    load: Callable[[], Callable] | None = None

    @property
    def name(self) -> str:
        return self.schema["name"]

    def handler_for(self, ctx) -> Callable:
        return self.make(ctx) if self.make is not None else self.handler


def described_here(tools):
    """The studio's own unconditional descriptions, which can complete a long tool_describe."""
    return {
        tool.name: {key: tool.schema[key] for key in ("description", "parameters")}
        for tool in tools
        if tool.check_fn is None and tool.name.startswith("chromatic_")
    }


def chain(callbacks: list[Callable]) -> Callable:
    """Each callback gets the keyword arguments it accepts, as Hermes does for separate callbacks."""
    prepared: list[tuple[Callable, frozenset[str] | None]] = []
    for callback in callbacks:
        try:
            parameters = inspect.signature(callback).parameters.values()
        except (TypeError, ValueError):
            prepared.append((callback, None))
            continue
        if any(p.kind is p.VAR_KEYWORD for p in parameters):
            prepared.append((callback, None))
        else:
            accepted = frozenset(p.name for p in parameters if p.kind in (p.KEYWORD_ONLY, p.POSITIONAL_OR_KEYWORD))
            prepared.append((callback, accepted))

    def chained(**kwargs):
        answer = None
        for callback, accepted in prepared:
            result = (
                callback(**kwargs)
                if accepted is None
                else callback(**{key: value for key, value in kwargs.items() if key in accepted})
            )
            if isinstance(result, dict) and result.get("action") == "block":
                return result
            if answer is None:
                answer = result
        return answer

    chained.callbacks = tuple(callbacks)
    return chained


@dataclass
class Declared:
    rpcs: list[tuple[str, Callable]] = field(default_factory=list)
    tools: list[Tool] = field(default_factory=list)
    skills: list[tuple[str, Path]] = field(default_factory=list)
    hooks: list[tuple[str, Callable, bool]] = field(default_factory=list)
    sections: list[tuple[str, str, dict]] = field(default_factory=list)
    studio_start: list[Callable] = field(default_factory=list)

    def hook_names(self) -> list[str]:
        return list(dict.fromkeys(name for name, _function, _needs_ctx in self.hooks))

    def hook(self, name: str, ctx=None) -> Callable:
        callbacks = [
            function(ctx) if needs_ctx else function
            for hook_name, function, needs_ctx in self.hooks
            if hook_name == name
        ]
        if not callbacks:
            raise KeyError(name)
        return callbacks[0] if len(callbacks) == 1 else chain(callbacks)


def _local_functions(module):
    for value in vars(module).values():
        if inspect.isfunction(value) and value.__module__ == module.__name__:
            yield value


def collect(package: str, features: list[str], *, include_agent: bool = True, startup_modules=None) -> Declared:
    """Read declarations in feature order without retaining state across plugin loads."""
    found = Declared()
    names = set()
    root = Path(importlib.import_module(package).__file__).parent
    for feature in features:
        folder = declarations(root / feature)
        prefix = ".".join((package, *folder.relative_to(root).parts))
        if startup_modules is None:
            modules = [".".join(source.relative_to(root).with_suffix("").parts) for source in rpc_files(root / feature)]
        else:
            modules = startup_modules.get(feature, ())
        for part in modules:
            module = importlib.import_module(f"{package}.{part}")
            for function in _local_functions(module):
                if getattr(function, "_hermretro_studio_start", False):
                    found.studio_start.append(function)
                name = getattr(function, "_hermretro_rpc", None)
                if name is not None:
                    if name in names:
                        raise ValueError(f"Duplicate RPC {name} in {module.__name__}")
                    names.add(name)
                    found.rpcs.append((name, function))
        if not include_agent:
            continue
        if (folder / "tools.py").is_file():
            tools = importlib.import_module(f"{prefix}.tools").TOOLS
            found.tools.extend(tools() if callable(tools) else tools)
        if (folder / "hooks.py").is_file():
            module = importlib.import_module(f"{prefix}.hooks")
            found.hooks.extend(getattr(module, "HOOKS", ()))
            for function in _local_functions(module):
                if getattr(function, "_hermretro_studio_start", False):
                    found.studio_start.append(function)
                if hook_info := getattr(function, "_hermretro_hook", None):
                    name, needs_ctx = hook_info
                    found.hooks.append((name, function, needs_ctx))
        if (folder / "prompt.py").is_file():
            prompt = importlib.import_module(f"{prefix}.prompt")
            found.sections.extend(prompt.SECTIONS)
            for directory in prompt.SKILL_FOLDERS:
                if directory.is_dir():
                    found.skills.extend(
                        (child.name, child / "SKILL.md")
                        for child in sorted(directory.iterdir())
                        if (child / "SKILL.md").is_file()
                    )
    return found
