"""A reopened game's previous check names always describe a particular compiled cartridge."""

import hashlib
import unittest

from backend.broker.broker import Lane
from backend.game import freshness
from backend.library import games, verification
from tests.backend.broker.bare import bare_broker
from tests.support import isolated_home, make_rom


class Verification(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = self.base / "game"
        self.rom = self.root / "build/game.gbc"
        self.routes = self.root / "play-routes.json"
        self.src = self.root / "src/main.c"
        self.rom.parent.mkdir(parents=True)
        self.src.parent.mkdir()
        (self.root / "gbdk.json").write_text('{"name":"Workshop","hermretro":3}')
        self.src.write_text("void main(void){}")
        self.rom.write_bytes(make_rom())
        self.sha = hashlib.sha256(self.rom.read_bytes()).hexdigest()
        self.report = {
            "romSha256": self.sha,
            "results": [{"name": "traverse", "status": "passed", "frame": 200}],
            "regression": {"systems": ["motion"], "focus": ["traverse"]},
        }
        self.result = {
            "success": True,
            "outputPath": str(self.rom),
            "rom": {"sha256": self.sha},
            "verification": "passed",
            "routeChecks": self.report,
        }

    def lane(self):
        broker = bare_broker(state_dir=self.base / "broker", games=games.Registry(self.base / "lib"))
        lane = Lane(("hermretro", "opening"))
        lane.observer = broker.record_game
        lane.selected_root = str(self.root)
        return lane

    def record(self):
        lane = self.lane()
        lane.remember(
            "rom_build",
            "runtime",
            {"structuredContent": self.result},
            1.5,
            {},
            build_sources=freshness.c_source_digest(self.root),
        )

    def inspect(self, version=3):
        result = {"projectRoot": str(self.root), "format": "c", "settings": {"runtimeVersion": version}}
        self.lane().remember("project_inspect", "read", {"structuredContent": result}, 0.1, {"summary": True})
        return result.get("lastVerification")

    def test_reopening_only_shows_matched_outcomes(self):
        self.record()
        self.assertEqual(
            self.inspect(),
            {"romSha256": self.sha, "status": "passed", "passed": ["traverse"], "changedSystems": ["motion"]},
        )
        self.assertIsNone(self.inspect(2))
        self.src.write_text("void main(void){for(;;){}}")
        self.assertEqual(self.inspect(), {"status": "outdated", "changed": "sources"})
        self.record()
        self.rom.write_bytes(make_rom(fill=23))
        self.assertEqual(self.inspect(), {"status": "outdated", "changed": "rom"})

    def test_file_routes_are_checked_separately_and_have_no_replay_authority(self):
        self.record()
        self.routes.write_text('{"via":[{"inputs":"a:5"}]}')
        self.assertEqual(self.inspect(), {"status": "outdated", "changed": "routes"})
        self.report["routesSha256"] = hashlib.sha256(self.routes.read_bytes()).hexdigest()
        self.report["results"] = [{"name": "via", "status": "failed", "problem": "private trace"}]
        self.result["verification"] = "failed"
        self.record()
        self.assertEqual(self.inspect()["failed"], ["via"])
        self.assertNotIn("private", str(self.inspect()))
        self.routes.write_text("{}")
        self.assertEqual(self.inspect(), {"status": "outdated", "changed": "routes"})

    def test_every_check_in_a_full_game_report_survives_reopening(self):
        names = [f"visit{i}" for i in range(32)]
        self.report["results"] = [{"name": name, "status": "passed"} for name in names]
        self.record()
        self.assertEqual(self.inspect()["passed"], names)
        self.report["results"].append({"name": "more", "status": "passed"})
        self.assertIsNone(verification.summary(self.result, self.sha))

    def test_a_wrong_rom_unknown_status_or_unbounded_names_cannot_be_reused(self):
        self.assertIsNone(verification.summary(self.result, "c" * 64))
        for changes in [
            {"status": "failed"},
            {"status": "other"},
            {"name": "../path"},
            {"name": "z" * 33},
        ]:
            self.report["results"] = [{"status": "passed", "name": "cross", **changes}]
            self.assertIsNone(verification.summary(self.result, self.sha))
