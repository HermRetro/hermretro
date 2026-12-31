"""The local export boundary, including interrupted transfers and standalone players."""

import base64
import errno
import hashlib
import re
import zipfile
from pathlib import Path
from unittest import mock

from backend.game import release
from backend.library.gateway import jobs
from backend.publish import publish_github
from backend.publish.gateway import export_game, publish_scan, share_rpcs
from backend.toolchain import player_runtime
from tests.backend.publish.publish_fakes import PublishBase
from tests.support import direct_receipt, record_build


class ExportRecovery(PublishBase):
    def preview(self, **options):
        return self.call(action="preview", destination=str(self.home.base), **options)

    def test_web_game_is_self_contained_pinned_and_uses_no_network_or_project_scripts(self):
        runtime = b"fixture-runtime"
        before = self.folder_bytes()
        with (
            mock.patch.object(publish_github, "find_gh", side_effect=AssertionError),
            mock.patch.object(player_runtime, "runtime", return_value=runtime),
        ):
            for fmt in ("zip", "folder"):
                result = self.preview(format=fmt, mode="web")
                self.assertTrue(result["ok"], result)
                self.assertEqual([f["path"] for f in result["manifest"]], ["index.html"])
                self.assertTrue(result["name"].endswith("-web"))
                self.assertNotIn("CARD", [w["code"] for w in result["warnings"]])
                self.assertEqual(result["entryPoint"], "index.html")
                self.assertIsNone(result["rom"])
                saved = self.call(action="export", review=result["review"])
                self.assertTrue(saved["ok"], saved)
                path = Path(saved["path"])
                if fmt == "zip":
                    with zipfile.ZipFile(path) as archive:
                        self.assertEqual(archive.namelist(), ["index.html"])
                        content = archive.read("index.html")
                else:
                    content = (path / "index.html").read_bytes()
                self.assertEqual(hashlib.sha256(content).hexdigest(), result["manifest"][0]["sha256"])
                page = content.decode()
                self.assertNotIn("Hello Color", page)
                self.assertNotIn(str(self.home.base), page)
                self.assertNotIn("<script src=", page)
                # Both scripts share a scope. The runtime calls back on the player for serial I/O.
                scripts = re.findall(r"<script>(.*?)</script>", page, re.S)
                self.assertEqual(len(scripts), 1)
                self.assertIn("emulator.serialCallback", scripts[0])
                self.assertIn("let emulator", scripts[0])
                self.assertNotIn("parent.postMessage", page)
                self.assertIn("Permission is hereby granted", page)
                for name, data in (("runtime", runtime), ("cartridge", before["build/game.gbc"])):
                    encoded = re.search(f'id="{name}">([^<]+)</script>', page)[1]
                    self.assertEqual(base64.b64decode(encoded, validate=True), data)
        self.assertEqual(before, self.folder_bytes())

    def test_web_reuses_only_verified_player_settings_and_pins_them(self):
        receipt = direct_receipt(self.root)
        receipt["config"]["customControls"]["a"] = ["v", "</script>"]
        record_build(self.root, directPlayer=receipt)
        with mock.patch.object(player_runtime, "runtime", return_value=b"player"):
            preview = self.preview(mode="web", name="custom")
            self.assertTrue(preview["ok"], preview)
            receipt["config"]["customControls"]["a"][0] = "q"
            record_build(self.root, directPlayer=receipt)
            self.assertEqual(self.call(action="export", review=preview["review"])["code"], "REVIEW_CHANGED")
            preview = self.preview(mode="web", name="custom")
            saved = self.call(action="export", review=preview["review"])
            html = (Path(saved["path"]) / "index.html").read_text()
            self.assertIn('"colorCorrection": "none"', html)
            self.assertIn(r'"a": ["q", "\u003c/script>"]', html)
            self.assertIn("body {background:#123456}", html)
            self.assertNotIn("Bolt &", html)
            self.assertNotIn("rom/bolt.gbc", html)
            receipt["sourceRevision"] = "f" * 64
            record_build(self.root, directPlayer=receipt)
            preview = self.preview(mode="web", name="default")
            saved = self.call(action="export", review=preview["review"])
            html = (Path(saved["path"]) / "index.html").read_text()
            self.assertIn('"colorCorrection": "default"', html)
            self.assertNotIn("body {background:#123456}", html)

    def test_invalid_destinations_and_names_skip_packaging(self):
        with mock.patch.object(export_game.package, "prepare", side_effect=AssertionError):
            for name in ("", " ", " Game", "Game ", "..", "a/b", "a\\b", 0, "星" * 81):
                self.assertEqual(self.preview(name=name)["code"], "BAD_PARAMS", name)
            for folder in (
                "",
                "relative",
                "~missing-hermretro-account/subfolder",
                str(self.root),
                str(self.root / "README.md"),
            ):
                answer = self.call(action="preview", destination=folder)
                self.assertEqual(answer["code"], "BAD_PARAMS", folder)

    def test_large_files_can_stop_mid_scan_without_changing_line_numbers(self):
        sample = "a\r\nb\rc\nd\ve\ff\x1cg\x1dh\x1ei\x85j\u2028k\u2029\nlast"
        self.assertEqual(list(publish_scan._lines(sample)), sample.splitlines())
        for name, data in (("level.c", b"walking\n"), ("sprites.png", b"walking\0")):
            (self.root / name).write_bytes(data * 1024)
            stop = jobs.JobError("CANCELLED", "Sharing cancelled.")
            with mock.patch.object(publish_scan, "line_findings", return_value=[]) as inspect:
                with self.assertRaises(jobs.JobError) as raised:
                    publish_scan.scan(self.root, [name], checkpoint=mock.Mock(side_effect=[None, None, stop]))
                self.assertEqual(raised.exception.code, "CANCELLED")
                self.assertTrue(0 < inspect.call_count < 1024)

    def test_large_agent_preview_lists_all_paths_without_per_file_hashes(self):
        files = [f"scene{i}.gbsres" for i in range(40)]
        for name in files:
            (self.root / "project" / name).write_text("{}")
        self.rebuild()
        with mock.patch.object(release, "payload_digest", wraps=release.payload_digest) as digest:
            review = self.preview(mode="source", format="zip", name="Share.ZIP")
        self.assertEqual(digest.call_count, 1)
        self.assertTrue(review["ok"], review)
        self.assertNotIn("manifest", review)
        self.assertTrue(set(files) <= set(review["paths"]["project"]))
        saved = self.call(action="export", review=review["review"])
        self.assertTrue(saved["ok"], saved)
        self.assertEqual(Path(saved["path"]).name, "Share.ZIP")
        with zipfile.ZipFile(saved["path"]) as archive:
            self.assertEqual(len(archive.namelist()), review["files"])
            self.assertEqual(sum(item.file_size for item in archive.infolist()), review["bytes"])
            names = {str(Path(folder) / name) for folder, names in review["paths"].items() for name in names}
            self.assertEqual(names, set(archive.namelist()))

    def test_web_is_local_only_and_never_passed_to_github(self):
        with mock.patch.object(publish_github, "find_gh", side_effect=AssertionError):
            answer = self.call(action="check", mode="web", changes="Share the game.")
            self.assertEqual(answer["code"], "INVALID_ARGUMENTS")
            self.assertNotIn("review", answer)

    def test_missing_runtime_and_outdated_build_never_issue_a_web_review(self):
        with mock.patch.object(player_runtime, "runtime", return_value=None):
            answer = self.preview(mode="web")
            self.assertNotIn("review", answer)
            self.assertIn("NO_PLAYER", [p["code"] for p in answer["blocking"]])
        (self.root / "build/game.gbc").unlink()
        with mock.patch.object(player_runtime, "runtime", side_effect=AssertionError):
            answer = self.preview(mode="web")
            self.assertNotIn("review", answer)
            self.assertIn("NO_ROM", [p["code"] for p in answer["blocking"]])
        self.assertTrue(self.preview(mode="source")["ok"])

    def test_new_player_or_changed_destination_requires_review(self):
        with mock.patch.object(player_runtime, "runtime", side_effect=[b"first", b"second"]):
            check = self.preview(mode="web")
            self.assertEqual(self.call(action="export", review=check["review"])["code"], "REVIEW_CHANGED")
            self.assertFalse(Path(check["path"]).exists())
        existing = self.home.base / "Comet.zip"
        existing.write_bytes(b"original")
        (self.home.base / "Comet-2.zip").mkdir()
        conflict = self.preview(format="zip", name="Comet.zip")
        self.assertEqual(conflict["availableName"], "Comet-3")
        self.assertNotIn("review", conflict)
        review = self.preview(format="zip", name=conflict["availableName"])
        path = Path(review["path"])
        path.write_bytes(b"other export")
        refused = self.call(action="export", review=review["review"])
        self.assertEqual(refused["code"], "REVIEW_CHANGED")
        self.assertEqual(path.read_bytes(), b"other export")
        self.assertEqual(existing.read_bytes(), b"original")

    def test_cancel_during_compression_or_copy_removes_staging_and_keeps_destination_clear(self):
        src = self.home.base / "copy"
        src.mkdir()
        data = b"x" * (1024 * 1024)
        (src / "large").write_bytes(data)
        manifest = [{"path": "large", "size": len(data), "sha256": hashlib.sha256(data).hexdigest()}]
        for zipped in [False, True]:
            events = []

            def announce(_, row, events=events):
                events.append(row)
                if row.get("percent") == 25:
                    jobs.cancel_share(row["id"], self.game_id)

            job = jobs.Job("export", {"kind": "export", "game": self.game_id}, None, announce)
            target = self.home.base / "result"
            with (
                mock.patch.dict(jobs._jobs, {job.id: job}),
                mock.patch.object(jobs.time, "monotonic", side_effect=[1, 2, 3]),
            ):
                with self.assertRaises(jobs.JobError) as raised:
                    export_game._write(src, manifest, target, zipped, job)
            self.assertEqual(raised.exception.code, "CANCELLED")
            self.assertEqual([row["percent"] for row in events], [0, 25])
            self.assertFalse(target.exists())
            self.assertFalse(job.committed)
            self.assertEqual(list(target.parent.glob(".hermretro-export-*")), [])

    def test_parallel_confirm_does_not_consume_second_review(self):
        params = {"id": self.game_id, "kind": "export", "destination": str(self.home.base)}
        self.enterContext(mock.patch("backend.hermes.host.serves_studio", return_value=True))
        rpc = share_rpcs.rpc_game_share(None)
        review = rpc({**params, "action": "review"})
        intent = {"kind": "publish", "game": self.game_id}
        first = jobs.Job("ongoing", intent, None, None)
        with mock.patch.dict(jobs._jobs, {first.id: first}):
            self.assertEqual(jobs.start(first.id, intent, self.fail)["id"], first.id)
            second = {**params, "action": "confirm", "review": review["review"], "requestId": "a" * 32}
            self.assertEqual(rpc(second)["code"], "GAME_BUSY")
            self.assertTrue(
                share_rpcs.reviews.get(review["review"], ("studio", self.game_id, str(self.root), "export"))
            )

    def test_failed_writes_clean_up_and_allow_a_new_review_without_exposing_local_paths(self):
        for index, (number, message) in enumerate(
            [
                (errno.ENOSPC, "space"),
                (errno.EDQUOT, "space"),
                (errno.EROFS, "writable"),
                (errno.EACCES, "writable"),
                (errno.ENOENT, "folder"),
                (errno.EIO, "destination"),
            ]
        ):
            with self.subTest(number=number):
                options = {"name": f"recovery-{index}", "format": "zip" if index % 2 else "folder"}
                first = self.preview(**options)
                target = Path(first["path"])
                interrupted = OSError(number, "failed", "/private/folder/name")
                with mock.patch.object(export_game, "_promote", side_effect=interrupted):
                    error = self.call(action="export", review=first["review"])
                self.assertFalse(target.exists())
                self.assertEqual(list(target.parent.glob(".hermretro-export-*")), [])
                self.assertEqual(error["code"], "IO_ERROR")
                self.assertIn(message, error["error"])
                self.assertNotIn("/private", str(error))
                again = self.preview(**options)
                self.assertNotEqual(first["review"], again["review"])
                self.assertTrue(self.call(action="export", review=again["review"])["ok"])
                self.assertTrue(target.exists())

    def test_default_downloads_is_created_only_after_confirming(self):
        with mock.patch.object(Path, "home", return_value=self.home.base):
            folder = self.home.base / "Downloads"
            first = self.call(action="preview", name="result")
            self.assertFalse(folder.exists())
            result = self.call(action="export", review=first["review"])
            self.assertTrue(result["ok"], result)
            self.assertTrue((folder / "result").is_dir())

    def test_confirm_does_not_recreate_a_removed_export_folder(self):
        folder = self.home.base / "drive"
        folder.mkdir()
        first = self.call(action="preview", destination=str(folder), name="result")
        verify = export_game.reviews.Review.verify

        def disconnect(review, value):
            verify(review, value)
            folder.rename(folder.with_name("disconnected"))

        with mock.patch.object(export_game.reviews.Review, "verify", disconnect):
            result = self.call(action="export", review=first["review"])
        self.assertEqual(result["code"], "IO_ERROR")
        self.assertFalse(folder.exists())

    def test_staging_changed_during_copy_never_promotes(self):
        target = self.home.base / "result"
        with self.assertRaisesRegex(jobs.JobError, "export changed"):
            export_game._write(self.root, [{"path": "README.md", "size": 1, "sha256": "wrong"}], target, True, None)
        self.assertFalse(target.exists())
