"""Small, replayable requests for the real emulator. No simulated verdicts."""

import re

from ..compiler.contract import key as plugin_key
from .assertions import Scenario
from .studies import Studies, plan
from .views import view

NAME = re.compile(r"[A-Za-z]\w{0,31}", re.ASCII)
SELECTOR = re.compile(r"[A-Za-z_]\w*(?:\[\d+\]|\.[a-zA-Z_]\w*)*(?::[iu](?:8|16))?", re.ASCII)


def expected(fields):
    if not isinstance(fields, dict) or not 1 <= len(fields) <= 8:
        raise ValueError("Check 1 to 8 globals at each step.")
    for key, value in fields.items():
        if (
            not isinstance(key, str)
            or len(key) > 80
            or not SELECTOR.fullmatch(key)
            or type(value) is not int
            or not -32768 <= value <= 65535
        ):
            raise ValueError(f"Expect a compiled field and a 16-bit integer, got {key}={value!r}")
    return fields


def recipe(text):
    if not isinstance(text, str) or not text.strip() or len(text) > 1500:
        raise ValueError("Use inputs like 'right:20 right+a:6 -:10'.")
    return text


class Checks(Studies):
    def test(self, name, inputs="-:1", *, screen=False):
        scenario = Scenario(name, inputs, screen)
        self._add(name, scenario)
        return scenario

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
                item = item.compile(self, recipe, expected)
            elif "probe" in item:
                item = plan(self, item, expected)
            result[name] = item
        # Only a built-in exit defines an automatic victory condition.
        if any(target is None for _, target, _, _ in self.actors.doors) and not any(
            item.get("probe") == "idle" and item["variable"] == "won" for item in result.values()
        ):
            key = next(f"idleWin{i or ''}" for i in range(13) if f"idleWin{i or ''}" not in result)
            result[key] = dict(probe="idle", variable="won", value=1, frames=300, policy="forbid", setup=None)
        if len(result) > 12:
            raise ValueError("Use up to twelve checks including the exit's idle test")
        for name, request in self.views.items():
            if name not in result or "probe" in result[name]:
                raise ValueError(f"{name}: attach a debug view to a fixed route or goal")
            result[name] = dict(result[name], debug=view(self, request, plugins))
        for name, systems in self.coverage.items():
            if name not in result:
                raise ValueError(f"Unknown check in g.covers: {name}")
            result[name] = dict(result[name], covers=systems)
        return result

    def _add(self, name, result):
        if (
            not isinstance(name, str)
            or not NAME.fullmatch(name)
            or name in self.checks
            or len(self.checks) >= 12
        ):
            raise ValueError(f"{name}: use up to twelve distinct short check names")
        self.checks[name] = result
        return self

    def check(self, name, inputs, *, screen=False, **fields):
        return self.route(name, (inputs, fields), screen=screen)

    def route(self, name, *steps, screen=False):
        if not 1 <= len(steps) <= 8 or any(
            not isinstance(step, (tuple, list)) or len(step) != 2 for step in steps
        ):
            raise ValueError(f"{name}: use 1 to 8 (inputs, expectations) pairs, then optional screen=True")
        return self._add(
            name,
            dict(steps=[dict(inputs=recipe(i), expect=expected(e)) for i, e in steps], screen=bool(screen)),
        )

    def goal(self, name, moves, expect, *, setup=None, depth=12, screen=False):
        if not 1 <= len(moves) <= 12 or not 1 <= depth <= 32:
            raise ValueError(f"{name}: use 1 to 12 move choices and a depth of 1 to 32")
        result = dict(
            moves=[recipe(m) for m in moves], expect=expected(expect), depth=depth, screen=bool(screen)
        )
        if setup is not None:
            result["setup"] = recipe(setup)
        return self._add(name, result)
