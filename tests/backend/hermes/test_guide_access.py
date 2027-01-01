"""Exercise the actual skill tree, including Hermes's unfiltered sibling index."""

import json
import re
import unittest
from unittest.mock import patch

from backend.build import modes
from backend.features import FEATURES
from backend.library import Access
from backend.hermes import authoring, catalog, declare, guides, prompt
from backend.system import engines
from tests.acceptance.studio import schema_problem
from tests.backend.hermes.test_skills import SKILLS


class GuideAccess(unittest.TestCase):
    def test_recording_help_is_scoped_to_v3_and_covers_the_text_only_path(self):
        args = {"name": "hermretro:rom-debugging", "file_path": "references/recorded-playtesting.md"}
        original = (SKILLS / "rom-debugging" / args["file_path"]).read_text()
        short = self.view(engines.HERMRETRO_V3, args, {"content": original})["content"]
        self.assertLess(len(short), 3200)
        for term in ("recordingSpan", "recordingPath", "chromatic_emulator_review", "rect", "archive"):
            self.assertIn(term, short)
        self.assertEqual(self.view(engines.HERMRETRO_V2, args, {"content": original})["content"], original)

    def test_only_v3_advertises_typed_starters_and_checks_nested_arguments(self):
        tools = [tool.schema for tool in declare.collect("backend", FEATURES).tools]
        args = {"names": ["new:local.shop"], "events": {"charge": ["balance:field", "price:u8"]}}
        calls = {
            "add": args,
            "validate": args,
            "save": {"name": "local.shop"},
            "list": {"inventory": {"folder": "game"}},
        }
        for action, request in calls.items():
            raw = next(t for t in tools if t["name"] == "chromatic_component_" + action)
            self.assertIsNone(schema_problem(raw["parameters"], request, action))
        for engine in (engines.HERMRETRO_V3, engines.HERMRETRO_V2, engines.HERMRETRO):
            policy = Access(engine=engine, mode=modes.BUILD)
            schemas = {tool["name"]: tool["parameters"] for tool in catalog._tools(tools, policy)}
            for action, request in calls.items():
                with self.subTest(engine=engine, action=action):
                    schema = schemas["chromatic_component_" + action]
                    problem = schema_problem(schema, request, action)
                    self.assertEqual(problem is None, engine == engines.HERMRETRO_V3, problem)
                    if action in ("add", "validate"):
                        self.assertIsNotNone(schema_problem(schema, {**args, "events": {"pay": [123]}}, action))

    def test_v3_inline_tool_examples_use_the_build_profile_parameters(self):
        policy = Access(engine=engines.HERMRETRO_V3, mode=modes.BUILD)
        tools = [tool.schema for tool in declare.collect("backend", FEATURES).tools]
        schemas = {tool["name"]: tool["parameters"] for tool in catalog._tools(tools, policy)}
        seen = set()
        for path in sorted((SKILLS / "engine-v3").rglob("*.md")):
            for name, example in re.findall(r"`(chromatic_\w+) (\{[^`]*\})`", path.read_text()):
                with self.subTest(page=path.name, tool=name):
                    self.assertIn(name, schemas)
                    self.assertIsNone(schema_problem(schemas[name], json.loads(example), name))
                    seen.add(name)
        self.assertTrue({"chromatic_component_search", "chromatic_component_list", "chromatic_rom_build"} <= seen)

    def test_v3_entry_reaches_every_reference_without_a_second_directory_listing(self):
        engine = engines.HERMRETRO_V3
        root = SKILLS / "engine-v3"
        pages = {str(path.relative_to(root)) for path in (root / "references").glob("*.md")}
        args = {"name": "hermretro:engine-v3"}
        entry = (root / "SKILL.md").read_text()
        guide = self.view(engine, args, {"content": entry, "linked_files": {"references": sorted(pages)}})
        self.assertFalse(guide.get("linked_files"))
        self.assertIn("chromatic_project_create", guide["content"])
        # Shared jobs such as planning have their own entry points and mode restrictions.
        local = set(authoring.of(engine, True).local_pages.values())
        queue = [root / "SKILL.md"]
        visited = set()
        while queue:
            page = queue.pop()
            if page in visited:
                continue
            visited.add(page)
            for link in re.findall(r"\]\(([^#)]+\.md)(?:#[^)]+)?\)", page.read_text()):
                target = page.parent / link
                path = target.relative_to(root).as_posix()
                self.assertTrue(guides.allowed(engine, {**args, "file_path": path}, True, modes.BUILD), path)
                queue.append(target)
        self.assertEqual(pages - local, {str(p.relative_to(root)) for p in visited if p.name != "SKILL.md"})

    def test_chromatic_index_and_skill_list_show_the_same_scoped_descriptions(self):
        labels = prompt.SKILL_DESCRIPTIONS
        unrelated = f"Other plugin: {labels['game-development']}\n"
        index = unrelated + "".join(f"- hermretro:{name}: {label}\n" for name, label in labels.items())
        for engine in engines.PROFILES:
            policy = Access(engine=engine, mode=modes.BUILD)
            for installed in (False, True):
                with (
                    self.subTest(engine=engine, installed=installed),
                    patch.object(guides.recorder, "available", return_value=installed),
                    patch.object(catalog.scope, "current", return_value=policy),
                ):
                    text = catalog._system_text(index, policy)
                    self.assertTrue(text.startswith(unrelated))
                    shown = json.loads(catalog.discovery("skills_list", {}, self.fail))["skills"]
                    for row in shown:
                        name, description = row["name"], row["description"]
                        self.assertIn(f"- {name}: {description}\n", text)
                        short = name.partition(":")[2]
                        if short in authoring.of(engine).descriptions:
                            page = self.view(
                                engine,
                                {"name": name},
                                {"content": "Skill", "description": labels[short]},
                                mode=modes.BUILD,
                            )
                            self.assertEqual(page["description"], description)
                        if engine == engines.MODRETRO and installed and short in authoring.CHROMATIC_DESCRIPTIONS:
                            self.assertEqual(description, authoring.CHROMATIC_DESCRIPTIONS[short])
                        if not engines.of(engine).native_chat:
                            self.assertEqual(description, labels[short])
                        if short == "deployment":
                            self.assertEqual(
                                "capture its USB video feed" in description,
                                installed and engines.of(engine).native_chat,
                            )

    def view(self, engine, request, payload, components=True, mode="guided"):
        access = Access(engine=engine, components=components, mode=mode)
        with patch.object(catalog.scope, "current", return_value=access):
            return json.loads(catalog.discovery("skill_view", request, lambda _: json.dumps(payload)))

    @patch.object(guides.recorder, "available", return_value=True)
    def test_every_page_has_an_audience_and_only_names_available_tools(self, _available):
        for file in sorted(SKILLS.rglob("*")):
            if not file.is_file() or file.parent == SKILLS or "__pycache__" in file.parts:
                continue
            skill, *relative = file.relative_to(SKILLS).parts
            args = {"name": f"hermretro:{skill}", "file_path": "/".join(relative)}
            audience = [e for e in engines.PROFILES if guides.allowed(e, args, mode="guided")]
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
                    if engines.of(engine).native_chat:
                        self.assertNotRegex(direct, r"chromatic_(playtest|build_report)|finishRun|replayChecks", file)
                    self.assertNotRegex(
                        direct, r"chromatic_plan_|hermretro:game-planning|FIRST-BUILD|Guided review", file
                    )
                for chosen in engines.ENGINES.values():
                    if engines.of(engine).guide != chosen.guide:
                        self.assertNotIn(f"hermretro:{chosen.guide}", page, file)

    def test_capture_guide_follows_recorder_availability_for_all_read_paths(self):
        capture = "references/chromatic-capture.md"
        args = {"name": "hermretro:deployment"}
        index = {"content": "Shared guide", "linked_files": {"references": [capture]}}
        for engine in engines.PROFILES:
            for installed in (False, True):
                with (
                    self.subTest(engine=engine, installed=installed),
                    patch.object(guides.recorder, "available", return_value=installed),
                ):
                    if not engines.of(engine).studio_metadata:
                        self.assertIn("error", self.view(engine, args, index))
                        self.assertIn("error", self.view(engine, {**args, "file_path": capture}, {}))
                        continue
                    show = installed and engines.of(engine).native_chat
                    entry = self.view(engine, args, index)
                    self.assertEqual(capture in entry["content"], show)
                    self.assertEqual(capture in entry["linked_files"].get("references", []), show)
                    page = self.view(engine, {**args, "file_path": capture}, {"content": "Recording"})
                    self.assertEqual("content" in page, show)
                    if engines.of(engine).native_chat:
                        direct = "references/chromatic.md"
                        raw = (SKILLS / "deployment" / direct).read_text()
                        reply = self.view(engine, {**args, "file_path": direct}, {"content": raw})
                        self.assertEqual("chromatic-capture.md" in reply["content"], show)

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
                studio = engines.of(engine).format == "gbstudio"
                payload = {"content": banner + page, "linked_files": {"references": links}}
                shown = self.view(engine, args, payload)
                self.assertEqual(shown["linked_files"], {"references": [links[0 if studio else 1]]})
                self.assertNotIn("Sibling skills", shown["content"])
                if engines.of(engine).game_checks:
                    page_name = "art" if skill == "pixel-art" else "play"
                    self.assertIn(f"hermretro:{engines.of(engine).guide} references/{page_name}.md", shown["content"])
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
