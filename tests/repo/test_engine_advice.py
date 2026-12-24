"""A ModRetro chat's agent has ModRetro's own tools, while the engine that serves it has hermretro's as well. Advice
that names one of the others sends that agent to a call the studio refuses, so the engine asks
``offered("<tool or tool.option>")`` before naming it."""

import json
import re
import unittest
from pathlib import Path

from backend.system import engines

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "engine/src"
CONTRACTS = {
    tool["name"]: tool
    for tool in json.loads((ROOT / "engine/contract/tools.json").read_text(encoding="utf-8"))["tools"]
}
# What names a tool out of a ModRetro chat's reach: the worker's tool descriptions, which its catalog replaces with
# ModRetro's own; the module of a tool it lacks; what only a C game reaches; and a next step its replies leave out.
# Each with how many times, so that one more is noticed.
UNREAD = {
    "assets/picture-reduce.js": {"graphics_to_c": 1},
    "build/c-diagnostics.js": {"graphics_to_c": 1},
    "build/c-memory.js": {"graphics_to_c": 1},
    "events/event-catalog.js": {"event_describe": 1},
    "graphics/c-picture-output.js": {"graphics_to_c": 1},
    "graphics/c-picture.js": {"graphics_reduce": 3},
    "project/project-session.js": {"graphics_to_c": 1},
    "tool-domains/assets.js": {"asset_import.replace": 1, "music_compose": 2},
    "tool-domains/build.js": {"c_check": 1},
    "tool-domains/editing.js": {"emulator_run.testStart": 1},
    "tool-domains/emulator-smoke.js": {"emulator_smoke": 1},
    "tool-domains/emulator.js": {"emulator_audio": 1, "emulator_replay": 2},
    "tool-domains/graphics.js": {"graphics_reduce": 2, "graphics_to_c": 2},
    "tool-domains/input-test.js": {"emulator_input_test": 1},
    "tool-domains/playtest.js": {"emulator_replay": 1, "emulator_step.debug": 1},
    "tool-domains/results.js": {"event_describe": 2},
    "tool-domains/scripts.js": {"event_describe": 1},
    "tool-domains/session.js": {"project_discover": 1, "project_inspect.summary": 1},
    "tool-domains/trials.js": {"emulator_trials": 1},  # HermRetro-only registration.
}


def mentions(name: str, source: str) -> int:
    """How often the source's text names a tool, or an option as "tool option", "tool with option" or "option:true"."""
    tool, _, option = name.partition(".")
    pattern = rf"\b{tool}(?: with)? {option}\b|(?<![.\w]){option}:true\b" if option else rf"\b{tool}\b"
    return len(re.findall(pattern, source))


def unasked(source: str) -> dict[str, int]:
    """What a ModRetro chat lacks and this module names more often than it asks whether it is offered, and by how many."""
    source = re.sub(r"^\s*(?://|/?\*).*$", "", source, flags=re.MULTILINE)
    found = {}
    for name in engines.withheld(engines.MODRETRO, CONTRACTS):
        source, asked = re.subn(rf'offered\("{re.escape(name)}"\)', "", source)
        if (extra := mentions(name, source) - asked) > 0:
            found[name] = extra
    return found


class EngineAdvice(unittest.TestCase):
    def test_advice_names_a_tool_only_when_the_chats_agent_has_it(self):
        found = {
            path.relative_to(SOURCE).as_posix(): names
            for path in sorted(SOURCE.rglob("*.js"))
            if (names := unasked(path.read_text(encoding="utf-8")))
        }
        self.assertEqual(
            found,
            UNREAD,
            'FIX: put the words behind offered("<name>") from engine/src/shared/offered.js, or list the module in '
            "UNREAD when no ModRetro chat can read them (and lower a count nothing needs).",
        )

    def test_the_check_sees_each_form(self):
        for source, name in {
            '"Find it with event_describe."': "event_describe",
            '"Use emulator_run testStart."': "emulator_run.testStart",
            '"Use emulator_step with debug."': "emulator_step.debug",
            '"Pass replace:true with sourcePath."': "asset_import.replace",
        }.items():
            self.assertEqual(unasked(source), {name: 1}, source)
            self.assertEqual(unasked(f"{source}\n{source}"), {name: 2}, source)
            self.assertEqual(unasked(f'offered("{name}") ? {source} : ""'), {}, source)
            self.assertEqual(unasked(f'offered("{name}") ? {source} : ""\n{source}'), {name: 1}, source)
        for source in ("// event_describe lists them", "access.replace:true", '"Use script_edit."'):
            self.assertEqual(unasked(source), {}, source)

    def test_every_question_names_something_an_agent_can_lack(self):
        lacked = {name for engine in engines.ENGINES for name in engines.withheld(engine, CONTRACTS)}
        for path in sorted(SOURCE.rglob("*.js")):
            for name in re.findall(r'offered\("([^"]+)"\)', path.read_text(encoding="utf-8")):
                self.assertIn(name, lacked, path.name)
