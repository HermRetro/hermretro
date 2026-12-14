import json
import shutil
import unittest

from backend.game import game_card, layout, layout_check, licence, release
from tests.support import isolated_home, make_c_game, make_project


def codes(report: dict, kind: str = "problems") -> list[tuple[str, str]]:
    return [(item["code"], item["path"]) for item in report[kind]]


class LayoutCheck(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_project(self.home.base, "Layout Game")

    def test_unknown_entries_stay_local_with_a_warning(self):
        layout.ensure(self.root)
        (self.root / "notes.txt").write_text("ideas")
        (self.root / "captures").mkdir()
        (self.root / "scratch").mkdir()  # the agent's helper scripts: a known local folder
        report = layout_check.check(self.root)
        self.assertTrue(report["ok"])
        self.assertEqual(
            [(item["code"], item["path"]) for item in report["warnings"]], [("UNKNOWN_ENTRY", "notes.txt")]
        )
        self.assertEqual(layout.kind_of(self.root, "notes.txt"), "local")
        self.assertNotIn("notes.txt", release.files(self.root, source=True))
        self.assertEqual(layout.kind_of(self.root, "scratch"), "local")

    def test_a_missing_project_or_unreadable_card_is_a_problem(self):
        (self.root / "game.json").write_text("{")
        shutil.rmtree(self.root / "project")
        codes = [item["code"] for item in layout_check.check(self.root)["problems"]]
        self.assertEqual(codes, ["NO_SOURCE", "CARD_UNREADABLE"])

    def test_the_agents_plans_and_an_older_single_file_project_fit_the_layout(self):
        self.assertEqual(layout.kind_of(self.root, "docs"), "local")
        shutil.rmtree(self.root / "project")
        (self.root / "layout-game.gbsproj").write_text(json.dumps({"name": "Layout Game", "scenes": []}))
        layout.ensure(self.root)
        self.assertEqual(layout_check.check(self.root)["problems"], [])


class CGameLayoutCheck(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = make_c_game(self.base, "Dot Run")
        game_card.scaffold(self.root, "Dot Run", license=licence.DEFAULT)

    def test_a_complete_c_game_has_no_finding(self):
        layout.ensure(self.root)
        for name in ("assets", "art", "docs", "scratch", "captures"):
            (self.root / name).mkdir(exist_ok=True)
        self.assertEqual(layout_check.check(self.root), {"ok": True, "problems": [], "warnings": []})

    def test_a_c_game_without_its_src_folder(self):
        layout.ensure(self.root)
        shutil.rmtree(self.root / "src")
        self.assertEqual(codes(layout_check.check(self.root)), [("NO_SOURCE", "src")])
        self.assertIn("src/", layout_check.check(self.root)["problems"][0]["message"])

    def test_a_stray_folder_and_gb_studio_folders_are_unknown_in_a_c_game(self):
        layout.ensure(self.root)
        for name in ("project", "plugins", "stray"):
            (self.root / name).mkdir()
        report = layout_check.check(self.root)
        self.assertTrue(report["ok"])
        self.assertEqual(
            codes(report, "warnings"),
            [("UNKNOWN_ENTRY", "plugins"), ("UNKNOWN_ENTRY", "project"), ("UNKNOWN_ENTRY", "stray")],
        )

    def test_a_c_game_that_was_not_laid_out(self):
        self.assertEqual(codes(layout_check.check(self.root)), [("NOT_LAID_OUT", "game.json")])
