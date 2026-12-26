"""A new game's recorded kind decides its instructions. Existing games use their own kind regardless of settings."""

import json
import re
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.features import FEATURES
from backend.hermes import authoring, declare, workflow
from backend.hermes import host as hermes_host
from backend.library import bindings
from backend.contributions import hooks as contributions_hooks
from backend.build import plan_stages
from backend.build.gateway import build_rpcs
from backend.system import engines
from backend.system import flags as experiments
from tests.backend.library.kind_words import foreign
from tests.support import isolated_home, make_c_game, make_project

ROOT = Path(__file__).resolve().parents[3]

C_WORDS = ("gbdk.json", "c-game-development", "graphics_to_c", "hermretro:from-scratch")
GB_STUDIO_CREATORS = ("chromatic_project_create_blank", 'template "starter"', "GB Studio")
STAGES = plan_stages.STAGES


def new_context(name: str | None, start: str, kind: str, workspace: Path | None = None) -> str:
    creator = (
        'chromatic_project_create, template "c"'
        if kind == "gbdk"
        else 'chromatic_project_create_blank or chromatic_project_create with template "starter" or "c"'
    )
    called = f' called "{name}"' if name else ""
    intro = f"[hermretro] New game{called}. Engine: {engines.of(kind).name}. "
    if start == workflow.PLAN_START:
        return intro + authoring.of(kind).development + " " + start
    if start == workflow.BUILD_START:
        start = workflow.preview(start, kind)
        if workspace:
            return f"{intro}{workflow.rules(kind)} {start} {workflow.standalone(workspace)}"
    return (
        intro + workflow.rules(kind) + f" For a new game request create exactly one new project ({creator}). " + start
    )


def game_context(title: str, root: Path, guidance: str, engine: str) -> str:
    if guidance == workflow.EDIT_GAME:
        guidance = workflow.preview(guidance, engine)
    return (
        f'[hermretro] Selected game: "{title}" ({root}). Engine: {engines.of(engine).name}. Do not create or open another project. '
        + workflow.rules(engine)
        + " "
        + guidance
    )


def review_context(approved: list[str], stage: str) -> str:
    return workflow.stage_guidance(stage) + " Approved: " + ", ".join(approved) + "."


def new_game_cases() -> dict[str, tuple[dict, bool, str]]:
    """Every New Game turn the context builder tells apart: ``(record, first turn, what it says to start)``."""
    cases = {
        "build it, first turn": ({"plan": False}, True, workflow.BUILD_START),
        "build it, later turn": ({"plan": False}, False, workflow.BUILD_START),
        "guided, first turn": ({"plan": True, "stages": {"approved": []}}, True, workflow.PLAN_START),
        "guided, later turn": ({"plan": True, "stages": {"approved": []}}, False, workflow.PLAN_START),
        "guided, every stage approved": (
            {"plan": True, "stages": {"approved": list(STAGES)}},
            False,
            workflow.PLAN_PROJECT + workflow.PLAN_BUILD + " Approved: " + ", ".join(STAGES) + ".",
        ),
    }
    for index, stage in enumerate(STAGES[1:], 1):
        approved = list(STAGES[:index])
        guidance = workflow.PLAN_PROJECT + review_context(approved, stage)
        cases[f"guided, {stage} review"] = (
            {"plan": True, "stages": {"approved": approved}},
            False,
            guidance,
        )
    return cases


