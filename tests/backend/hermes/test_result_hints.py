"""Check exact ROM evidence when reducing V3 build messages sent to the agent."""

import copy
import json
import unittest

from backend.hermes import file_feedback

from .test_file_feedback import pair

SHA = "c1" * 32
SCREEN = {"step": 2, "image": 1, "frame": 74}


def run(name, **changes):
    return {"name": name, "status": "passed", "frame": 74, "source": "fixed", **changes}


def build(rows, **changes):
    return {
        "builder": "gbdk",
        "verification": "passed",
        "success": True,
        "outputPath": "game.gbc",
        "rom": {"path": "game.gbc", "sha256": SHA, "sizeBytes": 65536},
        "routeChecks": {"romSha256": SHA, "results": rows},
        **changes,
    }


def messages(value, **options):
    payload = json.dumps({"structuredContent": value}, separators=(",", ":"))
    out = pair("chromatic_rom_build", payload)
    out[0]["tool_calls"][0]["function"]["arguments"] = options
    return out


def result(message):
    return json.loads(message["content"])["structuredContent"]


class CheckedBuildHints(unittest.TestCase):
    def test_plain_passes_stay_attached_to_this_rom_and_their_own_images(self):
        rich = [
            run("warning", sprites={"peak": 12}),
            run("failure", status="failed", expected={"hp": 3}, observed={"hp": 0}, screens=[SCREEN]),
            run("file", source="file"),
            run("sweeps", source="timing", passed=8, tested=9),
            run("alternate", source="replay"),
            run("dense", screens=[SCREEN, SCREEN]),
            run("prior", screens=[{**SCREEN, "frame": 73}]),
            run("debug", screens=[{**SCREEN, "debug": True}]),
            run("sync", source="sync"),
            run("saved", source="reboot"),
        ]
        value = build(
            [run("pick"), run("win", screens=[SCREEN]), *rich],
            verification="failed",
            logPath="game.log",
            diagnostics=[{"code": "COMPILER_WARNING"}],
        )
        value["routeChecks"]["regression"] = {"systems": ["contact"]}
        full = messages(value)
        before = copy.deepcopy(full)
        answer = result(file_feedback.compact(full, studio=True)[1])
        checks = answer["routeChecks"]
        self.assertEqual(checks["fixedPassed"], {"pick": {"frame": 74}, "win": SCREEN})
        self.assertEqual(checks["results"], rich)
        self.assertTrue(checks["forBuiltRom"])
        self.assertEqual(checks["regression"], value["routeChecks"]["regression"])
        self.assertEqual(answer["rom"], {"sha256": SHA, "sizeBytes": 65536})
        for key in ("outputPath", "diagnostics", "logPath", "verification", "success"):
            self.assertEqual(answer[key], value[key])
        self.assertEqual(full, before)

    def test_preserve_ambiguous_receipts_other_runtimes_and_full_detail(self):
        rows = [run("start"), run("exit")]
        for value in [
            build([run("start"), run("start")]),
            build([*rows, None]),
            build(rows, verification="error"),
            build(rows, rom={"sha256": "b1" * 32}),
            build(rows, routeChecks={"results": rows}),
            build(rows, routeChecks={"results": rows, "romSha256": SHA, "fixedPassed": {"old": {}}}),
            build(rows, routeChecks={"results": rows, "romSha256": "short"}, rom={"sha256": "short"}),
        ]:
            with self.subTest(value=value):
                raw = messages(value)
                self.assertEqual(file_feedback.compact(raw, studio=True), raw)
        full = messages(build(rows), detail="full")
        self.assertEqual(file_feedback.compact(full, studio=True), full)
        normal = messages(build(rows))
        self.assertEqual(file_feedback.compact(normal), normal)

    def test_compact_check_batch_keeps_frames_and_is_independent_of_previous_builds(self):
        rows = [run("route" + str(n), frame=100 + n) for n in range(32)]
        first = messages(build(rows))
        second = messages(build([run("next")], rom={"path": "copy.gbc", "sha256": SHA}))
        short = file_feedback.compact(first + second, studio=True)
        self.assertLess(len(short[1]["content"]), len(first[1]["content"]) // 2)
        self.assertEqual(result(short[1])["routeChecks"]["fixedPassed"]["route31"], {"frame": 131})
        self.assertEqual(result(short[3])["routeChecks"]["fixedPassed"], {"next": {"frame": 74}})
        self.assertEqual(result(short[3])["rom"]["path"], "copy.gbc")
