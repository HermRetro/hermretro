"""Reusable, named rules. Each definition becomes one banked routine, regardless of call count."""

from ..compiler.contract import dependency, ident, key
from ..compiler.emit import module
from .arguments import Bindings
from .program import Program, check_stack
from .signature import Signature


class Events:
    def __init__(self, game):
        self.game = game
        self.rules = {}
        self.calls = []
        self.uses = {}
        self.bound = {}

    def _request(self, name):
        if not isinstance(name, str):
            raise ValueError("Use an event name or package:event")
        package, separator, label = name.partition(":")
        if separator:
            key(package)
            ident(label)
            if not any(dependency(spec)[0] == package for spec in self.game.requested):
                self.game.use(package)
        else:
            ident(name)

    def _imports(self, steps, depth=0):
        if not isinstance(steps, (tuple, list)) or depth > 12:
            raise ValueError("Use a list of event actions at most 12 branches deep")
        for step in steps:
            match step:
                case ("call", name, *_):
                    self._request(name)
                case ("if", _, *branches):
                    for branch in branches:
                        self._imports(branch, depth + 1)

    def add(self, name, steps, params):
        if ident(name) in self.rules or not steps:
            raise ValueError(f"Use a unique event name and at least one action for {name}")
        if len(self.rules) >= 128:
            raise ValueError("Use at most 128 named events")
        signature = Signature(name, {} if params is None else params)
        self._imports(steps)
        self.rules[name] = (signature, steps)
        return self.game

    def call(self, name, args):
        self._request(name)
        # A short macro keeps action strings usable by the rest of the API.
        # Resolve forward references only after all resources and tasks exist.
        self.calls.append((name, args))
        return f"HR_CALL_{len(self.calls)}()"

    def compile(self, out, plan):
        if not self.rules and not self.calls:
            return
        signatures = {name: ("hr_event_" + name, rule[0]) for name, rule in self.rules.items()}
        for package in plan.packages.values():
            for label, event in package.events.items():
                signatures[event.name] = (package.prefix + label, event)
        lines = []
        for index, (name, (signature, steps)) in enumerate(self.rules.items()):
            code = Program(self.game, signatures, "event:" + name, signature.params)
            prototype = signature.declare(signatures[name][0])
            out.files[f"game_event_{index}.c"] = module(f"{prototype} {{\n{code.block(steps)}\n}}")
            lines.append(prototype + ";")
            self.uses[name] = code.uses
        check_stack(self.uses)
        for i, (name, args) in enumerate(self.calls, 1):
            macro = f"HR_CALL_{i}"
            binding = Bindings(self.game, signatures, f"call {i}")
            lines.append(f"#define {macro}() {binding.call(name, args)}")
            self.bound[macro] = binding.uses
        out.header += "\n" + "\n".join(lines) + "\n"
