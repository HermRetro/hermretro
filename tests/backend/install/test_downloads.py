"""The inputs to Download game use the same reviewed payload as a link."""

import base64
import io
import json
import os
import time
import urllib.error
import zipfile
from pathlib import Path
from unittest import mock

from backend.game import freshness, play, release
from backend.install import (
    install_build,
    install_github,
    install_previous,
    install_source,
    install_stage,
    install_updates,
    install_check,
)
from backend.library import shelf
from backend.library.gateway import jobs
from backend.install.gateway import import_files, installs, projects
from tests.support import make_game_folder, make_rom

from .test_installs import Base


def zipped(files):
    data = io.BytesIO()
    with zipfile.ZipFile(data, "w") as archive:
        for name, item in files.items():
            archive.writestr(name, item)
    return data.getvalue()


class Downloads(Base):
    def files(self, *, draft=False, c=False):
        root = make_game_folder(self.repos, source=True, c=c)
        files = {"Space/" + p.relative_to(root).as_posix(): p.read_bytes() for p in root.rglob("*") if p.is_file()}
        if draft:
            del files["Space/build/game.gbc"]
            card = self.card(root)
            del card["rom"], card["romSha256"]
            files["Space/game.json"] = json.dumps({**card, "sourceAvailable": True, "romAvailable": False}).encode()
        return files

    def preview(self, files, directory=False):
        return installs.inspect_files(files, directory=directory, registry=self.registry)

    def accept(self, review, mode="game"):
        result = installs.install(
            review["source"],
            review["commit"],
            identity=review["id"],
            registry=self.registry,
            workers=self.workers,
            mode=mode,
        )
        return Path(result["root"])

    def test_rom_transfer_and_local_checksum(self):
        data = make_rom()
        for sequence, offset in enumerate((0, 100)):
            import_files.receive(
                "download",
                {
                    "action": "chunk",
                    "sequence": sequence,
                    "chunks": [
                        {
                            "path": "Space.gbc",
                            "offset": offset,
                            "data": base64.b64encode(data[:100] if not offset else data[offset:]).decode(),
                        }
                    ],
                },
            )
        files = import_files.receive("download", {"action": "files", "sequence": 2})
        found = self.preview(files)
        self.assertEqual(found["id"], self.preview({"renamed.gbc": data})["id"])
        self.assertIsNone(found["modes"]["game+source"])
        game = self.accept(found)
        self.assertTrue(play.verified(game))
        self.assertFalse(release.installed(game)["rom"]["published"])
        self.assertTrue(shelf.installed_from(game)["local"])
        self.refused("BAD_ROM", lambda: self.preview({"bad.gb": b"short"}))

    def test_directory_depth_does_not_consume_the_file_budget(self):
        files = self.files()
        for number in range(12):
            files[f"Space/assets/group{number}/items/level/data.bin"] = b"x"
        with mock.patch.object(install_check, "MAX_FILES", len(files)):
            found = self.preview(files, True)
            game = self.accept(found, "game+source")
        self.assertEqual((game / "assets/group11/items/level/data.bin").read_bytes(), b"x")

    def test_failed_storage_stops_preview_and_update_choice(self):
        files = self.files()
        with mock.patch.object(install_stage, "_pack", side_effect=OSError("disk full")):
            self.refused("PREVIEW_UNAVAILABLE", lambda: self.preview(files, True))
        found = self.preview(files, True)
        root = self.accept(found, "game+source")
        with mock.patch.object(install_stage, "_pack", side_effect=OSError("disk full")):
            self.refused(
                "PREVIEW_UNAVAILABLE",
                lambda: self.update(
                    root, source=found["source"], commit=found["commit"], mode="game", reviewed_mode=True
                ),
            )
        self.assertEqual(release.installed(root)["mode"], "game+source")

    def test_expired_review_cannot_read_other_files(self):
        found = self.preview({"test.gbc": make_rom()})
        with mock.patch.object(install_stage, "restore", return_value=None):
            self.refused("PREVIEW_EXPIRED", lambda: self.accept(found))
        self.assertEqual(self.visible(), [])

    def test_folder_and_zip_select_the_same_files_and_can_add_source(self):
        files = self.files()
        first = self.preview(files, True)
        review = self.preview({"space.zip": zipped(files)})
        self.assertEqual(first["commit"], review["commit"])
        self.assertEqual(first["modes"], review["modes"])
        for mode in ("game", "game+source"):
            report = review["modes"][mode]
            self.assertTrue(report["ok"], report)
            self.assertEqual(
                "space-game.gbsproj" in [f["path"] for f in report["files"]],
                mode != "game",
            )
        root = self.accept(first)
        self.update(
            root,
            source=review["source"],
            commit=review["commit"],
            mode="game+source",
            reviewed_mode=True,
        )
        self.assertTrue((root / "space-game.gbsproj").exists())
        self.assertEqual(install_previous.shown(root)["mode"], "game")
        args = {"registry": self.registry, "workers": self.workers}
        asked = installs.go_back(root, **args)
        self.assertTrue(asked["expect"]["removeSource"])
        self.assertTrue((root / "space-game.gbsproj").exists())
        stale = {**asked["expect"], "previousMode": "game+source"}
        self.refused("CHANGED", lambda: installs.go_back(root, choice="take_theirs", expect=stale, **args))
        installs.go_back(root, choice="take_theirs", expect=asked["expect"], **args)
        self.assertFalse((root / "space-game.gbsproj").exists())
        self.assertTrue(play.verified(root))

    def test_a_failed_remix_registration_keeps_the_source_and_reports_the_failure(self):
        found = self.preview(self.files(draft=True), True)
        game = self.accept(found, "game+source")
        with mock.patch.object(self.registry, "upsert", return_value=None):
            self.refused("IO_ERROR", lambda: projects.remix(game, found["commit"], self.workers, self.registry))
        self.assertEqual(self.card(game)["id"], found["id"])
        self.assertEqual(len(self.registry.library()), 1)

    def test_unbuilt_source_remix_and_go_back(self):
        for c in (True, False):
            with self.subTest(c=c):
                # Each project has an independent identity.
                files = self.files(draft=True, c=c)
                if c:
                    files["Space/game.json"] = files["Space/game.json"].replace(b"ab" * 16, b"cd" * 16)
                files["Space/LICENSE"] = b"Original terms"
                found = self.preview(files, True)
                self.assertFalse(found["modes"]["game"]["ok"])
                self.assertTrue(found["modes"]["game+source"]["ok"], found["modes"])
                game = self.accept(found, "game+source")
                self.assertIsNone(play.verified(game))
                self.assertFalse(shelf.installed_from(game)["repair"])
                self.assertFalse(install_build.allowed(game))
                copy = Path(projects.remix(game, found["commit"], self.workers, self.registry)["root"])
                self.assertEqual((copy / "LICENSE").read_bytes(), b"Original terms")
                self.assertNotEqual(self.card(copy)["id"], found["id"])
                self.assertEqual(install_build.review(copy)["title"], "Space Game (remix)")
                self.assertFalse(install_build.allowed(copy))
                install_build.allow(copy)
                self.assertTrue(install_build.allowed(copy))
                self.assertFalse(install_build.allowed(game))
                files["Space/game.json"] = files["Space/game.json"].replace(b"0.1.0", b"0.2.0")
                updated = self.preview(files, True)
                self.update(game, source=updated["source"], commit=updated["commit"])
                self.assertEqual(install_previous.previous(game)["version"], "0.1.0")
                installs.go_back(game, workers=self.workers, registry=self.registry)
                self.assertEqual(self.card(game)["gameVersion"], "0.1.0")
                self.assertFalse(self.workers.built)
                self.repos = self.home.base / "next"

    def test_github_preview_and_pinned_download_without_git(self):
        archive = zipped(self.files())
        sha = "a" * 40
        with (
            mock.patch.object(
                install_github,
                "_read",
                side_effect=[
                    b'{"default_branch":"main"}',
                    json.dumps({"sha": sha}).encode(),
                    archive,
                ],
            ) as read,
            mock.patch.object(install_github.publish_github, "identity") as account,
        ):
            found = self.inspect("somebody/space")
            game = self.accept(found)
            self.assertEqual(release.installed(game)["commit"], sha)
            self.assertEqual(read.call_count, 3)
            account.assert_not_called()

    def test_discard_and_cancellation_boundary(self):
        import_files.receive("abandon", {"action": "discard"})
        self.refused(
            "BAD_FILE",
            lambda: import_files.receive("abandon", {"action": "files", "sequence": 1}),
        )
        job = jobs.Job("download", {"kind": "install", "game": "space"}, None, None)
        with mock.patch.dict(jobs._jobs, {"download": job}):
            jobs.cancel(job.id, "space", ("install",))
            with self.assertRaises(jobs.JobError):
                job.download_step("installing")
            job.cancelled = False
            job.download_step("installing")
            with self.assertRaises(jobs.JobError):
                jobs.cancel(job.id, "space", ("install",))

    def test_account_is_scoped_to_the_preview_and_the_redirect_is_anonymous(self):
        source = install_github.Source("https://github.com/a/b.git", "main")
        redirect = urllib.error.HTTPError(
            "u", 302, "redirect", {"Location": "https://codeload.github.com/a/b/zip/x"}, None
        )
        opener = mock.Mock()
        opener.open.side_effect = [redirect, io.BytesIO(b"archive"), io.BytesIO(b"public")]
        with (
            mock.patch.object(install_github.publish_github, "identity", return_value=mock.Mock(login="player")),
            mock.patch.object(install_github.publish_github, "preview", return_value=b"private") as preview,
            mock.patch.object(install_github.urllib.request, "build_opener", return_value=opener),
        ):
            with install_github.account("player") as login:
                install_github.publish_github.identity.assert_called_once_with("player")
                self.assertEqual(login, "player")
                self.assertEqual(install_github._read(source, "zipball/x", archive=True), b"private")
                preview.assert_called_once()
                opener.open.assert_not_called()
            self.assertEqual(install_github._read(source, "zipball/x", archive=True), b"archive")
            self.assertEqual(install_github._read(source, ""), b"public")
        self.assertEqual(
            [call.args[0].get_header("Authorization") for call in opener.open.call_args_list],
            [None, None, None],
        )

    def test_a_failed_ref_read_never_selects_a_shorter_branch(self):
        source = install_github.Source("https://github.com/a/b.git", tree="release/demo")
        for status in (403, 429, 503, None):
            failure = install_github.SourceError("GITHUB_ACCESS", "unavailable", status=status)
            with mock.patch.object(install_github, "remote_commit", side_effect=[failure, "b" * 40]) as read:
                with self.assertRaises(install_github.SourceError):
                    install_github.settle(source)
                read.assert_called_once()

    def test_public_folder_link_only_retries_a_missing_commit(self):
        source = install_github.Source("https://github.com/a/b.git", tree="feature/demo/Space")

        def rejected(message):
            body = io.BytesIO(json.dumps({"message": message}).encode())
            return urllib.error.HTTPError("u", 422, "Unprocessable", {}, body)

        with mock.patch.object(install_github.urllib.request, "build_opener") as opener:
            read = opener.return_value.open
            read.side_effect = [
                rejected("Validation Failed"),
                rejected("No commit found for SHA: feature/demo/Space"),
                io.BytesIO(json.dumps({"sha": "b" * 40}).encode()),
            ]
            with self.assertRaises(install_github.SourceError):
                install_github.settle(source)
            read.assert_called_once()
            chosen = install_github.settle(source)
            self.assertEqual((chosen.ref, chosen.subdir), ("feature/demo", "Space"))

    def test_a_github_refusal_is_an_access_error_with_its_status(self):
        source = install_github.Source("https://github.com/a/b.git")
        for status in (401, 403, 404, 429):
            refused = urllib.error.HTTPError("u", status, "Refused", {}, io.BytesIO(b'{"message": "Not Found"}'))
            with self.subTest(status), mock.patch.object(install_github.urllib.request, "build_opener") as opener:
                opener.return_value.open.side_effect = [refused]
                with self.assertRaises(install_github.SourceError) as caught:
                    install_github.settle(source)
                self.assertEqual((caught.exception.code, caught.exception.status), ("GITHUB_ACCESS", status))
                self.assertTrue(refused.fp.closed)
        missing = io.BytesIO(json.dumps({"message": "No commit found for SHA: main"}).encode())
        with mock.patch.object(install_github.urllib.request, "build_opener") as opener:
            opener.return_value.open.side_effect = [urllib.error.HTTPError("u", 422, "Unprocessable", {}, missing)]
            with self.assertRaises(install_github.SourceError) as caught:
                install_github.remote_commit(source.with_ref("main", None))
        self.assertEqual((caught.exception.code, caught.exception.status), ("GITHUB_ACCESS", 404))
        self.assertTrue(missing.closed)
        cut = io.BytesIO()
        cut.read = mock.Mock(side_effect=TimeoutError)
        with mock.patch.object(install_github.urllib.request, "build_opener") as opener:
            opener.return_value.open.side_effect = [urllib.error.HTTPError("u", 422, "Unprocessable", {}, cut)]
            with self.assertRaises(install_github.SourceError) as caught:
                install_github.remote_commit(source.with_ref("main", None))
        self.assertEqual(caught.exception.code, "GITHUB_UNAVAILABLE")

    def test_github_ref_with_slashes_and_a_project_subfolder(self):
        denied = install_github.SourceError("GITHUB_ACCESS", "unknown ref", status=404)
        with mock.patch.object(install_github, "remote_commit", side_effect=[denied, "b" * 40]):
            chosen = install_github.settle(
                install_github.Source("https://github.com/a/b.git", tree="feature/demo/Space")
            )
        self.assertEqual((chosen.ref, chosen.subdir), ("feature/demo", "Space"))

    def test_switching_away_from_source_offers_to_keep_it(self):
        found = self.preview(self.files(), True)
        root = self.accept(found, "game+source")
        args = {"source": found["source"], "commit": found["commit"], "mode": "game", "reviewed_mode": True}
        asked = self.update(root, **args)
        self.assertTrue(asked["needsChoice"])
        self.assertEqual(asked["expect"]["mode"], "game")
        self.update(root, **args, choice="keep_both", expect=asked["expect"])
        self.assertEqual(release.installed(root)["mode"], "game")
        self.assertFalse((root / "space-game.gbsproj").exists())
        self.assertEqual(len(self.visible()), 2)
        other = next(self.games / name for name in self.visible() if self.games / name != root)
        self.assertTrue((other / "space-game.gbsproj").exists())

    def test_github_project_in_a_folder_with_spaces(self):
        source = install_source.resolve("https://github.com/a/b/tree/main/Space%20Game")
        with mock.patch.object(install_github, "remote_commit", return_value="a" * 40) as lookup:
            resolved = install_github.settle(source)
        lookup.assert_called_once_with(resolved)
        self.assertEqual((resolved.ref, resolved.subdir), ("main", "Space Game"))

    def missing_rom_on_another_branch(self):
        archive = zipped(self.files())
        with (
            mock.patch.object(install_github, "remote_commit", return_value="a" * 40),
            mock.patch.object(install_github, "_read", return_value=archive),
        ):
            first = self.inspect("https://github.com/a/b/tree/main")
            root = self.accept(first, "game+source")
            (root / "build/game.gbc").unlink()
            other = self.inspect("https://github.com/a/b/tree/beta")
        self.assertEqual(first["commit"], other["commit"])
        return root, {"source": other["source"], "commit": other["commit"], "reviewed_mode": True}

    def test_replacing_a_missing_rom_follows_the_reviewed_branch(self):
        root, args = self.missing_rom_on_another_branch()
        self.assertTrue(self.update(root, **args)["playable"])
        self.assertEqual(shelf.installed_from(root)["branch"], "beta")
        with mock.patch.object(install_github, "remote_commit", return_value="b" * 40) as lookup:
            install_updates.remote_tip(release.installed(root))
        self.assertEqual(lookup.call_args.args[0].ref, "beta")

    def test_shelf_reuses_an_unchanged_project_digest_and_notices_a_replaced_scene(self):
        files = self.files()
        for i in range(300):
            files[f"Space/project/scene-{i}.gbsres"] = b"{}"
        root = self.accept(self.preview(files, True), "game+source")
        artifacts, built = shelf.artifacts_for(root, {})
        with mock.patch.object(freshness, "file_sha256", wraps=freshness.file_sha256) as hashed:
            self.assertEqual(shelf.build_state(root, {}, artifacts, built), "ready")
            self.assertGreaterEqual(hashed.call_count, 300)
            hashed.reset_mock()
            self.assertEqual(shelf.build_state(root, {}, artifacts, built), "ready")
            hashed.assert_not_called()
            scene = root / "project/scene-0.gbsres"
            original = scene.stat()
            replacement = root / "new-scene"
            replacement.write_bytes(b"[]")
            os.utime(replacement, ns=(original.st_atime_ns, original.st_mtime_ns))
            replacement.replace(scene)
            self.assertEqual(shelf.build_state(root, {}, artifacts, built), "changed")
            self.assertGreater(hashed.call_count, 0)

    def test_untouched_branch_restore_stays_ready_when_unpack_crosses_a_second(self):
        root, args = self.missing_rom_on_another_branch()
        self.update(root, **args)
        start = int(release.installed(root)["installedAt"]) - 2
        os.utime(root / "build/game.gbc", (start + 0.98,) * 2)
        for path in freshness.source_files(root):
            os.utime(path, (start + 1.02,) * 2)
        artifacts, built = shelf.artifacts_for(root, {})
        self.assertTrue(play.playable_freshness(root)[0])
        self.assertEqual(shelf.build_state(root, {}, artifacts, built), "ready")

    def test_switching_branches_with_a_missing_rom_offers_to_keep_edits(self):
        root, args = self.missing_rom_on_another_branch()
        scene = "project/scene.gbsres"
        (root / scene).write_text('{"mine":true}')
        asked = self.update(root, **args)
        self.assertTrue(asked.get("needsChoice"), asked)
        self.assertEqual(asked["expect"]["source"]["ref"], "beta")
        self.assertEqual(shelf.installed_from(root)["branch"], "main")
        self.assertIsNone(play.verified(root))
        result = self.update(root, **args, choice="keep_both", expect=asked["expect"])
        self.assertTrue(result["playable"])
        self.assertEqual(shelf.installed_from(root)["branch"], "beta")
        self.assertEqual((Path(result["remix"]) / scene).read_text(), '{"mine":true}')

    def test_same_branch_restore_refreshes_the_update_badge_and_keeps_untouched_source_ready(self):
        url = "https://github.com/a/b/tree/main"
        with (
            mock.patch.object(install_github, "remote_commit", return_value="a" * 40),
            mock.patch.object(install_github, "_read", return_value=zipped(self.files())),
        ):
            found = self.inspect(url)
            root = self.accept(found, "game+source")
            (root / "build/game.gbc").unlink()
            install_updates.observe(
                root,
                {
                    "canonical": found["source"]["canonical"],
                    "ref": "main",
                    "commit": "b" * 40,
                    "version": "0.2.0",
                    "at": time.time() - 60,
                },
            )
            self.assertTrue(install_updates.update_info(root)["available"])
            preview = self.inspect(url)
        result = self.update(root, source=preview["source"], commit=preview["commit"], reviewed_mode=True)
        self.assertTrue(result["playable"])
        self.assertFalse(install_updates.update_info(root)["available"])
        artifacts, built = shelf.artifacts_for(root, {})
        self.assertEqual(shelf.build_state(root, {}, artifacts, built), "ready")
        self.assertTrue(play.playable_freshness(root)[0])

    def test_reimport_of_same_zip_restores_only_the_missing_rom(self):
        package = {"Space.zip": zipped(self.files())}
        first = self.preview(package)
        root = self.accept(first, "game+source")
        rom = root / "build/game.gbc"
        original = rom.read_bytes()
        rom.unlink()
        work = root / "project/scene.gbsres"
        work.write_text('{"mine":true}')
        second = self.preview({"Renamed.zip": package["Space.zip"]})
        self.assertTrue(second["alreadyInstalled"][0]["repair"])
        self.assertTrue(shelf.installed_from(root)["repair"])
        result = self.update(
            root, source=second["source"], commit=second["commit"], mode="game+source", reviewed_mode=True
        )
        self.assertTrue(result["playable"])
        self.assertEqual(rom.read_bytes(), original)
        self.assertEqual(work.read_text(), '{"mine":true}')
        self.assertTrue(release.local_edits(root))
        self.assertFalse(shelf.installed_from(root)["repair"])
        artifacts, built = shelf.artifacts_for(root, {})
        self.assertEqual(shelf.build_state(root, {}, artifacts, built), "changed")
        self.assertFalse(play.playable_freshness(root)[0])
        self.assertTrue(play.playable_intact(root))
        # A subsequent build of the edited project can produce identical ROM bytes.
        last = {"ok": True, "sha256": artifacts["rom"]["sha256"], "sources": freshness.source_digest(root)}
        self.assertEqual(shelf.build_state(root, last, artifacts, built), "ready")
        self.assertTrue(play.playable_freshness(root, last)[0])

    def test_going_back_to_unbuilt_source_can_keep_the_playable_copy(self):
        draft = self.preview(self.files(draft=True), True)
        root = self.accept(draft, "game+source")
        next_game = self.preview(self.files(), True)
        self.update(
            root, source=next_game["source"], commit=next_game["commit"], mode="game+source", reviewed_mode=True
        )
        args = {"registry": self.registry, "workers": self.workers}
        self.assertFalse(install_previous.shown(root)["playable"])
        asked = installs.go_back(root, **args)
        self.assertTrue(asked["expect"]["removeRom"])
        self.assertTrue(play.verified(root))
        restored = installs.go_back(root, choice="keep_both", expect=asked["expect"], **args)
        self.assertFalse(restored["playable"])
        self.assertTrue(play.verified(Path(restored["remix"])))
