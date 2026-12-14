"""Exercise only the comparison's consent bridge. No hardware or real prompts."""

import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import Mock, patch

from tools.engine import capture_approval


class ManualComparison(unittest.TestCase):
    def setUp(self):
        self.context = Mock()
        self.context.get_config.return_value = True
        self.request = {"action": "connect", "selection": {"videoLabel": "Chromatic - Player 01", "audioId": "paired"}}
        self.dialog = self.enterContext(patch.object(capture_approval.subprocess, "check_output"))
        self.dialog.return_value = "once\n"

    def test_profile_must_resolve_inside_the_explicit_temporary_root(self):
        temporary = Path(self.enterContext(TemporaryDirectory())).resolve()
        root = temporary / "comparison"
        real = temporary / ".hermes"
        suffix = Path("profiles/hermretro")
        for folder in (root, real):
            (folder / suffix).mkdir(parents=True)
        check = capture_approval.check_profile
        check(root, root / suffix, temporary, real)
        for selected, profile in [(real, real / suffix), (root, real / suffix), (temporary, root / suffix)]:
            with self.assertRaises(SystemExit):
                check(selected, profile, temporary, real)
        (root / suffix / "config.yaml").symlink_to(real / suffix / "config.yaml")
        with self.assertRaises(SystemExit):
            check(root, root / suffix, temporary, real)

    def test_disabled_and_unknown_requests_do_not_prompt(self):
        gate = Mock()
        self.context.get_config.return_value = False
        with self.assertRaisesRegex(SystemExit, "disabled"):
            capture_approval.require_approval(self.context, self.request, gate)
        self.context.get_config.return_value = True
        with self.assertRaisesRegex(SystemExit, "No hardware approval rule"):
            capture_approval.require_approval(self.context, {"action": "unknown"}, gate)
        gate.assert_not_called()
        self.dialog.assert_not_called()

    def test_automatic_permission_cannot_stand_in_for_a_person(self):
        with self.assertRaisesRegex(SystemExit, "No interactive approval"):
            capture_approval.require_approval(self.context, self.request, Mock(return_value={"approved": True}))
        self.dialog.assert_not_called()

    def test_every_connection_and_recording_requires_both_decisions(self):
        keys = []

        def gate(tool, reason, *, rule_key, approval_callback):
            keys.append(rule_key)
            self.assertEqual(tool, "chromatic_device_capture")
            approval_callback(tool, reason)
            return {"approved": len(keys) != 4}

        capture_approval.require_approval(self.context, self.request, gate)
        self.assertIn("video and audio", self.dialog.call_args.args[0][-1])
        capture_approval.require_approval(self.context, {"action": "start_recording", "durationMs": 8000}, gate)
        self.assertIn("8 s", self.dialog.call_args.args[0][-1])
        for response in ["deny", "once"]:
            self.dialog.return_value = response
            with self.assertRaisesRegex(SystemExit, "No interactive approval"):
                capture_approval.require_approval(self.context, self.request, gate)
        self.assertEqual(len(set(keys)), 4)

    def test_batch_is_one_explicit_decision_for_the_fixed_comparison_only(self):
        request = {"action": "comparison_batch"}

        def gate(tool, reason, *, rule_key, approval_callback):
            return {"approved": approval_callback(tool, reason) == "once"}

        capture_approval.require_approval(self.context, request, gate)
        self.dialog.assert_called_once()
        prompt = self.dialog.call_args.args[0][-1]
        for detail in ("Player 01", "45 minutes", "45 seconds video only", "10 minutes with USB audio", "Accelerate"):
            self.assertIn(detail, prompt)
        for extra in ({"replay": True}, {"player": "02"}, {"durationMs": 1}):
            with self.assertRaisesRegex(SystemExit, "No hardware approval rule"):
                capture_approval.require_approval(self.context, request | extra, gate)
        with self.assertRaisesRegex(SystemExit, "No interactive approval"):
            capture_approval.require_approval(self.context, request, Mock(return_value={"approved": True}))
        self.dialog.assert_called_once()
        self.dialog.return_value = "deny"
        with self.assertRaisesRegex(SystemExit, "No interactive approval"):
            capture_approval.require_approval(self.context, request, gate)

    def test_replay_discloses_temporary_raw_video_in_the_recording_dialog(self):
        def gate(tool, reason, *, rule_key, approval_callback):
            return {"approved": approval_callback(tool, reason) == "once"}

        request = {"action": "start_recording", "durationMs": 60000, "replay": True}
        capture_approval.require_approval(self.context, request, gate)
        prompt = self.dialog.call_args.args[0][-1]
        self.assertIn("60 s", prompt)
        self.assertIn("Temporarily store raw video locally", prompt)
        self.assertIn("Core Image and Accelerate", prompt)
        request["encoders"] = True
        capture_approval.require_approval(self.context, request, gate)
        prompt = self.dialog.call_args.args[0][-1]
        self.assertIn("Temporarily store raw video locally", prompt)
        self.assertIn("H.264 and HEVC", prompt)
        self.dialog.return_value = "deny"
        with self.assertRaisesRegex(SystemExit, "No interactive approval"):
            capture_approval.require_approval(self.context, request, gate)
