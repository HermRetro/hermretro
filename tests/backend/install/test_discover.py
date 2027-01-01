"""Discover has no git fallback. All catalogue and asset traffic here uses fixtures."""

import base64
import hashlib
import io
import json
from pathlib import Path
from unittest import mock

from backend.game import game_id, play, release, saves
from backend.install import discover, install_previous, install_source, install_stage, install_updates
from backend.install.gateway import install_rpcs, install_steps, install_swap, installs
from backend.library import shelf
from backend.system import flags as experiments
from tests.support import COVER, make_rom

from .test_installs import Base


def digest(data):
    return hashlib.sha256(data).hexdigest()


class DiscoverFixture(Base):
    def setUp(self):
        super().setUp()
        self.enterContext(mock.patch.object(experiments, "read", return_value=experiments.Selection(("discover",))))
        self.ctx = mock.Mock(profile_name="hermretro")
        self.entry = {
            "id": "123",
            "repository": "pilot/space",
            "commit": "a" * 40,
            "title": "Space",
            "description": "Fly to the moon.",
            "genre": "Arcade",
            "version": "1.0.0",
            "cover": {"path": "cover.png", "sha256": digest(COVER)},
            "screenshots": [{"path": "discover/01.png", "sha256": digest(COVER)}],
            "changelog": "",
        }
        self.notice = b"Copyright Pilot\r\nOriginal notice\r\n"
        self.version("a", 1)
        self.listed = [self.entry]
        self.open = self.enterContext(mock.patch("urllib.request.build_opener")).return_value.open
        self.open.side_effect = self.read
        self.enterContext(mock.patch.object(install_rpcs.host, "registry", return_value=self.registry))

    def version(self, char, number, **header):
        self.rom = make_rom(fill=number, **header)
        self.entry.update(
            commit=char * 40, version=f"{number}.0.0", rom={"path": "build/game.gbc", "sha256": digest(self.rom)}
        )

    def read(self, request, timeout):
        self.assertEqual(timeout, 20)
        self.assertIsNone(request.get_header("Authorization"))
        url = request.full_url
        if url in (
            discover.ORIGIN + "/catalogue.json?offset=0",
            discover.ORIGIN + "/catalogue.json?game=" + self.entry["id"],
        ):
            return io.BytesIO(json.dumps({"format": 1, "games": self.listed}).encode())
        if url == discover.ORIGIN + "/licenses/" + self.entry["id"] + "/" + self.entry["commit"]:
            response = io.BytesIO(self.notice)
            response.headers = {"X-License-SHA256": digest(self.notice)}
            return response
        assets = "https://discover.hermretro.com/assets/" + self.entry["id"] + "/"
        if url == assets + digest(COVER):
            return io.BytesIO(COVER)
        self.assertEqual(url, assets + self.entry["rom"]["sha256"])
        return io.BytesIO(self.rom)

    def call(self, action, **params):
        return install_rpcs.rpc_game_install(self.ctx)({"action": action, **params})

    def update(self, root, **options):
        if not options.get("repair") and "advertised" not in options:
            target = options.get("expect") or self.entry
            options["advertised"] = {
                "commit": target["commit"],
                "romSha256": target.get("romSha256", self.entry["rom"]["sha256"]),
            }
        return super().update(root, **options)

    def preview(self):
        result = self.call("discoverPreview", id=self.entry["id"], sha256=self.entry["rom"]["sha256"])
        self.assertTrue(result["ok"], result)
        self.assertTrue(result["modes"]["game"]["ok"], result)
        self.assertIsNone(result["modes"]["game+source"])
        return result

    def accept(self, preview):
        answer = installs.install(
            preview["source"],
            preview["commit"],
            mode="game",
            identity=preview["id"],
            workers=self.workers,
            registry=self.registry,
        )
        return Path(answer["root"])