class Context(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.selection = self.enterContext(mock.patch.object(experiments, "read", return_value=experiments.Selection()))
        self.chats = 0

    def start(self, on: bool, name: str | None = "Lily Run") -> dict:
        """A New Game conversation as the Build page starts it, with Custom games ``on`` or off."""
        self.chats += 1
        chat = f"new-{self.chats}"
        self.selection.return_value = experiments.Selection(engine="gbdk" if on else "gbstudio")
        ctx = mock.Mock()
        self.assertTrue(build_rpcs.rpc_build(ctx)({"action": "start", "stored": chat, "name": name})["ok"])
        return hermes_host.registry().binding_for(hermes_host.profile_identity(), [chat])[1]

    def context(self, kind: str, entry: dict, first: bool) -> str:
        registry = mock.Mock()
        registry.binding_for.return_value = (kind, entry)
        with (
            mock.patch.object(hermes_host, "registry", return_value=registry),
            mock.patch.object(hermes_host, "profile_identity", return_value=None),
            mock.patch.object(plan_stages, "answered"),
        ):
            return contributions_hooks.build_context(session_id="s", is_first_turn=first)["context"]

    def told(self, record: dict, case: tuple[dict, bool, str]) -> str:
        fields, first, _start = case
        entry = {**record, **fields}
        if "mode" in entry:
            entry["mode"] = "guided" if fields["plan"] else "build_it"
        return self.context("pending", entry, first)


class SwitchOff(Context):
    def test_every_new_game_turn_is_exactly_the_studio_rules(self):
        for name in ("Lily Run", None):
            record = self.start(False, name)
            self.assertEqual(record["kind"], "gbstudio")
            for case_name, case in new_game_cases().items():
                with self.subTest(name=name, case=case_name):
                    workspace = bindings.standalone_workspace(record)
                    self.assertIsNotNone(workspace)
                    self.assertEqual(self.told(record, case), new_context(name, case[2], "gbstudio", workspace))

    def test_modretro_offers_extensions_and_standalone_c_without_other_engines_tools(self):
        record = self.start(False)
        for case_name, case in new_game_cases().items():
            told = self.told(record, case)
            self.assertIn("ModRetro.", told, case_name)
            self.assertIn("custom C scene", told, case_name)
            self.assertIn("project-local extension", told, case_name)
            self.assertIn("standalone GBDK", told, case_name)
            if case[2] == workflow.PLAN_START:
                self.assertNotIn("hermretro:game-development", told)
                self.assertNotIn("chromatic_project_create", told)
            else:
                self.assertIn('chromatic_project_create with template "c"', told)
            for word in C_WORDS:
                self.assertNotIn(word, told, case_name)
            # A chat's C file can be in src/ without granting any of the other workflows' tools.
            path = str(bindings.standalone_workspace(record))
            self.assertEqual(foreign("gbstudio", told.replace(path, "<workspace>")), [], case_name)

    def test_a_pending_record_from_before_kinds_is_a_gb_studio_game(self):
        record = {key: value for key, value in self.start(True).items() if key not in ("kind", "engine", "mode")}
        self.assertEqual(bindings.new_game_kind(record), "gbstudio")
        for case_name, case in new_game_cases().items():
            with self.subTest(case=case_name):
                self.assertEqual(self.told(record, case), new_context("Lily Run", case[2], "gbstudio"))


class SwitchOn(Context):
    def test_every_new_game_turn_makes_it_in_c(self):
        for name in ("Lily Run", None):
            record = self.start(True, name)
            self.assertEqual(record["kind"], "gbdk")
            for case_name, case in new_game_cases().items():
                with self.subTest(name=name, case=case_name):
                    told = self.told(record, case)
                    self.assertEqual(told, new_context(name, case[2], "gbdk"))
                    self.assertIn("From Scratch.", told)
                    self.assertIn("standalone GBDK project", told)
                    self.assertNotIn("custom C scene", told)
                    if case[2] == workflow.PLAN_START:
                        self.assertNotIn("hermretro:c-game-development", told)
                        self.assertNotIn("chromatic_project_create", told)
                        self.assertIn("Engine: From Scratch", told)
                    else:
                        self.assertIn("hermretro:from-scratch", told)
                    for word in GB_STUDIO_CREATORS:
                        self.assertNotIn(word, told)
                    self.assertEqual(foreign("gbdk", told), [])

    def test_stage_procedures_live_in_the_review_reference(self):
        review = (ROOT / "skills/game-planning/references/review.md").read_text()
        for stage in set(STAGES).union(plan_stages.GUIDED):
            self.assertIn(f"| `{stage}` |", review)
            self.assertIn(f"Stage: {stage}.", workflow.stage_guidance(stage))
        for tool in ("chromatic_asset_import", "chromatic_graphics_preview_scene", "chromatic_graphics_to_c"):
            self.assertNotIn(tool, review)
        studio = (ROOT / "skills/game-development/references/tools/handing-over.md").read_text()
        self.assertIn("chromatic_asset_import", studio)
        self.assertIn("chromatic_graphics_preview_scene", studio)
        graphics = (ROOT / "skills/pixel-art/references/c-graphics.md").read_text()
        self.assertIn("chromatic_graphics_to_c", graphics)
        self.assertIn("capture the running level or draw its map as a PNG", graphics)

    def test_flipping_it_after_the_start_changes_nothing_for_that_game(self):
        for on in (True, False):
            with self.subTest(on=on):
                record = self.start(on)
                before = {name: self.told(record, case) for name, case in new_game_cases().items()}
                with mock.patch.object(
                    experiments, "read", return_value=experiments.Selection(engine="gbstudio" if on else "gbdk")
                ):
                    after = {name: self.told(record, case) for name, case in new_game_cases().items()}
                self.assertEqual(after, before)
                self.assertEqual(next(iter(before.values())).count("chromatic_project_create, template"), int(on))

    def test_a_second_start_of_the_conversation_keeps_its_kind_and_plan(self):
        read = self.selection
        build = build_rpcs.rpc_build(mock.Mock())
        self.selection.return_value = experiments.Selection(engine="gbdk")
        first = build({"action": "start", "stored": "again", "name": "Lily Run", "plan": True})
        before = hermes_host.registry().binding_for(hermes_host.profile_identity(), ["again"])[1]
        self.selection.return_value = experiments.Selection(engine="gbstudio")
        read.reset_mock()
        second = build({"action": "start", "stored": "again", "name": "Bee Garden", "plan": False})
        read.assert_not_called()
        after = hermes_host.registry().binding_for(hermes_host.profile_identity(), ["again"])[1]
        self.assertEqual(second, first)
        self.assertEqual(after, before)
        self.assertEqual((after["kind"], after["plan"]), ("gbdk", True))
        self.assertIsNotNone(plan_stages.state(before))
        self.assertEqual(plan_stages.state(after), plan_stages.state(before))


class ExistingGame(Context):
    def setUp(self):
        super().setUp()
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)

    def game(self, root: Path, first: bool = True, **entry) -> dict[str, str]:
        """The game's context under each new game default."""
        found = {}
        for flags in ("", "custom_games"):
            with mock.patch.object(
                experiments, "read", return_value=experiments.Selection(engine="gbdk" if flags else "gbstudio")
            ):
                found[flags] = self.context("game", {"title": "Dot Run", "projectRoot": str(root), **entry}, first)
        self.assertEqual(found[""], found["custom_games"], "the switch is not read for a game that exists")
        return found[""]

    def without_source(self, name: str, card: dict) -> Path:
        root = self.base / name
        (root / "build").mkdir(parents=True)
        (root / "build" / "game.gbc").write_bytes(b"\0" * 32)
        (root / "game.json").write_text(json.dumps({"title": "Dot Run", **card}))
        return root

    def cases(self) -> dict[str, tuple[dict, bool, str]]:
        cases = {
            "first turn": ({}, True, workflow.EDIT_GAME),
            "presented": ({"presented": {"t": 2}}, False, workflow.EDIT_GAME),
        }
        for index, stage in enumerate(STAGES[1:], 1):
            approved = list(STAGES[:index])
            cases[f"{stage} review"] = (
                {"stages": {"approved": approved}},
                False,
                review_context(approved, stage),
            )
        return cases

    def test_a_gb_studio_game_hears_the_studio_rules(self):
        root = make_project(self.base)
        for name, (entry, first, guidance) in self.cases().items():
            with self.subTest(case=name):
                told = self.game(root, first, **entry)
                self.assertEqual(told, game_context("Dot Run", root, guidance, "gbstudio"))
                for word in C_WORDS:
                    self.assertNotIn(word, told)

    def test_modretro_c_games_keep_chromatic_guidance(self):
        root = make_c_game(self.base)
        told = self.game(root, engine=engines.MODRETRO_C, kind="gbdk", mode="build_it")
        self.assertEqual(told, game_context("Dot Run", root, workflow.EDIT_GAME, engines.MODRETRO_C))
        self.assertIn("gbdk.json", told)
        self.assertIn("sourcePath", told)
        self.assertIn("hermretro:game-development", told)
        for word in ("hermretro:from-scratch", "hermretro:c-game-development", "chromatic_graphics_to_c", "GB Studio"):
            self.assertNotIn(word, told)

    def test_a_c_game_hears_the_rules_for_c(self):
        root = make_c_game(self.base)
        for name, (entry, first, guidance) in self.cases().items():
            with self.subTest(case=name):
                told = self.game(root, first, **entry)
                self.assertEqual(told, game_context("Dot Run", root, guidance, "gbdk"))
                self.assertEqual(foreign("gbdk", told), [])

    def test_a_game_without_its_source_hears_the_rules_of_the_kind_its_card_records(self):
        older = self.without_source("older", {})
        self.assertEqual(self.game(older), game_context("Dot Run", older, workflow.EDIT_GAME, "gbstudio"))
        c_game = self.without_source("c", {"kind": "gbdk"})
        self.assertEqual(self.game(c_game), game_context("Dot Run", c_game, workflow.EDIT_GAME, "gbdk"))

    def test_the_c_rules_keep_a_game_in_its_kind(self):
        for word in ("src/", "gbdk.json", "chromatic_rom_build", "chromatic_graphics_to_c", "build/game.gbc"):
            self.assertIn(word, workflow.rules("gbdk") + C_SKILL)
        self.assertIn("Keep that kind even when blocked", workflow.SYSTEM_PROMPT_SECTION)

    def test_shared_guidance_needs_no_engine_override(self):
        planning = (ROOT / "skills" / "game-planning" / "SKILL.md").read_text(encoding="utf-8")
        for kind in engines.ENGINES:
            self.assertEqual(foreign(kind, workflow.SYSTEM_PROMPT_SECTION), [])
            self.assertEqual(foreign(kind, planning.split("\n---\n", 1)[1]), [])
            for entry, _first, guidance in self.cases().values():
                if "stages" in entry:
                    self.assertIn("chromatic_plan_review", guidance)
                    self.assertIn("with no build report", guidance)
                    self.assertNotIn("chromatic_build_report", guidance)
                    self.assertEqual(foreign(kind, guidance), [])
            for stage in ("style", "art", "title", "cover"):
                self.assertIn("hermretro:pixel-art", workflow.stage_guidance(stage))


