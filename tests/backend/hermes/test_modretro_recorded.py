"""What a ModRetro chat gets, as recorded in ``modretro_recorded.json``: users have this engine, so a change made for
another one must leave it alone. After a change ModRetro is meant to show, and only then, write the copy anew with
``HERMRETRO_WRITE_EXPECTED=1 python -m unittest tests.backend.hermes.test_modretro_recorded``."""

import hashlib
import json
import os
import unittest
from copy import deepcopy
from pathlib import Path
from unittest.mock import patch

from backend.build import modes, plan_stages
from backend.features import FEATURES
from backend.hermes import catalog, chat_state, declare, guides, results, workflow
from backend.library import Access
from backend.system import engines
from tests.support import isolated_home
from tests.backend.build.interview import saved_stages

RECORDED = Path(__file__).with_name("modretro_recorded.json")
SKILLS = Path(__file__).resolve().parents[3] / "skills"
MODES = (modes.BUILD, modes.GUIDED, modes.UNATTENDED)
CALLS = [
    ("rom_build", {}),
    ("emulator_run", {}),
    ("emulator_step", {}),
    ("emulator_observe", {}),
    ("emulator_debug", {"detail": "compact"}),
    ("asset_import", {"kind": "sprite"}),
    ("scene_create", {"name": "Moth"}),
]
REPLIES = [
    ("emulator_step", {"frame": 5}, False),
    ("rom_build", {"success": True, "opening": {"scene": "Start"}, "rom": {"sha256": "b" * 64}}, False),
    ("rom_build", {"success": False, "diagnostics": [{"code": "ROM_BANK_OVERFLOW"}], "builder": "gbdk"}, False),
    ("script_inspect", {"revision": "r", "resourceRevision": "r", "projectRevision": "p"}, False),
    ("script_edit", {"error": "Bad event.", "code": "INVALID_EVENT", "nextStep": "Look."}, True),
    ("emulator_debug", {"error": "Off.", "code": "SOURCE_DEBUG_DISABLED"}, True),
]


def chats():
    """Each mode, and a Guided chat at its first review and with every review approved."""
    for mode in MODES:
        yield mode, Access(engines.MODRETRO, mode=mode)
    for name, approved in (("first review", ()), ("reviews approved", plan_stages.GUIDED)):
        record = {}
        record["stages"] = saved_stages(None)
        record["stages"]["approved"] = list(approved)
        yield name, Access(engines.MODRETRO, mode=modes.GUIDED, stages=plan_stages.own(record, None))


class ModRetroRecorded(unittest.TestCase):
    maxDiff = None

    def setUp(self):
        self.home = isolated_home(self)
        chat_state.reset()
        self.addCleanup(chat_state.reset)

    def tools(self, policy):
        tools = [{"name": tool.name, **tool.schema} for tool in declare.collect("backend", FEATURES).tools]
        with patch.object(catalog, "_policy", return_value=policy):
            for tool in catalog.request({"tools": tools})["request"]["tools"]:
                text = json.dumps(tool, sort_keys=True).replace(str(self.home.base), "<home>")
                yield tool["name"], hashlib.sha256(text.encode()).hexdigest()[:16]

    def pages(self, mode):
        for page in sorted(path for path in SKILLS.rglob("*") if path.is_file()):
            skill, *path = page.relative_to(SKILLS).parts
            if guides.allowed(engines.MODRETRO, {"name": f"hermretro:{skill}", "file_path": "/".join(path)}, mode=mode):
                yield page.relative_to(SKILLS).as_posix()

    def replies(self):
        for tool, data, error in REPLIES:
            result = {"structuredContent": deepcopy(data), "content": [{"type": "text", "text": "Done."}]}
            answer = {"ok": True, "engine": engines.MODRETRO, "result": {**result, "isError": error}}
            chat_state.engine_result(
                tool, {}, answer, session_id="chat", conversation_id="chat", project=lambda: "/games/Moth"
            )
            shown = json.loads(results.encode(answer, f"chromatic_{tool}", None, False))
            shown.pop("buildRef", None)
            yield [tool, shown]

    def now(self):
        tools, pages = {}, {}
        for chat, policy in chats():
            for name, digest in self.tools(policy):
                tools.setdefault(name, {}).setdefault(digest, []).append(chat)
        for mode in MODES:
            for page in self.pages(mode):
                pages.setdefault(page, []).append(mode)
        chosen = engines.of(engines.MODRETRO)
        return {
            "rules": workflow.rules(engines.MODRETRO),
            "newProject": chosen.new_project,
            "otherFormat": list(chosen.other_format),
            "calls": [[tool, chosen.worker_arguments(tool, dict(args))] for tool, args in CALLS],
            "replies": list(self.replies()),
            "pages": pages,
            "tools": tools,
        }

    @patch.object(guides.recorder, "available", return_value=False)
    def test_a_modretro_chat_is_as_recorded(self, _available):
        now = self.now()
        if os.environ.get("HERMRETRO_WRITE_EXPECTED") == "1":
            RECORDED.write_text(json.dumps(now, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        recorded = json.loads(RECORDED.read_text(encoding="utf-8"))
        for part in recorded.keys() | now.keys():
            with self.subTest(part):
                self.assertEqual(now.get(part), recorded.get(part))


if __name__ == "__main__":
    unittest.main()
