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
UNREAD = {
    "assets/picture-reduce.js": {"graphics_to_c"},
    "build/c-diagnostics.js": {"graphics_to_c"},
    "build/c-memory.js": {"graphics_to_c"},
    "events/event-catalog.js": {"event_describe"},
    "graphics/c-picture-output.js": {"graphics_to_c"},
    "graphics/c-picture.js": {"graphics_reduce"},
    "project/project-session.js": {"graphics_to_c"},
    "tool-domains/assets.js": {"asset_import.replace", "music_compose"},
    "tool-domains/build.js": {"c_check"},
    "tool-domains/editing.js": {"emulator_run.testStart"},
    "tool-domains/emulator-smoke.js": {"emulator_smoke"},
    "tool-domains/emulator.js": {"emulator_audio", "emulator_replay"},
    "tool-domains/graphics.js": {"graphics_reduce", "graphics_to_c"},
    "tool-domains/input-test.js": {"emulator_input_test"},
    "tool-domains/playtest.js": {"emulator_replay", "emulator_step.debug"},
    "tool-domains/results.js": {"event_describe"},
    "tool-domains/scripts.js": {"event_describe"},
    "tool-domains/session.js": {"project_discover", "project_inspect.summary"},
}


def mentions(name: str, source: str) -> int:
    """How often the source's text names a tool, or an option as "tool option", "tool with option" or "option:true"."""
    tool, _, option = name.partition(".")
    pattern = rf"\b{tool}(?: with)? {option}\b|(?<![.\w]){option}:true\b" if option else rf"\b{tool}\b"
    return len(re.findall(pattern, source))


def unasked(source: str) -> set[str]:
    """What a ModRetro chat lacks and this module names more often than it asks whether it is offered."""
    source = re.sub(r"^\s*(?://|/?\*).*$", "", source, flags=re.MULTILINE)
    found = set()
    for name in engines.withheld(engines.MODRETRO, CONTRACTS):
        source, asked = re.subn(rf'offered\("{re.escape(name)}"\)', "", source)
        if mentions(name, source) > asked:
            found.add(name)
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
            "UNREAD when no ModRetro chat can read them (and drop a row nothing needs).",
        )

    def test_the_check_sees_each_form(self):
        for source, name in {
            '"Find it with event_describe."': "event_describe",
            '"Use emulator_run testStart."': "emulator_run.testStart",
            '"Use emulator_step with debug."': "emulator_step.debug",
            '"Pass replace:true with sourcePath."': "asset_import.replace",
        }.items():
            self.assertEqual(unasked(source), {name}, source)
            self.assertEqual(unasked(f'offered("{name}") ? {source} : ""'), set(), source)
        for source in ("// event_describe lists them", "access.replace:true", '"Use script_edit."'):
            self.assertEqual(unasked(source), set(), source)

    def test_every_question_names_something_an_agent_can_lack(self):
        lacked = {name for engine in engines.ENGINES for name in engines.withheld(engine, CONTRACTS)}
        for path in sorted(SOURCE.rglob("*.js")):
            for name in re.findall(r'offered\("([^"]+)"\)', path.read_text(encoding="utf-8")):
                self.assertIn(name, lacked, path.name)


if __name__ == "__main__":
    unittest.main()