C_SKILL = (ROOT / "skills/c-game-development/SKILL.md").read_text()


class TrueNames(unittest.TestCase):
    """What a game written in C is told names only what is there: tools, their arguments and templates, the skill, and
    what graphics_to_c's use and a failed build's diagnostics give."""

    TEXTS = (
        workflow.rules("gbdk"),
        C_SKILL,
        *(engine.new_project for engine in engines.ENGINES.values()),
        *(engine.other_format[1] for engine in engines.ENGINES.values()),
    )

    def test_every_tool_argument_template_and_skill_named_exists(self):
        schemas = {tool.name: tool.schema for tool in declare.collect("backend", FEATURES).tools}
        templates = schemas["chromatic_project_create"]["parameters"]["properties"]["template"]["enum"]
        for text in self.TEXTS:
            for name in re.findall(r"\bchromatic_\w+", text):
                self.assertIn(name, schemas, text)
            for name, argument in re.findall(r"(chromatic_\w+) \((\w+)\)", text):
                self.assertIn(argument, schemas[name]["parameters"]["properties"], text)
            for template in re.findall(r'template "(\w+)"', text):
                self.assertIn(template, templates, text)
            for skill in re.findall(r"hermretro:([\w-]+)", text):
                self.assertTrue((ROOT / "skills" / skill / "SKILL.md").is_file(), skill)

    def test_what_graphics_to_c_and_a_failed_build_give_is_what_the_rules_say(self):
        schemas = {tool.name: tool.schema for tool in declare.collect("backend", FEATURES).tools}
        converter = schemas["chromatic_graphics_to_c"]["description"]
        for function in ("load_<name>", "show_<name>"):
            self.assertIn(function, C_SKILL)
            self.assertIn(function, converter)
        diagnostics = (ROOT / "engine" / "src" / "build" / "c-diagnostics.js").read_text(encoding="utf-8")
        self.assertIn("code and suggestedAction", C_SKILL)
        for field in ("code", "suggestedAction"):
            self.assertIn(f"{field}:", diagnostics)


if __name__ == "__main__":
    unittest.main()
