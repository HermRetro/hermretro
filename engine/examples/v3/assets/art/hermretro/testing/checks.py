"""Small, replayable requests for the real emulator. No simulated verdicts."""

import re

from ..compiler.contract import key as plugin_key
from .assertions import SELECTOR, Scenario, resolve
from .inputs import validate
from .plugin_routes import plugin_routes
from .proofs import MAX_STEPS
from .studies import Studies, plan
from .views import view

MAX_CHECKS = 32
NAME = re.compile(r"[A-Za-z]\w{0,31}", re.ASCII)


class Checks(Studies):
    def test(self, name, inputs="-:1", *, screen=False, sync=False):
        scenario = Scenario(name, inputs, screen, sync)
        self._add(name, scenario)
        return scenario

    def plugin_checks(self, plugin, *names, prefix=""):
        """Replay all or selected checks shipped in an active plugin's play-routes.json."""
        if not isinstance(prefix, str) or not all(isinstance(name, str) for name in names):
            raise ValueError("Use a string prefix and plugin check names")
        self.plugin_routes.append((plugin_key(plugin), names, prefix))
        return self

    def covers(self, name, *systems):
        """Focus a regression report on named systems. All checks are still played."""
        if not 1 <= len(systems) <= 16:
            raise ValueError("Name up to sixteen systems")
        self.coverage[name] = sorted(set(plugin_key(item) for item in systems))
        return self

    def debug(self, name, *, actors=None, room=None, tiles=(), terrain=True, read=()):
        """Attach a diagnostic overlay to a route or goal, without changing the ROM."""
        if name in self.views or len(self.views) >= 4:
            raise ValueError("Use up to four distinct debug views")
        if isinstance(read, str) or any(
            not isinstance(key, str) or len(key) > 80 or not SELECTOR.fullmatch(key) for key in read
        ):
            raise ValueError("Give a list of selectors such as read=['score', 'actors[0].x']")
        self.views[name] = (actors, room, tiles, terrain, read)
        return self

    def compile_checks(self, plugins):
        result = {}
        for name, item in self.checks.items():
            if isinstance(item, Scenario):
                item = item.compile(self)
            elif "moves" in item:
                item = dict(item, expect=resolve(self, item["expect"], name))
            elif "probe" in item:
                item = plan(self, item, name)
            result[name] = item
        for name, item in plugin_routes(plugins, self.plugin_routes, NAME):
            if name in result:
                raise ValueError(f"Check {name} already exists. Set prefix= on g.plugin_checks")
            if len(result) >= MAX_CHECKS:
                raise ValueError(f"Use up to {MAX_CHECKS} checks including plugin routes")
            result[name] = item
        # Only a built-in exit defines an automatic victory condition.
        if any(target is None for _, target, _, _ in self.actors.doors) and not any(
            item.get("probe") == "idle" and item["variable"] == "won" for item in result.values()
        ):
            key = next(
                f"idleWin{i or ''}" for i in range(MAX_CHECKS + 1) if f"idleWin{i or ''}" not in result
            )
            result[key] = dict(probe="idle", variable="won", value=1, frames=300, policy="forbid", setup=None)
        if len(result) > MAX_CHECKS:
            raise ValueError(f"Use up to {MAX_CHECKS} checks including the exit's idle test")
        for name, request in self.views.items():
            if name not in result or "probe" in result[name]:
                raise ValueError(f"{name}: attach a debug view to a fixed route or goal")
            result[name] = dict(result[name], debug=view(self, request, plugins))
        for name, systems in self.coverage.items():
            if name not in result:
                raise ValueError(f"Unknown check in g.covers: {name}")
            result[name] = dict(result[name], covers=systems)
        validate(result)
        return result

    def _add(self, name, result):
        if not isinstance(name, str) or not NAME.fullmatch(name):
            raise ValueError(
                f"Invalid check name {name!r}. Start with a letter and use up to 32 ASCII letters, "
                "digits or underscores, e.g. first_run"
            )
        if name in self.checks:
            raise ValueError(f"Check {name} already exists. Use another name or add a step with .then()")
        if len(self.checks) >= MAX_CHECKS:
            raise ValueError(f"Cannot add {name}. Combine steps to fit {MAX_CHECKS} distinct checks")
        self.checks[name] = result
        return self

    def check(self, name, inputs, *, screen=False, sync=False, **fields):
        return self.route(name, (inputs, fields), screen=screen, sync=sync)

    def prove(self, without, *, field=None, region=None, minimum=1, audio=False):
        """Attach the same button-removal test as Scenario.prove to the latest fixed route."""
        scenario = next(reversed(self.checks.values()), None)
        if not isinstance(scenario, Scenario):
            raise ValueError("Use .prove after g.check or g.route with a fixed input sequence")
        scenario.prove(without, field=field, region=region, minimum=minimum, audio=audio)
        return self

    def route(self, name, *steps, screen=False, sync=False):
        if not 1 <= len(steps) <= MAX_STEPS or any(
            not isinstance(step, (tuple, list)) or len(step) != 2 for step in steps
        ):
            raise ValueError(f"{name}: use 1 to {MAX_STEPS} (inputs, expectations) pairs, then optional screen=True")
        scenario = Scenario(name, None, screen, sync)
        scenario.steps.extend(steps)
        return self._add(name, scenario)

    def goal(self, name, moves, expect, *, setup=None, depth=12, screen=False):
        if not 1 <= len(moves) <= 12 or not 1 <= depth <= 32:
            raise ValueError(f"{name}: use 1 to 12 move choices and a depth of 1 to 32")
        if type(screen) is not bool:
            raise ValueError(f"{name}: use screen=True for a goal. Choose step indices on a fixed route.")
        result = dict(moves=list(moves), expect=expect, depth=depth, screen=screen)
        if setup is not None:
            result["setup"] = setup
        return self._add(name, result)
