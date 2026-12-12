"""The inputs to Download game use the same reviewed payload as a link."""

import base64
import io
import json
import urllib.error
import zipfile
from pathlib import Path
from unittest import mock

from backend.catalog import (
    install_build,
    install_github,
    install_previous,
    play,
    release,
    shelf,
)
from backend.library import jobs
from backend.library.install import import_files, installs, projects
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

    def test_expired_review_cannot_read_other_files(self):
        found = self.preview({"test.gbc": make_rom()})
        with mock.patch.object(installs.install_stage, "restore", return_value=None):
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
        self.assertIsNotNone(install_previous.previous(root))
        installs.go_back(root, registry=self.registry, workers=self.workers)
        self.assertFalse((root / "space-game.gbsproj").exists())
        self.assertTrue(play.verified(root))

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
            mock.patch.object(
                install_github.publish_github, "identity", return_value=mock.Mock(login="player", token="fixture")
            ),
            mock.patch.object(install_github.urllib.request, "build_opener", return_value=opener),
        ):
            with install_github.account() as login:
                self.assertEqual(login, "player")
                self.assertEqual(install_github._read(source, "zipball/x", archive=True), b"archive")
            self.assertEqual(install_github._read(source, ""), b"public")
        self.assertEqual(
            [call.args[0].get_header("Authorization") for call in opener.open.call_args_list],
            ["Bearer fixture", None, None],
        )

    def test_github_ref_with_slashes_and_a_project_subfolder(self):
        denied = install_github.SourceError("GITHUB_ACCESS", "unknown ref")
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