class Discover(DiscoverFixture):
    def setUp(self):
        super().setUp()
        self.enterContext(discover.install_access(True))

    def test_conditional_browse_requires_a_matching_revision(self):
        revision = "d" * 64
        for invalid in ("", [], "../games", "f" * 65):
            self.assertEqual(self.call("discoverList", since=invalid)["code"], "BAD_PARAMS")
        self.open.assert_not_called()
        payload = {"format": 1, "games": self.listed, "revision": revision}
        self.open.side_effect = lambda request, timeout: io.BytesIO(json.dumps(payload).encode())
        self.assertEqual(self.call("discoverList"), {"ok": True, "games": self.listed, "revision": revision})
        payload.pop("games")
        payload["unchanged"] = True
        self.assertEqual(
            self.call("discoverList", since=revision), {"ok": True, "unchanged": True, "revision": revision}
        )
        self.assertEqual(
            self.open.call_args.args[0].full_url, discover.ORIGIN + "/catalogue.json?offset=0&since=" + revision
        )
        self.assertEqual(self.call("discoverList")["code"], "DISCOVER_INVALID")
        self.assertEqual(self.call("discoverList", since="e" * 64)["code"], "DISCOVER_INVALID")
        payload["games"] = []
        self.assertEqual(self.call("discoverList", since=revision)["code"], "DISCOVER_INVALID")
        payload.pop("unchanged")
        payload["revision"] = "f" * 64
        self.assertEqual(self.call("discoverList", since=revision)["games"], [])

    def test_detail_lookup_and_paged_snapshot(self):
        self.assertEqual(discover.current("123"), self.entry)
        self.assertTrue(self.open.call_args.args[0].full_url.endswith("?game=123"))
        revision = "d" * 64
        first = {
            "format": 1,
            "revision": revision,
            "total": 2001,
            "games": [dict(self.entry, id=str(i + 1)) for i in range(2000)],
        }
        last = dict(first, games=[dict(self.entry, id="2001")])
        for final, ok in [
            (last, True),
            (dict(last, revision="e" * 64), False),
            (dict(last, games=[]), False),
            (dict(last, games=[self.entry]), False),
        ]:
            self.open.side_effect = [io.BytesIO(json.dumps(row).encode()) for row in (first, final)]
            answer = self.call("discoverList")
            self.assertEqual(answer["ok"], ok)
            if ok:
                self.assertEqual(len(answer["games"]), 2001)
            self.assertTrue(self.open.call_args.args[0].full_url.endswith("?offset=2000&revision=" + revision))

    def test_cards_stay_out_of_detail_and_install_reads(self):
        revision = "c" * 64
        card = {key: self.entry[key] for key in ("id", "title", "repository", "genre", "cover")}
        page = {"format": 1, "revision": revision, "total": 1, "games": [card], "batchCovers": True}
        self.open.side_effect = lambda request, timeout: io.BytesIO(json.dumps(page).encode())
        self.assertEqual(
            self.call("discoverList", cards=True),
            {"ok": True, "revision": revision, "games": [card], "cards": True, "batchCovers": True},
        )
        self.assertEqual(self.open.call_args.args[0].full_url, discover.ORIGIN + "/catalogue.json?view=cards&offset=0")
        self.assertEqual(self.call("discoverList")["code"], "DISCOVER_INVALID")
        self.assertEqual(self.call("discoverDetail", id="123")["code"], "DISCOVER_INVALID")
        for invalid in (dict(id="-1"), dict(cover=self.entry["rom"]), dict(title=""), dict(description="extra")):
            page["games"] = [dict(card, **invalid)]
            self.assertEqual(self.call("discoverList", cards=True)["code"], "DISCOVER_INVALID")
        page["games"] = self.listed
        self.assertNotIn("cards", self.call("discoverList", cards=True))
        self.open.side_effect = self.read
        self.assertEqual(self.call("discoverDetail", id="123"), {"ok": True, "game": self.entry})
        self.assertEqual(self.call("discoverDetail", id="../123")["code"], "BAD_PARAMS")
        self.listed.clear()
        self.assertEqual(self.call("discoverDetail", id="123")["code"], "NOT_LISTED")

    def test_card_pages_keep_the_view_and_revision(self):
        revision = "a" * 64
        card = {key: self.entry[key] for key in ("id", "title", "repository", "genre", "cover")}
        page = {"format": 1, "revision": revision, "total": 2001}
        first = dict(page, games=[dict(card, id=str(i + 1)) for i in range(2000)])
        last = dict(page, games=[dict(card, id="2001")])
        for end, ok in [
            (last, True),
            (dict(last, revision="b" * 64), False),
            (dict(last, games=[dict(self.entry, id="2001")]), False),
        ]:
            self.open.side_effect = [io.BytesIO(json.dumps(row).encode()) for row in (first, end)]
            answer = self.call("discoverList", cards=True)
            self.assertEqual(answer["ok"], ok)
            self.assertTrue(
                self.open.call_args.args[0].full_url.endswith("?view=cards&offset=2000&revision=" + revision)
            )

    def test_batched_images_are_verified_independently(self):
        def slot(data):
            return len(data).to_bytes(4, "big") + data

        files = [{"id": str(i + 1), "sha256": digest(COVER)} for i in range(5)]
        files[3]["sha256"] = digest(self.rom)
        payload = slot(COVER) + slot(b"") + slot(COVER + b"bad") + slot(self.rom) + slot(COVER)
        self.open.side_effect = lambda request, timeout: io.BytesIO(payload)
        encoded = base64.b64encode(COVER).decode("ascii")
        self.assertEqual(
            self.call("discoverCovers", files=files), {"ok": True, "images": [encoded, None, None, None, encoded]}
        )
        keys = ",".join(f'{file["id"]}:{file["sha256"]}' for file in files)
        self.assertEqual(self.open.call_args.args[0].full_url, discover.ORIGIN + "/covers?files=" + keys)
        for bad in (b"", b"xx", slot(COVER)[:-1], slot(COVER) + b"extra", b"\xff" * 4):
            payload = bad
            self.assertEqual(self.call("discoverCovers", files=files[:1])["code"], "DISCOVER_INVALID")

    def test_cover_keys_checked_before_fetch(self):
        key = {"id": "1", "sha256": digest(COVER)}
        for invalid in (
            None,
            [],
            [1],
            [key, key],
            [dict(key, id=str(i + 1)) for i in range(9)],
            [dict(key, id="1,2")],
            [dict(key, sha256="a/b")],
        ):
            with self.assertRaises(install_source.SourceError) as error:
                discover.covers(invalid)
            self.assertEqual(error.exception.code, "BAD_PARAMS")
        self.open.assert_not_called()

    def test_catalogue_deadline_stops_trickling_response(self):
        with mock.patch.object(discover, "monotonic", side_effect=[0, 1, 2, 91]):
            self.assertEqual(self.call("discoverList")["code"], "DISCOVER_UNAVAILABLE")

    def test_list_images_and_reviewed_install(self):
        self.assertEqual(self.call("discoverList"), {"ok": True, "games": self.listed})
        image = self.call("discoverAsset", id="123", sha256=digest(COVER))
        self.assertEqual(base64.b64decode(image["base64"]), COVER)
        self.assertEqual(self.call("discoverAsset", id="123", sha256=digest(self.rom))["code"], "BAD_IMAGE")
        found = self.preview()
        root = self.accept(found)
        self.assertTrue(play.verified(root))
        self.assertEqual((root / "cover.png").read_bytes(), COVER)
        self.assertEqual((root / "LICENSE").read_bytes(), self.notice)
        self.assertEqual(self.card(root)["author"], "pilot")
        self.assertEqual(shelf.installed_from(root)["origin"], "discover:123")
        self.assertEqual(release.installed(root)["rom"]["sha256"], digest(self.rom))
        self.assertTrue(self.preview()["alreadyInstalled"][0]["sameSource"])

    def test_truncated_license_cannot_be_installed(self):
        def truncated(request, timeout):
            response = self.read(request, timeout)
            if "/licenses/" in request.full_url:
                response.truncate(len(b"Copyright Pilot"))
            return response

        self.open.side_effect = truncated
        result = self.call("discoverPreview", id="123", sha256=digest(self.rom))
        self.assertEqual(result["code"], "HASH_MISMATCH")
        self.assertEqual(self.visible(), [])

    def test_invalid_notices_cannot_be_installed(self):
        for notice in [b"", b" \n", b"\xff", b"nul\0", b"a" * 65537]:
            self.notice = notice
            result = self.call("discoverPreview", id="123", sha256=digest(self.rom))
            self.assertFalse(result["ok"], result)
        self.assertEqual(self.visible(), [])

    def test_no_caller_or_listing_paths(self):
        for query in ({"id": "../123", "sha256": digest(COVER)}, {"id": "123", "sha256": "/../etc"}):
            for action in ("discoverPreview", "discoverAsset"):
                self.assertEqual(self.call(action, **query)["code"], "BAD_PARAMS")
        self.open.assert_not_called()
        for change in (
            {"id": "1/2"},
            {"commit": "main"},
            {"url": "https://example.invalid"},
            {"rom": {"path": "../x", "sha256": digest(self.rom)}},
            {"screenshots": []},
            {"genre": "Puzzle!"},
            {"cover": {"path": "cover.png", "sha256": "bad"}},
        ):
            self.listed = [{**self.entry, **change}]
            self.assertEqual(self.call("discoverList")["code"], "DISCOVER_INVALID")
        self.listed = [self.entry, self.entry]
        self.assertEqual(self.call("discoverList")["code"], "DISCOVER_INVALID")
        with self.assertRaises(install_source.SourceError):
            install_source.from_record({"url": "discover:123", "ref": "main"})

    def test_corrupt_or_stale_bytes_never_install(self):
        sha = digest(self.rom)
        self.assertEqual(self.call("discoverPreview", id="123", sha256="f" * 64)["code"], "SOURCE_MOVED")
        self.rom = b"broken"
        self.assertEqual(self.call("discoverPreview", id="123", sha256=sha)["code"], "HASH_MISMATCH")
        self.version("a", 1)
        found = self.preview()
        self.listed = []
        self.refused("NOT_LISTED", lambda: self.accept(found))
        self.listed = [self.entry]
        self.version("a", 2)
        self.refused("SOURCE_MOVED", lambda: self.accept(found))
        self.version("a", 1)
        with mock.patch.object(install_stage, "restore", return_value=None):
            self.refused("PREVIEW_EXPIRED", lambda: self.accept(found))
        self.assertEqual(self.visible(), [])

    def test_approved_updates_preserve_saves_and_offline_go_back(self):
        root = self.accept(self.preview())
        old = self.rom
        save = root / "save-states" / "one.sav"
        save.parent.mkdir(exist_ok=True)
        save.write_bytes(b"saved")
        self.version("b", 2)
        original = self.notice
        self.notice = b"Updated notice"
        self.entry["repository"] = "pilot/renamed"
        install_updates.observe(root, install_updates.look(root))
        self.assertTrue(install_updates.update_info(root)["available"])
        self.assertTrue(self.update(root)["changed"])
        self.assertEqual(save.read_bytes(), b"saved")
        rom = root / "build/game.gbc"
        self.assertEqual(rom.read_bytes(), self.rom)
        self.assertEqual((root / "LICENSE").read_bytes(), self.notice)
        previous = install_previous.shown(root)
        self.assertEqual(previous["commit"], "a" * 40)
        self.entry.update(commit="c" * 40, title="New name")
        install_updates.observe(root, install_updates.look(root))
        self.assertFalse(install_updates.update_info(root)["available"])
        self.assertFalse(self.update(root)["changed"])
        self.assertEqual(self.card(root)["title"], "Space")
        self.assertEqual(install_previous.shown(root), previous)
        rom.unlink()
        self.listed = []
        self.refused("NOT_LISTED", lambda: self.update(root, repair=True))
        self.listed = [self.entry]
        self.assertTrue(self.update(root, repair=True)["changed"])
        self.assertEqual(rom.read_bytes(), self.rom)
        self.open.side_effect = AssertionError("Go back must be offline")
        installs.go_back(root, workers=self.workers, registry=self.registry)
        self.assertEqual(rom.read_bytes(), old)
        self.assertEqual((root / "LICENSE").read_bytes(), original)
        self.assertEqual(save.read_bytes(), b"saved")

    def test_shelf_update_requires_the_advertised_commit_and_rom(self):
        root = self.accept(self.preview())
        self.version("b", 2)
        install_updates.observe(root, install_updates.look(root))
        offer = shelf.installed_from(root, summary=True)["update"]["advertised"]
        self.assertEqual(offer, {"commit": "b" * 40, "romSha256": digest(self.rom)})
        self.refused("SOURCE_MOVED", lambda: self.update(root, advertised=None))
        for commit, version in (("c", 2), ("b", 3)):
            self.version(commit, version)
            self.open.reset_mock()
            self.refused("SOURCE_MOVED", lambda: self.update(root, advertised=offer))
            self.assertEqual(self.open.call_count, 1, "a changed offer must stop before downloading assets")
            self.assertEqual(
                install_updates.update_info(root)["advertised"],
                {"commit": self.entry["commit"], "romSha256": digest(self.rom)},
            )
        self.assertEqual(release.installed(root)["commit"], "a" * 40)
        self.assertIsNone(install_previous.shown(root))
        self.version("b", 2)
        self.assertTrue(self.update(root, advertised=offer)["changed"])

    def test_cache_failure_after_swap_keeps_success_and_the_rollback_slot(self):
        root = self.accept(self.preview())
        self.version("b", 2)
        with mock.patch.object(install_updates, "observe", side_effect=OSError("disk full")):
            result = self.update(root)
        self.assertTrue(result["changed"])
        self.assertIn("update check", result["warning"])
        self.assertEqual(release.installed(root)["commit"], "b" * 40)
        self.assertTrue(self.back(root)["changed"])
        self.assertEqual(release.installed(root)["commit"], "a" * 40)

    def test_post_swap_failure_must_retire_the_old_save_revision(self):
        root = self.accept(self.preview())
        self.version("b", 2)
        with mock.patch.object(install_steps, "done", side_effect=OSError("cannot read card")):
            error = self.refused("UPDATED", lambda: self.update(root))
            self.assertTrue(error.to_dict()["changed"])
            self.assertEqual(release.installed(root)["commit"], "b" * 40)
            error = self.refused("UPDATED", lambda: self.back(root))
            self.assertTrue(error.to_dict()["changed"])
            self.assertEqual(release.installed(root)["commit"], "a" * 40)

    def test_save_choice_stays_bound_to_the_shelf_offer(self):
        root = self.accept(self.preview())
        self.save(root, b"old")
        self.version("b", 2)
        install_updates.observe(root, install_updates.look(root))
        offer = install_updates.update_info(root)["advertised"]
        confirm = self.confirm(self.update(root, advertised=offer))
        for change in ({"commit": "c" * 40}, {"romSha256": "f" * 64}):
            self.refused("CHANGED", lambda change=change: self.update(root, advertised={**offer, **change}, **confirm))
        self.refused("SOURCE_MOVED", lambda: self.update(root, advertised=None, **confirm))
        self.assertTrue(self.update(root, advertised=offer, **confirm)["changed"])

    def test_delisting_clears_the_offer_but_an_outage_preserves_it(self):
        root = self.accept(self.preview())
        self.version("b", 2)
        seen = install_updates.look(root)
        install_updates.observe(root, seen)
        broadcast = mock.Mock()
        self.open.side_effect = OSError("offline")
        install_updates._check(root, broadcast, False)
        self.assertTrue(install_updates.update_info(root)["available"])
        broadcast.assert_not_called()
        self.open.side_effect = self.read
        self.listed = []
        install_updates._check(root, broadcast, False)
        identity = self.card(root)["id"]
        broadcast.assert_called_once_with("updates", {"game": identity})
        self.assertIsNone(install_updates.read()[identity]["seen"])
        self.assertFalse(install_updates.observe(root, seen))
        self.assertEqual(
            install_updates.update_info(root), {"available": False, "version": "1.0.0", "remoteVersion": None}
        )
        self.listed = [self.entry]
        install_updates._check(root, broadcast, False)
        self.assertTrue(install_updates.update_info(root)["available"])

    def test_repair_of_a_moved_release_offers_update_without_a_save_choice(self):
        root = self.accept(self.preview())
        self.save(root, b"old")
        (root / "build/game.gbc").unlink()
        self.version("b", 2)
        self.refused("MOVED", lambda: self.update(root, repair=True))
        offer = install_updates.update_info(root)["advertised"]
        self.assertEqual(offer["commit"], "b" * 40)
        self.assertEqual(self.update(root, advertised=offer)["expect"]["saveWarning"], "layout")
        self.assertEqual(saves.battery_save(self.registry, game_id(root))[0], b"old")

    def test_withdrawn_during_download(self):
        root = self.accept(self.preview())
        self.version("b", 2)
        install_updates.observe(root, install_updates.look(root))

        def withdraw(request, timeout):
            result = self.read(request, timeout)
            if request.full_url.endswith(digest(COVER)):
                self.listed = []
            return result

        self.open.side_effect = withdraw
        self.refused("NOT_LISTED", lambda: self.update(root))
        self.assertFalse(install_updates.update_info(root)["available"])
        self.assertEqual(release.installed(root)["commit"], "a" * 40)
        self.assertIsNone(install_previous.shown(root))

    def test_choice_must_still_be_approved(self):
        root = self.accept(self.preview())
        self.write_card(root, title="Edited")
        self.version("b", 2)
        question = self.update(root)
        self.assertTrue(question["needsChoice"])
        choose = {"expect": question["expect"], "choice": "take_theirs"}
        self.version("b", 3)
        self.refused("SOURCE_MOVED", lambda: self.update(root, **choose))
        self.preview()  # even a new review of a different digest at the same commit cannot replace this choice
        self.refused("CHANGED", lambda: self.update(root, **choose))
        self.version("c", 2)
        self.refused("SOURCE_MOVED", lambda: self.update(root, **choose))
        self.assertEqual(install_updates.update_info(root)["advertised"]["commit"], "c" * 40)
        self.assertEqual(self.card(root)["title"], "Edited")
        self.version("b", 2)
        self.preview()
        self.assertTrue(self.update(root, **choose)["changed"])

    def save(self, root, data):
        identifier = game_id(root)
        _, revision = saves.battery_save(self.registry, identifier)
        saves.keep_battery_save(self.registry, identifier, data, revision, saves.save_epoch())

    def back(self, root, **options):
        return installs.go_back(root, workers=self.workers, registry=self.registry, **options)

    def confirm(self, question):
        self.assertTrue(question["needsChoice"])
        return {"choice": "take_theirs", "expect": question["expect"]}

    def test_battery_confirmation_and_offline_restore_keep_newer_progress(self):
        root = self.accept(self.preview())
        self.save(root, b"level one")
        self.version("b", 2)
        asked = self.update(root)
        self.assertEqual(asked["expect"]["saveWarning"], "compatibility")
        self.assertFalse(self.update(root, choice="keep_mine")["changed"])
        self.assertIsNone(install_previous.shown(root))
        self.save(root, b"level two")
        self.refused("CHANGED", lambda: self.update(root, **self.confirm(asked)))
        self.assertTrue(self.update(root, **self.confirm(self.update(root)))["changed"])
        identifier = game_id(root)
        self.assertEqual(saves.battery_save(self.registry, identifier)[0], b"level two")
        self.assertEqual(saves.read_backup(self.registry.directory, identifier, digest(b"level two")), b"level two")
        self.open.side_effect = AssertionError("Go back must be offline")
        self.save(root, b"level three")
        asked = self.back(root)
        self.assertEqual(asked["expect"]["saveWarning"], "restore")
        self.assertEqual(saves.battery_save(self.registry, identifier)[0], b"level three")
        self.save(root, b"level four")
        self.refused("CHANGED", lambda: self.back(root, **self.confirm(asked)))
        self.assertTrue(self.back(root, **self.confirm(self.back(root)))["changed"])
        self.assertEqual(saves.battery_save(self.registry, identifier)[0], b"level two")
        self.assertEqual(saves.read_backup(self.registry.directory, identifier, digest(b"level four")), b"level four")
        self.assertEqual(release.installed(root)["commit"], "a" * 40)
        self.assertIsNone(install_previous.shown(root))

    def test_layout_change_requires_confirmation_even_without_a_save(self):
        root = self.accept(self.preview())
        self.version("b", 2, ram=3)
        asked = self.update(root)
        self.assertEqual(asked["expect"]["saveWarning"], "layout")
        self.assertTrue(self.update(root, **self.confirm(asked))["changed"])
        self.save(root, b"first save")
        asked = self.back(root)
        self.assertEqual(asked["expect"]["saveWarning"], "clear")
        self.assertTrue(self.back(root, **self.confirm(asked))["changed"])
        self.assertEqual(saves.battery_save(self.registry, game_id(root))[0], b"")
        self.assertEqual(
            saves.read_backup(self.registry.directory, game_id(root), digest(b"first save")), b"first save"
        )

    def test_save_arriving_after_review_prevents_swap(self):
        root = self.accept(self.preview())
        self.version("b", 2)

        def step(name):
            if name == "installing":
                self.save(root, b"late save")

        self.refused("CHANGED", lambda: self.update(root, step=step))
        self.assertEqual(saves.battery_save(self.registry, game_id(root))[0], b"late save")
        self.assertEqual(release.installed(root)["commit"], "a" * 40)
        self.assertIsNone(install_previous.shown(root))

    def test_backup_and_swap_failures_preserve_rom_slot_and_progress(self):
        root = self.accept(self.preview())
        self.save(root, b"first")
        self.version("b", 2)
        self.update(root, **self.confirm(self.update(root)))
        self.save(root, b"second")
        self.version("c", 3)
        with mock.patch.object(saves, "_write", side_effect=OSError("disk full")):
            self.refused("SAVE_UNAVAILABLE", lambda: self.update(root, **self.confirm(self.update(root))))
        with mock.patch.object(install_swap, "carry", side_effect=OSError("disk full")):
            self.refused("SWAP_FAILED", lambda: self.update(root, **self.confirm(self.update(root))))
        with mock.patch.object(saves, "restore_snapshot", side_effect=OSError("disk full")):
            self.refused("SWAP_FAILED", lambda: self.back(root, **self.confirm(self.back(root))))
        self.assertEqual(release.installed(root)["commit"], "b" * 40)
        self.assertEqual(install_previous.shown(root)["commit"], "a" * 40)
        self.assertEqual(saves.battery_save(self.registry, game_id(root))[0], b"second")
        self.assertTrue(self.back(root, **self.confirm(self.back(root)))["changed"])
        self.assertEqual(saves.battery_save(self.registry, game_id(root))[0], b"first")

    def test_damaged_backup_cannot_replace_new_progress(self):
        root = self.accept(self.preview())
        self.save(root, b"first")
        self.version("b", 2)
        self.update(root, **self.confirm(self.update(root)))
        self.save(root, b"second")
        folder = self.registry.directory / "saves"
        backup = folder / f"{game_id(root)}.{digest(b'first')}.sav"
        backup.write_bytes(b"broken")
        self.refused("SAVE_UNAVAILABLE", lambda: self.back(root, **self.confirm(self.back(root))))
        self.assertEqual(saves.battery_save(self.registry, game_id(root))[0], b"second")
        self.assertEqual(install_previous.shown(root)["commit"], "a" * 40)

    def test_linked_save_is_not_treated_as_absent(self):
        root = self.accept(self.preview())
        self.version("b", 2)
        folder = self.registry.directory / "saves"
        folder.mkdir(exist_ok=True)
        external = self.home.base / "other.sav"
        external.write_bytes(b"unrelated")
        (folder / f"{game_id(root)}.sav").symlink_to(external)
        self.refused("SAVE_UNAVAILABLE", lambda: self.update(root))
        self.assertEqual(release.installed(root)["commit"], "a" * 40)
        self.assertEqual(external.read_bytes(), b"unrelated")

    def test_keep_both_restores_previous_save_and_moves_new_progress_to_remix(self):
        root = self.accept(self.preview())
        self.save(root, b"before")
        self.version("b", 2)
        self.update(root, **self.confirm(self.update(root)))
        self.save(root, b"after")
        self.write_card(root, title="Edited")
        asked = self.back(root)
        result = self.back(root, choice="keep_both", expect=asked["expect"])
        self.assertEqual(saves.battery_save(self.registry, game_id(root))[0], b"before")
        self.assertEqual(saves.battery_save(self.registry, game_id(result["remix"]))[0], b"after")
        self.registry.remove(game_id(result["remix"]))
        for data in (b"before", b"after"):
            self.assertEqual(saves.read_backup(self.registry.directory, game_id(root), digest(data)), data)

    def test_game_delete_removes_its_private_backups(self):
        root = self.accept(self.preview())
        self.save(root, b"old")
        self.version("b", 2)
        self.update(root, **self.confirm(self.update(root)))
        identifier = game_id(root)
        folder = self.registry.directory / "saves"
        backup = folder / f"{identifier}.{digest(b'old')}.sav"
        self.assertEqual(backup.read_bytes(), b"old")
        other = folder / f"123456789abc.{digest(b'other')}.sav"
        other.write_bytes(b"other")
        self.registry.remove(identifier)
        self.assertFalse(backup.exists())
        self.assertEqual(other.read_bytes(), b"other")
