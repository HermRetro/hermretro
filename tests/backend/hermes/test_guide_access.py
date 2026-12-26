"""Exercise the actual skill tree, including Hermes's unfiltered sibling index."""

import json
import re
import unittest
from unittest.mock import patch

from backend.library import Access
from backend.hermes import catalog, guides, prompt
from backend.system import engines
from tests.backend.hermes.test_skills import SKILLS


class GuideAccess(unittest.TestCase):
    def view(self, engine, request, payload, components=True, mode="guided"):
        access = Access(engine=engine, components=components, mode=mode)
        with patch.object(catalog.scope, "current", return_value=access):
            return json.loads(catalog.discovery("skill_view", request, lambda _: json.dumps(payload)))

    def test_every_page_has_an_audience_and_only_names_available_tools(self):
        for file in sorted(SKILLS.rglob("*")):
            if not file.is_file() or file.parent == SKILLS or "__pycache__" in file.parts:
                continue
            skill, *relative = file.relative_to(SKILLS).parts
            args = {"name": f"hermretro:{skill}", "file_path": "/".join(relative)}
            audience = [e for e in engines.ENGINES if guides.allowed(e, args, mode="guided")]
            self.assertTrue(audience, file)
            if file.suffix != ".md":
                continue
            for engine in audience:
                page = self.view(engine, args, {"content": file.read_text()})["content"]
                tools = set(re.findall(r"\bchromatic_([a-z_]+[a-z])\b", page))
                self.assertFalse(tools - engines.of(engine).tools, (engine, file, tools - engines.of(engine).tools))
                if skill != "game-planning":
                    reply = self.view(engine, args, {"content": file.read_text()}, mode="build_it")
                    if not guides.allowed(engine, args, mode="build_it"):
                        self.assertIn("error", reply)
                        continue
                    direct = reply["content"]
                    if engine == engines.MODRETRO:
                        self.assertNotRegex(direct, r"chromatic_(playtest|build_report)|finishRun|replayChecks", file)
                    self.assertNotRegex(
                        direct, r"chromatic_plan_|hermretro:game-planning|FIRST-BUILD|Guided review", file
                    )
                for other, chosen in engines.ENGINES.items():
                    if engine != other:
                        self.assertNotIn(f"hermretro:{chosen.guide}", page, file)

    def test_a_direct_read_cannot_reveal_other_skills_or_sibling_filenames(self):
        for skill, native, c in (
            ("pixel-art", "native-pixel-tools", "c-graphics"),
            ("rom-debugging", "stepped-playtesting", "c-checks"),
        ):
            args = {"name": f"hermretro:{skill}"}
            links = [f"references/{name}.md" for name in (native, c, "future")]
            page = (SKILLS / skill / "SKILL.md").read_text()
            banner = "[Bundle context: Sibling skills: " + ", ".join(prompt.SKILL_DESCRIPTIONS) + "]\n"
            for engine in engines.ENGINES:
                studio = engine == engines.MODRETRO
                payload = {"content": banner + page, "linked_files": {"references": links}}
                shown = self.view(engine, args, payload)
                self.assertEqual(shown["linked_files"], {"references": [links[0 if studio else 1]]})
                self.assertNotIn("Sibling skills", shown["content"])
                if engine == engines.HERMRETRO_V2:
                    page_name = "art" if skill == "pixel-art" else "play"
                    self.assertIn(f"hermretro:engine-v2 references/{page_name}.md", shown["content"])
                else:
                    self.assertIn(native if studio else c, shown["content"])
                if studio:
                    self.assertIn(f"](references/{native}.md", shown["content"])
                    self.assertNotIn("](../../", shown["content"])
                self.assertNotIn(c if studio else native, shown["content"])
                self.assertEqual(self.view(engine, {**args, "file_path": "./SKILL.md"}, payload), shown)
                denied = {**args, "file_path": links[1 if studio else 0]}
                self.assertIn("error", self.view(engine, denied, payload))

    def test_the_script_pages_are_only_for_a_guided_modretro_game(self):
        for script in ("gb-studio-routes", "gb-studio-sound"):
            page = {"name": "hermretro:game-planning", "file_path": f"references/{script}.md"}
            for engine in engines.ENGINES:
                for mode in ("guided", "unattended", "build_it"):
                    shown = engine == engines.MODRETRO and mode == "guided"
                    self.assertEqual(guides.allowed(engine, page, mode=mode), shown, (script, engine, mode))

    def test_unknown_shared_page_is_not_implicitly_available(self):
        with patch.object(guides, "_SHARED", {}):
            for engine in engines.ENGINES:
                self.assertFalse(
                    guides.allowed(engine, {"name": "hermretro:game-design", "file_path": "references/solvability.md"})
                )
