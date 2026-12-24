"""Real reviews and local Git pushes. Only the GitHub REST responses are simulated."""

import base64
import hashlib
import json
import subprocess
import threading
from datetime import datetime, UTC
from unittest import mock

from backend.game import file_sha256, release
from backend.hermes import host as hermes_host
from backend.publish import github_repository, publish_github
from backend.publish.gateway import discover, discover_fork, discover_listing, share_rpcs
from backend.system import flags as experiments
from tests.backend.publish.publish_fakes import ACCOUNT, REPO, TOKEN, PublishBase
from tests.support import encode_png, git


class DiscoverPublish(PublishBase):
    def setUp(self):
        super().setUp()
        self.github_repo()
        self.enterContext(mock.patch("backend.hermes.host.serves_studio", return_value=True))
        self.selection = self.enterContext(
            mock.patch.object(experiments, "read", return_value=experiments.Selection(("discover",)))
        )
        self.rpc = share_rpcs.rpc_game_share(mock.Mock())
        self.report = {
            "ok": True,
            "title": "Space Game",
            "checks": [],
            "screenshots": [],
            "romSha256": file_sha256(self.root / "build/game.gbc"),
        }
        self.enterContext(mock.patch.object(discover.discover_local, "inspect", return_value=self.report))
        png = (self.root / "cover.png").read_bytes() + b"hidden metadata"
        self.draft = {
            "title": "Space Game",
            "description": "Fly!",
            "genre": "Arcade",
            "rights": True,
            "screenshots": [base64.b64encode(png).decode()],
        }
        self.params = {"id": self.game_id, "kind": "publish", "repo": REPO, "mode": "game", "account": ACCOUNT["login"]}
        self.enterContext(mock.patch.object(discover_fork, "_PENDING", {}))
        self.api = FakeGitHub(self)
        self.enterContext(mock.patch.object(publish_github, "request", side_effect=self.api))
        self.catalogue = self.enterContext(mock.patch.object(discover.catalogue, "lookup", return_value=None))

    def creator(self, action, **fields):
        return self.rpc({"action": "discover" + action, "game": self.game_id, "account": ACCOUNT["login"], **fields})

    def review(self, changes="Listed.", **fields):
        return self.rpc({**self.params, "action": "review", "discover": {**self.draft, **fields}, "changes": changes})

    def test_a_listing_needs_release_notes_too(self):
        report = self.review(changes="")
        self.assertTrue(report["ok"], report)
        self.assertNotIn("review", report)
        self.assertIn("review", self.review())

    def upload(self, **fields):
        return self.confirm(self.review(**fields))

    def plain_upload(self, text):
        (self.root / "README.md").write_text(f"# Space Game\n\n{text}\n")
        checked = self.rpc({**self.params, "action": "review", "changes": text})
        self.assertTrue(checked["hasGallery"])
        self.assertNotIn("listed", checked["published"])
        return self.confirm(checked)

    def confirm(self, checked):
        self.assertTrue(checked["ok"], checked)

        def start(_request, _intent, run, admit):
            admit()
            return run(mock.Mock())

        with mock.patch.object(share_rpcs, "started", start):
            result = self.rpc(
                {**self.params, "action": "confirm", "requestId": "review123", "review": checked["review"]}
            )
        self.assertTrue(result["ok"], result)
        record = release.published(self.root)
        self.assertEqual({item["path"]: item["sha256"] for item in checked["manifest"]}, record["files"])
        self.assertFalse(release.unpublished_changes(self.root))
        return record

    def test_renamed_repository_stops_status_without_following_a_reused_name(self):
        self.upload()
        self.github_repo(full_name="pixel-maker/Renamed")
        renamed = self.fixture["api"][f"repos/{REPO}"]
        self.assertEqual(self.creator("Status")["code"], "REPO_RENAMED")
        self.fixture["api"]["repositories/77"] = self.fixture["api"]["repos/pixel-maker/Renamed"] = renamed
        self.github_repo(number=88)
        self.assertEqual(self.creator("Status")["code"], "REPO_RENAMED")
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.assertFalse(self.api.writes)
        self.github_repo(status=403)
        self.assertNotEqual(self.creator("Status")["code"], "REPO_RENAMED")

    def test_disabled_blocks_creator_actions_before_reading_a_game_or_contacting_github(self):
        self.selection.return_value = experiments.Selection()
        with mock.patch.object(share_rpcs, "game_root") as read:
            for action in ("Check", "Gallery", "Submit", "Status", "Withdraw"):
                self.assertEqual(self.creator(action)["code"], "FLAG_OFF")
            self.assertEqual(self.review()["code"], "FLAG_OFF")
            read.assert_not_called()
        self.assertFalse(self.api.writes)
        with mock.patch.object(experiments, "read", return_value=experiments.Selection(("discover",))):
            self.assertEqual(self.creator("Check"), self.report)

    def test_disabled_refuses_a_stale_listing_review_even_without_submit(self):
        reviews = [self.review()["review"] for _ in range(2)]
        self.selection.return_value = experiments.Selection()
        for index, key in enumerate(reviews):
            result = self.rpc(
                {
                    **self.params,
                    "action": "confirm",
                    "review": key,
                    "requestId": "review123" + str(index),
                    "submit": bool(index),
                }
            )
            self.assertEqual(result.get("code"), "FLAG_OFF", result)
        self.assertFalse(self.api.writes)
        self.assertEqual(self.refs(), {})
        plain = self.rpc({**self.params, "action": "review", "changes": "First."})
        self.assertTrue(plain["ok"], plain)
        self.assertIn("review", plain)

    def test_only_reviewed_files_are_uploaded_and_listing_only_edits_can_ship(self):
        self.assertEqual(self.creator("Check"), self.report)
        (self.root / "discover").mkdir()
        (self.root / "discover/private.txt").write_text("personal")
        self.report["checks"] = [{"status": "warning", "message": "Limited motion."}]
        record = self.upload()
        names = {path for path in record["files"] if path.startswith("discover/")}
        self.assertEqual(names, {"discover/listing.json", "discover/01.png"})
        listing = self.api.listing(record["commit"])
        self.assertEqual(
            json.loads(listing),
            {"title": "Space Game", "description": "Fly!", "genre": "Arcade", "changelog": "Listed."},
        )
        self.assertNotIn(b"hidden metadata", discover_listing._screenshot(self.draft["screenshots"][0]))
        self.assertFalse((self.root / "discover/01.png").exists())
        self.assertFalse(self.api.writes)
        self.assertFalse(self.review()["ok"])
        second = self.upload(title="Space Game II")
        self.assertNotEqual(record["commit"], second["commit"])
        self.assertNotEqual(record["files"]["discover/listing.json"], second["files"]["discover/listing.json"])

    def test_hosting_needs_its_own_flag_at_review_and_confirmation(self):
        self.assertEqual(self.review(mirror=True)["code"], "FLAG_OFF")
        with mock.patch.object(
            experiments, "read", return_value=experiments.Selection(("discover", "discover_hosting"))
        ):
            key = self.review(mirror=True)["review"]
        result = self.rpc({**self.params, "action": "confirm", "review": key, "requestId": "oldhosting"})
        self.assertEqual(result.get("code"), "FLAG_OFF", result)
        self.assertFalse(self.api.writes)
        self.assertEqual(self.refs(), {})
        self.assertTrue(self.review(mirror=False)["ok"])

    def test_hosting_is_optional_release_specific_and_never_inferred_from_rights(self):
        self.selection.return_value = experiments.Selection(("discover", "discover_hosting"))
        legacy = self.upload()
        self.assertNotIn("mirror", json.loads(self.api.listing(legacy["commit"])))
        record = self.upload(mirror=True)
        grant = json.loads(self.api.listing(record["commit"]))["mirror"]
        paths = ("build/game.gbc", "cover.png", "discover/01.png", "LICENSE")
        self.assertEqual(
            grant,
            {
                "purpose": "discover-delivery-v1",
                "version": record["version"],
                "repository": REPO.lower(),
                "files": {path: record["files"][path] for path in paths},
            },
        )
        self.assertFalse(self.review(mirror=True)["ok"])
        self.api.images = {"discover/01.png": discover_listing._screenshot(self.draft["screenshots"][0])}
        self.assertTrue(self.creator("Gallery", commit=record["commit"])["ok"])
        withdrawn = self.upload(mirror=False)
        self.assertNotIn("mirror", json.loads(self.api.listing(withdrawn["commit"])))

    def test_cover_is_sanitized_in_source_upload_without_dirtying_the_original(self):
        path = self.root / "cover.png"
        data = path.read_bytes()
        private = discover_listing._chunk(b"tEXt", b"Author\0Test name")
        original = data[:33] + private + data[33:] + b"hidden payload"
        path.write_bytes(original)
        self.rebuild()
        expected = discover_listing._screenshot(base64.b64encode(data).decode())
        digest = hashlib.sha256(expected).hexdigest()
        self.params["mode"] = "source"
        preview = self.review()["discoverPreview"]
        record = self.upload()

        def published(name):
            return subprocess.check_output(["git", "show", record["commit"] + ":" + name], cwd=self.remote(REPO))

        self.assertEqual(published("cover.png"), expected)
        self.assertEqual(base64.b64decode(preview["cover"]), published("cover.png"))
        self.assertEqual([base64.b64decode(shot) for shot in preview["screenshots"]], [published("discover/01.png")])
        self.assertEqual(json.loads(published("game.json"))["coverSha256"], digest)
        self.assertEqual(record["files"]["cover.png"], digest)
        self.assertEqual(path.read_bytes(), original)
        self.assertFalse(release.unpublished_changes(self.root))
        self.assertFalse(self.review()["ok"])
        old = dict(record, files={**record["files"], "cover.png": hashlib.sha256(original).hexdigest()})
        self.assertTrue(discover_listing.changed(old, [{"path": k, "sha256": v} for k, v in record["files"].items()]))

    def test_local_thumbnail_cannot_replace_a_discover_cover(self):
        cover = self.root / "cover.png"
        hermes_host.registry().save_thumb(self.game_id, cover.read_bytes())
        cover.unlink()
        self.rebuild()
        answer = self.review()
        self.assertNotIn("review", answer)
        self.assertIn("CARD", [item["code"] for item in answer["blocking"]])
        self.assertFalse(self.api.writes)

    def test_ambiguous_or_damaged_cover_cannot_be_published(self):
        path = self.root / "cover.png"
        data = path.read_bytes()
        for damaged in (data[:-1] + b"x", data[:-12], data[:33] + data[8:33] + data[33:]):
            path.write_bytes(damaged)
            self.rebuild()
            self.assertNotIn("review", self.review())
        self.assertFalse(self.api.writes)

    def test_editing_only_metadata_preserves_three_ordered_published_screenshots(self):
        def shot(red):
            return base64.b64encode(encode_png(160, 144, lambda x, y: (red, x, y, 255))).decode()

        shots = [shot(90), shot(10), shot(50)]
        self.assertFalse(self.review()["hasGallery"])
        record = self.upload(screenshots=shots)
        self.assertTrue(self.review()["hasGallery"])
        self.api.images = {
            name: discover_listing._screenshot(image) for name, image in zip(discover_listing.SHOTS, shots, strict=True)
        }
        answer = self.creator("Gallery", commit=record["commit"])
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(answer["commit"], record["commit"])
        self.assertEqual(answer["listing"]["description"], self.draft["description"])
        self.report["screenshots"] = shots
        self.assertEqual(self.creator("Check")["screenshots"], answer["screenshots"])
        self.assertEqual([base64.b64decode(item) for item in answer["screenshots"]], list(self.api.images.values()))
        self.assertFalse(self.api.writes)
        revised = self.upload(description="Fly higher!", screenshots=answer["screenshots"])
        for path in discover_listing.SHOTS:
            self.assertEqual(record["files"][path], revised["files"][path])
        self.assertFalse(self.creator("Gallery", commit=record["commit"])["ok"])

    def test_plain_updates_keep_the_newest_listing_and_screenshots_editable(self):
        self.selection.return_value = experiments.Selection(("discover", "discover_hosting"))
        listed = self.upload(mirror=True, screenshots=self.draft["screenshots"] * 2)
        self.assertNotIn("listed", listed)
        shot = discover_listing._screenshot(self.draft["screenshots"][0])
        self.api.images = {"discover/01.png": shot, "discover/02.png": shot}
        for text in ("A plain update.", "Another plain update."):
            plain = self.plain_upload(text)
            self.assertFalse([path for path in plain["files"] if path.startswith("discover/")])
            self.assertEqual((plain["listed"]["commit"], plain["listed"]["version"]), (listed["commit"], "0.0.1"))
            answer = self.creator("Gallery", commit=plain["commit"])
            self.assertTrue(answer["ok"], answer)
            self.assertEqual(answer["commit"], plain["commit"])
            self.assertEqual(answer["listing"], {"title": "Space Game", "description": "Fly!", "genre": "Arcade"})
            self.assertEqual([base64.b64decode(item) for item in answer["screenshots"]], [shot, shot])
        self.assertFalse(self.creator("Gallery", commit=listed["commit"])["ok"])
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.assertFalse(self.api.writes)
        again = self.upload(screenshots=answer["screenshots"])
        self.assertNotIn("listed", again)
        self.assertNotIn("mirror", json.loads(self.api.listing(again["commit"])))
        self.assertEqual(again["files"]["discover/02.png"], listed["files"]["discover/02.png"])

    def test_a_hosted_listing_opens_after_a_rename_and_a_plain_update_but_cannot_be_submitted(self):
        self.selection.return_value = experiments.Selection(("discover", "discover_hosting"))
        listed = self.upload(mirror=True)
        self.api.images = {"discover/01.png": discover_listing._screenshot(self.draft["screenshots"][0])}
        renamed = "pixel-maker/Renamed"
        self.remote(REPO).rename(self.remote(renamed))
        self.github_repo(full_name=renamed)
        self.fixture["api"]["repositories/77"] = self.fixture["api"][f"repos/{renamed}"]
        self.write_fixture()
        self.api.repo = renamed
        plain = self.plain_upload("A plain update.")
        self.assertEqual((plain["repo"], plain["listed"]["commit"]), (renamed, listed["commit"]))
        answer = self.creator("Gallery", commit=plain["commit"])
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(answer["listing"]["title"], "Space Game")
        account = mock.Mock(id=ACCOUNT["id"], login=ACCOUNT["login"])
        with self.assertRaises(discover_listing.JobError):
            discover_listing.published(account, {**plain, **plain["listed"]})

    def test_gallery_never_returns_unverified_or_partial_images_or_submits(self):
        record = self.upload(screenshots=self.draft["screenshots"] * 2)
        commit = record["commit"]
        with mock.patch.object(discover, "_submit") as submit:
            for params in ({}, {"account": None, "commit": commit}, {"commit": "b" * 40}):
                self.assertFalse(self.creator("Gallery", **params)["ok"])
            with mock.patch.object(github_repository, "read", return_value={"state": "missing"}):
                self.assertFalse(self.creator("Gallery", commit=commit)["ok"])
            self.api.images = {"discover/01.png": discover_listing._screenshot(self.draft["screenshots"][0])}
            for image in (None, b"corrupt", self.api.images["discover/01.png"] + b"hidden"):
                self.api.images["discover/02.png"] = image
                answer = self.creator("Gallery", commit=commit)
                self.assertFalse(answer["ok"])
                self.assertNotIn("screenshots", answer)
            with (
                mock.patch.object(release, "published", side_effect=[record, None]),
                mock.patch.object(discover_listing, "gallery", return_value={"ok": True}),
            ):
                self.assertFalse(self.creator("Gallery", commit=commit)["ok"])
            submit.assert_not_called()
        self.assertFalse(self.api.writes)

    def test_source_can_include_three_shots_and_drop_removed_frames_in_a_new_release(self):
        self.params["mode"] = "source"
        record = self.upload(screenshots=self.draft["screenshots"] * 3)
        self.assertTrue(record["source"])
        self.assertTrue(all(path in record["files"] for path in discover_listing.SHOTS))
        checked = self.review()
        self.assertEqual(checked["removed"], ["discover/02.png", "discover/03.png"])
        new = self.upload()
        self.assertTrue(new["source"])
        self.assertNotIn("discover/03.png", new["files"])

    def test_rgb_screenshot_cannot_expose_transparent_pixels(self):
        rgba = encode_png(160, 144, lambda x, y: (x, y, 42, 255))
        rgb = discover_listing._screenshot(base64.b64encode(rgba).decode())

        def keyed(red):
            key = discover_listing._chunk(b"tRNS", bytes((0, red, 0, 0, 0, 42)))
            return base64.b64encode(rgb[:33] + key + rgb[33:]).decode()

        self.assertTrue(self.review(screenshots=[keyed(255)])["ok"])
        keyed_rgb = base64.b64decode(keyed(255))
        split = keyed_rgb[:33] + discover_listing._chunk(b"IDAT", b"") + keyed_rgb[33:]
        self.assertNotIn("review", self.review(screenshots=[base64.b64encode(split).decode()]))
        answer = self.review(screenshots=[keyed(0)])
        self.assertFalse(answer["ok"])
        self.assertNotIn("review", answer)
        self.assertFalse(self.api.writes)

    def test_overrides_and_failed_preflight_cannot_get_a_review(self):
        for invalid in (
            {"rights": 1},
            {"mirror": 1},
            {"mirror": "yes"},
            {"title": "a\nb"},
            {"genre": "Unknown"},
            {"description": "x" * 501},
            {"screenshots": []},
            {"screenshots": ["not a png"]},
            {"screenshots": self.draft["screenshots"] * 4},
            {"description": TOKEN},
        ):
            with self.subTest(invalid=list(invalid)):
                result = self.review(**invalid)
                self.assertFalse(result["ok"], result)
                self.assertNotIn("review", result)
        self.report["romSha256"] = "a" * 64
        self.assertFalse(self.review()["ok"])
        self.report["checks"] = [{"status": "failed", "message": "Rebuild."}]
        self.assertEqual(self.review()["blocking"][0]["message"], "Rebuild.")

    def test_multiline_metadata_is_scanned_before_issuing_a_review(self):
        self.assertTrue(self.review(description="Fly!\nAvoid the meteors.")["ok"])
        for value, code in [(TOKEN, "SECRET"), ("/home/u/private", "HOME_PATH")]:
            with self.subTest(code=code):
                result = self.review(description="Fly!\n" + value)
                self.assertFalse(result["ok"])
                self.assertNotIn("review", result)
                self.assertEqual(result["blocking"][0]["code"], code)
                self.assertNotIn(value, str(result))
        self.assertEqual(self.refs(), {})

    def queue(self, checked):
        queued = []

        def start(_request, intent, run, admit):
            self.assertTrue(intent["submit"])
            admit()
            queued.append(run)
            return {"ok": True}

        with mock.patch.object(share_rpcs, "started", start):
            reply = self.rpc(
                {
                    **self.params,
                    "action": "confirm",
                    "requestId": "review123",
                    "review": checked["review"],
                    "submit": True,
                    "account": "other",
                    "commit": "f" * 40,
                    "discover": self.draft,
                }
            )
        self.assertEqual(reply["ok"], bool(queued), reply)
        return queued

    def test_submission_runs_in_the_confirmed_job_without_a_page_or_second_request(self):
        plain = self.rpc({**self.params, "action": "review", "changes": "First."})
        self.assertFalse(self.queue(plain))
        self.assertEqual(self.refs(), {})
        checked = self.review()
        (run,) = self.queue(checked)
        self.assertFalse(self.queue(checked))
        self.assertFalse(self.api.writes)
        result = run(mock.Mock())
        self.assertTrue(result["ok"])
        self.assertEqual(result["account"], ACCOUNT["login"])
        self.assertEqual(result["submission"]["status"], "checking")
        self.assertEqual(result["commit"], self.api.entry["commit"])
        self.assertEqual(result["commit"], release.published(self.root)["commit"])
        self.assertEqual(self.api.writes.count("/pulls"), 1)

    def test_submission_failure_keeps_publication_and_allows_retry_without_another_push(self):
        (run,) = self.queue(self.review())
        self.api.tampered = True
        result = run(mock.Mock())
        self.assertTrue(result["ok"])
        self.assertFalse(result["submission"]["ok"])
        self.assertEqual(result["warning"], result["submission"]["error"])
        self.assertFalse(self.api.writes)
        self.api.tampered = False
        before = self.refs()
        self.assertEqual(self.creator("Submit", rights=True, commit=result["commit"])["status"], "checking")
        self.assertEqual(self.refs(), before)

    def interrupted(self):
        self.upload()
        self.api.advance = True
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.assertIsNone(self.api.pull)
        self.assertIsNotNone(self.api.head)
        return self.api.head

    def test_interrupted_branch_can_advance_from_its_original_upstream_parent(self):
        previous = self.interrupted()
        result = self.creator("Submit", rights=True)
        self.assertEqual(result["status"], "checking", result)
        self.assertNotEqual(previous, self.api.head)
        parents = self.api.commits[self.api.head]["parents"]
        self.assertEqual([p["sha"] for p in parents], [previous, self.api.tip])
        self.assertEqual(self.api.writes.count("/pulls"), 1)

    def test_interrupted_branch_needs_a_verified_single_listing_before_a_correction(self):
        previous = self.interrupted()
        record = self.upload(description="Avoid the meteors!")
        writes = self.api.writes.copy()
        self.api.filename = "games/88.json"
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.api.filename = "games/77.json"
        parent = self.api.commits[previous]["parents"][0]
        original = parent["sha"]
        parent["sha"] = "a" * 40
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.assertEqual(self.api.writes, writes)
        self.assertEqual(self.api.head, previous)
        parent["sha"] = original
        self.assertEqual(self.creator("Submit", rights=True)["status"], "checking")
        self.assertEqual(self.api.entry["commit"], record["commit"])

    def test_closed_verdict_and_feedback_apply_only_to_the_reviewed_release(self):
        self.upload()
        self.creator("Submit", rights=True)
        self.api.pull["state"] = "closed"
        self.api.reviews = [
            {"user": {"type": "Bot"}, "commit_id": self.api.head, "state": "COMMENT", "body": "Rejected: Old game."}
        ]
        self.assertEqual(self.creator("Status")["feedback"], "Rejected: Old game.")
        new = self.upload(title="New game")
        for body in ("", discover.WITHDRAWN):
            self.api.pull["body"] = body
            answer = self.creator("Status")
            self.assertEqual(answer["commit"], new["commit"])
            self.assertEqual(answer["listing"]["title"], "New game")
            self.assertEqual(answer["status"], "none")
            self.assertNotIn("number", answer)
            self.assertNotIn("feedback", answer)

    def test_lost_pr_response_reconciles_and_submits_the_exact_published_game(self):
        record = self.upload()
        (self.root / "build/game.gbc").write_bytes(b"unpublished")
        self.api.lose_pull = True
        submitted = self.creator("Submit", rights=True, commit=record["commit"])
        self.assertEqual(submitted.get("status"), "checking", submitted)
        self.assertEqual(self.api.writes.count("/pulls"), 1)
        listing = self.api.entry
        self.assertEqual(listing["id"], "77")
        self.assertEqual(listing["commit"], record["commit"])
        self.assertEqual(listing["repository"], REPO)
        self.assertEqual(listing["version"], record["version"])
        for asset in (listing["cover"], listing["rom"], *listing["screenshots"]):
            self.assertEqual(asset["sha256"], record["files"][asset["path"]])
        self.assertEqual(self.creator("Submit", rights=True)["number"], 1)
        self.assertEqual(self.api.writes.count("/git/commits"), 1)
        self.assertEqual(self.api.writes.count("/forks"), 1)
        self.assertEqual(self.api.writes.count("/pulls"), 1)

    def committed_by_hand(self):
        self.upload()
        self.creator("Submit", rights=True)
        self.api.commits[self.api.head]["message"] = "Submit Space Game again for review"
        self.upload(description="Avoid the meteors!")
        return self.api.head

    def test_a_merged_branch_with_a_commit_made_by_hand_takes_the_next_submission(self):
        merged = self.committed_by_hand()
        self.api.pull.update(state="closed", merged_at=datetime.now(UTC).isoformat())
        result = self.creator("Submit", rights=True)
        self.assertEqual((result.get("status"), result.get("number")), ("checking", 2), result)
        self.assertEqual(
            [parent["sha"] for parent in self.api.commits[self.api.head]["parents"]], [merged, self.api.tip]
        )
        self.assertEqual(self.api.entry["description"], "Avoid the meteors!")

    def test_a_commit_made_by_hand_blocks_an_unmerged_branch_and_one_after_the_merge(self):
        head = self.committed_by_hand()
        writes = self.api.writes.copy()
        pull = self.api.pull
        for change in (
            {"state": "open"},
            {"state": "closed"},
            {"merged_at": "2026-01-02T00:00:00Z", "head": {**pull["head"], "sha": "a" * 40}},
        ):
            with self.subTest(change=change):
                pull.update(change)
                answer = self.creator("Submit", rights=True)
                self.assertEqual(answer.get("error"), "The submission branch has unrelated changes.", answer)
                self.assertEqual((self.api.writes, self.api.head), (writes, head))

    def test_the_newest_trusted_decision_for_the_current_head_is_shown(self):
        self.upload()
        self.creator("Submit", rights=True)
        self.api.workflow = {"status": "completed", "conclusion": "success"}

        def review(state, body="", **fields):
            return {"user": {"type": "Bot"}, "commit_id": self.api.head, "state": state, "body": body, **fields}

        def shown():
            answer = self.creator("Status")
            return answer["status"], answer.get("feedback")

        asked = review("COMMENTED", "Changes requested: Fix the cover.\nAnd the title.")
        older = review("CHANGES_REQUESTED", "Fix the title.")
        fixed = ("changesRequested", "Fix the cover.\nAnd the title.")
        reader = {"user": {"type": "User"}, "author_association": "CONTRIBUTOR"}
        maintainer = {"user": {"type": "User"}, "author_association": "MEMBER"}
        for reviews, expected in (
            ([asked], fixed),
            ([{**asked, **maintainer}], fixed),
            ([older, asked], fixed),
            ([asked, older], ("changesRequested", "Fix the title.")),
            ([asked, review("COMMENTED", "Thanks!")], fixed),
            ([asked, review("APPROVED")], ("inReview", None)),
            ([{**asked, **reader}], ("inReview", None)),
            ([{**asked, "commit_id": "a" * 40}], ("inReview", None)),
            ([review("COMMENTED", "Were changes requested: yes")], ("inReview", None)),
        ):
            with self.subTest(reviews=reviews):
                self.api.reviews = reviews
                self.assertEqual(shown(), expected)
        self.api.pull["state"] = "closed"
        self.api.reviews = [asked, review("COMMENTED", "Rejected: Not a game.")]
        self.assertEqual(shown(), ("rejected", "Rejected: Not a game."))

    def test_both_change_request_forms_cost_the_same_reads_and_a_new_revision_retires_them(self):
        self.upload()
        self.creator("Submit", rights=True)
        costs = []
        for state, body in (("CHANGES_REQUESTED", "Fix it."), ("COMMENTED", "Changes requested: Fix it.")):
            self.api.reviews = [{"user": {"type": "Bot"}, "commit_id": self.api.head, "state": state, "body": body}]
            before = self.api.count
            self.assertEqual(self.creator("Status")["feedback"], "Fix it.")
            costs.append(self.api.count - before)
        self.assertEqual(costs, [4, 4])
        self.upload(description="Avoid the meteors!")
        self.assertEqual(self.creator("Submit", rights=True)["number"], 1)
        self.assertEqual(self.creator("Status")["status"], "checking")

    def test_withdrawal_resubmission_and_change_request_on_a_new_head(self):
        self.upload()
        self.assertEqual(self.creator("Submit", rights=True)["status"], "checking")
        self.assertFalse(self.creator("Withdraw", number=2)["ok"])
        self.assertFalse(self.creator("Withdraw", number=True)["ok"])
        self.assertEqual(self.creator("Withdraw", number=1)["status"], "withdrawn")
        self.assertEqual(self.creator("Status")["status"], "withdrawn")
        self.assertEqual(self.creator("Submit", rights=True)["number"], 2)
        self.api.reviews = [
            {
                "user": {"type": "Bot"},
                "commit_id": self.api.head,
                "state": "CHANGES_REQUESTED",
                "body": "Improve description.",
            }
        ]
        changes = self.creator("Status")
        self.assertEqual(changes["status"], "changesRequested")
        self.assertEqual(changes["feedback"], "Improve description.")
        self.upload(description="Avoid the meteors!")
        self.assertEqual(self.creator("Status")["status"], "none")
        result = self.creator("Submit", rights=True)
        self.assertEqual(result["number"], 2)
        self.assertEqual(self.creator("Status")["status"], "checking")
        self.assertEqual(self.api.entry["description"], "Avoid the meteors!")
        self.api.pull["state"] = "closed"
        self.api.reviews = [
            {
                "user": {"type": "Bot"},
                "commit_id": self.api.head,
                "state": "COMMENT",
                "body": "Rejected: Invalid assets.",
            }
        ]
        rejected = self.creator("Status")
        self.assertEqual(rejected["status"], "rejected")
        self.assertEqual(rejected["feedback"], "Rejected: Invalid assets.")
        self.assertFalse(self.creator("Withdraw", number=2)["ok"])

    def test_first_contributor_waits_for_the_current_workflow_without_another_push(self):
        self.upload()
        self.creator("Submit", rights=True)
        writes = self.api.writes.copy()
        self.api.workflow = {"status": "completed", "conclusion": "action_required"}
        self.assertEqual(self.creator("Status")["status"], "awaitingApproval")
        self.assertEqual(self.creator("Submit", rights=True)["status"], "awaitingApproval")
        self.assertEqual(self.api.writes, writes)
        self.api.workflow = {"status": "in_progress", "conclusion": None}
        self.assertEqual(self.creator("Status")["status"], "checking")
        for foreign in (
            {"created_at": "2025-01-01T00:00:00Z"},
            {"head_sha": "f" * 40},
            {"head_branch": "other"},
            {"head_repository": {"id": 333}},
            {"repository": {"full_name": "other/discover"}},
            {"pull_requests": [{"number": 2}]},
            {"event": "push"},
            {"path": ".github/workflows/publish.yml"},
        ):
            with self.subTest(foreign=foreign):
                self.api.workflow = {"status": "completed", "conclusion": "success", **foreign}
                self.assertEqual(self.creator("Status")["status"], "checking")
        self.api.workflow = {"status": "completed", "conclusion": "success"}
        self.assertEqual(self.creator("Status")["status"], "inReview")

    def test_failed_first_fork_lookup_still_allows_creation(self):
        self.upload()
        self.api.lookup_error = True
        result = self.creator("Submit", rights=True)
        self.assertEqual(result.get("status"), "checking", result)
        self.assertEqual(self.api.writes.count("/forks"), 1)

    def test_lost_fork_response_is_reconciled_and_can_expire(self):
        self.upload()
        self.api.lose_fork = True
        with mock.patch.object(discover_fork, "time") as clock:
            clock.monotonic.return_value = 100
            self.assertEqual(self.creator("Submit", rights=True)["code"], "FORK_PENDING")
            self.api.lose_fork = False
            self.assertEqual(self.creator("Submit", rights=True)["code"], "FORK_PENDING")
            self.assertEqual(self.api.writes, ["/forks"])
            clock.monotonic.return_value += discover_fork._RECONCILE_SECONDS + 1
            self.assertEqual(self.creator("Submit", rights=True)["status"], "checking")
            self.assertEqual(self.api.writes.count("/forks"), 2)

    def test_pending_fork_is_read_again_without_a_duplicate_creation(self):
        self.upload()
        self.api.pending = True
        self.assertEqual(self.creator("Submit", rights=True)["code"], "FORK_PENDING")
        self.assertEqual(self.creator("Submit", rights=True)["code"], "FORK_PENDING")
        self.assertEqual(self.api.writes, ["/forks"])
        self.api.pending = False
        self.assertEqual(self.creator("Submit", rights=True)["status"], "checking")
        self.assertEqual(self.api.writes.count("/forks"), 1)

    def test_status_tracks_checks_and_the_filtered_catalogue(self):
        self.assertEqual(self.creator("Status")["status"], "none")
        self.upload()
        self.assertEqual(self.creator("Status")["listing"]["title"], "Space Game")
        self.creator("Submit", rights=True)
        check = {
            "name": "Verify submission",
            "head_sha": self.api.head,
            "app": {"slug": "github-actions"},
            "status": "completed",
            "conclusion": "failure",
            "output": {"title": "Bad cartridge."},
        }
        self.api.checks = [check]
        self.assertEqual(self.creator("Status")["status"], "failed")
        self.assertEqual(self.creator("Status")["feedback"], "Bad cartridge.")
        check["output"]["title"] = None
        self.assertEqual(self.creator("Status")["feedback"], "Verify submission failed.")
        old = self.api.head
        self.assertEqual(self.creator("Submit", rights=True)["status"], "checking")
        self.assertNotEqual(self.api.head, old)
        self.assertEqual(self.api.writes.count("/pulls"), 1)
        check["head_sha"] = self.api.head
        check["output"]["title"] = "Verification unavailable. Retry checks."
        self.assertEqual(self.creator("Status")["status"], "unavailable")
        old = self.api.head
        self.assertEqual(self.creator("Submit", rights=True)["status"], "checking")
        self.assertNotEqual(self.api.head, old)
        self.assertEqual(self.api.writes.count("/pulls"), 1)
        check["head_sha"] = self.api.head
        check["conclusion"] = "success"
        self.assertEqual(self.creator("Status")["status"], "inReview")
        self.api.pull.update(state="closed", merged_at=datetime.now(UTC).isoformat())
        self.assertEqual(self.creator("Status")["status"], "publishing")
        self.api.pull["merged_at"] = "2020-01-01T00:00:00Z"
        self.assertEqual(self.creator("Status")["status"], "notLive")
        self.catalogue.return_value = self.api.entry
        self.assertEqual(self.creator("Status")["status"], "live")

    def test_a_live_status_reads_the_account_once_and_its_answers_at_once(self):
        self.upload()
        self.creator("Submit", rights=True)
        self.api.pull.update(state="closed", merged_at=datetime.now(UTC).isoformat())
        self.catalogue.return_value = self.api.entry
        together, reads = threading.Barrier(3, timeout=5), []
        repository = github_repository.read

        def read(account, endpoint, **options):
            reads.append(endpoint)
            together.wait()
            return self.api(account, endpoint, **options)

        def owner(*args, **options):
            together.wait()
            return repository(*args, **options)

        before = len(self.gh_calls())
        with (
            mock.patch.object(publish_github, "request", side_effect=read),
            mock.patch.object(github_repository, "read", side_effect=owner),
        ):
            self.assertEqual(self.creator("Status")["status"], "live")
        self.assertEqual([call["args"][-1] for call in self.gh_calls()[before:]], ["user", "graphql"])
        self.assertEqual(len(reads), 2, "the listing and the pull request, one gh process each")

    def test_an_account_that_does_not_own_the_game_is_refused_before_reading_github(self):
        self.upload()
        self.fixture["api"]["user"]["body"]["login"] = "someone-else"
        self.write_fixture()
        before = len(self.gh_calls())
        with mock.patch.object(publish_github, "request") as request:
            self.assertEqual(
                self.creator("Status", account="someone-else")["error"], "Choose the account that owns this game."
            )
        request.assert_not_called()
        self.assertEqual([call["args"][-1] for call in self.gh_calls()[before:]], ["user"])

    def test_another_pull_or_user_cannot_be_updated_or_withdrawn(self):
        self.upload()
        self.assertEqual(self.creator("Submit", rights=True)["number"], 1)
        before = self.api.writes.copy()
        self.api.filename = "games/999.json"
        self.assertFalse(self.creator("Withdraw", number=1)["ok"])
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.api.filename = "games/77.json"
        self.api.pull["user"]["id"] = 99
        self.assertFalse(self.creator("Withdraw", number=1)["ok"])
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.assertEqual(before, self.api.writes)

    def test_no_writes_without_rights_matching_release_fork_and_owner(self):
        record = self.upload()
        self.assertFalse(self.creator("Submit", rights=False)["ok"])
        self.assertFalse(self.creator("Submit", rights=True, commit="b" * 40)["ok"])
        self.github_repo(number=999)
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.github_repo(private=True)
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.github_repo()
        self.api.tampered = True
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.api.tampered = False
        self.api.fork = {"full_name": "pixel-maker/discover", "owner": {"id": 999}}
        self.assertFalse(self.creator("Submit", rights=True)["ok"])
        self.assertEqual(release.published(self.root)["commit"], record["commit"])
        self.assertEqual(self.api.writes, [])


class FakeGitHub:
    def __init__(self, case):
        self.case = case
        self.repo = REPO
        self.count = 0
        self.writes = []
        self.reviews = []
        self.checks = []
        self.workflow = None
        self.lose_fork = self.lookup_error = self.pending = False
        self.pull = self.fork = self.head = None
        self.lose_pull = self.tampered = False
        self.filename = "games/77.json"
        self.commits = {}
        self.advance = False
        self.base = self.tip = "b" * 40
        self.tree = "c" * 40
        self.branch = "hermretro/discover-77"
        self.upstream = "repos/HermRetro/discover"
        self.target = "repos/pixel-maker/discover"

    def listing(self, commit):
        return git(self.case.remote(self.repo), "show", commit + ":discover/listing.json", strip=False).encode()

    def __call__(self, account, endpoint, *, method="GET", body=None, missing=False):
        self.case.assertEqual(account.id, ACCOUNT["id"])
        self.count += 1
        if endpoint.startswith("repos/" + self.repo + "/contents/discover/listing.json?ref="):
            raw = self.listing(endpoint.split("=")[1])
            return {
                "type": "file",
                "encoding": "base64",
                "content": base64.b64encode(raw + (b" " if self.tampered else b"")).decode(),
            }
        if endpoint.startswith("repos/" + self.repo + "/contents/discover/"):
            self.case.assertEqual(method, "GET")
            path, commit = endpoint.split("/contents/")[1].split("?ref=")
            record = release.published(self.case.root)
            self.case.assertEqual(commit, record.get("listed", record)["commit"])
            image = self.images[path]
            if image is None:
                return None
            return {"type": "file", "encoding": "base64", "content": base64.encodebytes(image).decode()}
        repo = self.target if endpoint.startswith(self.target) else self.upstream
        path = endpoint.removeprefix(repo)
        if method != "GET":
            self.writes.append(path)
        return self.respond(repo, path, method, body)

    def respond(self, repo, path, method, body):
        if path == "":
            if self.lookup_error:
                self.lookup_error = False
                raise publish_github.GitHubError("GITHUB_UNAVAILABLE", "Lost lookup.")
            return None if self.pending else self.fork
        if path.startswith("/pulls?"):
            return [self.pull] if self.pull else []
        if path == "/forks":
            if self.lose_fork:
                error = publish_github.GitHubError("GITHUB_UNAVAILABLE", "Lost fork request.")
                error.write_possible = True
                raise error
            self.fork = {
                "id": 123,
                "full_name": "pixel-maker/discover",
                "owner": {"id": ACCOUNT["id"]},
                "private": False,
                "fork": True,
                "permissions": {"push": True},
                "parent": {"full_name": discover.UPSTREAM},
            }
            return self.fork
        if path == "/git/commits/" + self.tip:
            return {"sha": self.tip, "tree": {"sha": self.tree}}
        if path.startswith("/git/ref/heads/"):
            sha = self.tip if repo == self.upstream else self.head
            return {"ref": path.replace("/git/ref/", "refs/"), "object": {"sha": sha}} if sha else None
        if path == "/git/trees":
            self.case.assertEqual(repo, self.target)
            self.case.assertEqual(body["base_tree"], self.tree)
            (item,) = body["tree"]
            self.case.assertEqual(item["path"], "games/77.json")
            self.entry = json.loads(item["content"])
            self.sha = hashlib.sha1((self.tree + item["content"]).encode()).hexdigest()
            return {"sha": self.sha}
        if path == "/git/commits":
            sha = f"{len(self.commits) + 1:040x}"
            self.commits[sha] = {
                "sha": sha,
                "tree": {"sha": self.sha},
                "message": body["message"],
                "parents": [{"sha": parent} for parent in body["parents"]],
            }
            return self.commits[sha]
        if path.startswith("/git/commits/"):
            return self.commits[path.split("/")[-1]]
        if path.startswith("/git/refs"):
            self.case.assertEqual(repo, self.target)
            self.case.assertFalse(body.get("force"))
            self.head = body["sha"]
            if self.advance:
                self.advance = False
                self.tip, self.tree = "d" * 40, "e" * 40
            if self.pull and self.pull["state"] == "open":
                self.pull["head"]["sha"] = self.head
            return {}
        if path == "/pulls":
            self.pull = {
                "created_at": "2026-01-01T00:00:00Z",
                "number": self.writes.count(path),
                "state": "open",
                "body": body["body"],
                "user": {"id": ACCOUNT["id"]},
                "head": {"ref": self.branch, "repo": self.fork, "sha": self.head},
                "base": {"ref": "main", "repo": {"full_name": discover.UPSTREAM}},
            }
            if self.lose_pull:
                raise publish_github.GitHubError("GITHUB_UNAVAILABLE", "Lost response.")
            return self.pull
        if path.startswith("/compare/"):
            self.case.assertEqual(path, f"/compare/{self.tip}...{self.head}?per_page=1")
            return {
                "merge_base_commit": {"sha": self.base},
                "files": self.respond(repo, "/files?per_page=2", method, body),
            }
        if path.endswith("/files?per_page=2"):
            return [
                {
                    "filename": self.filename,
                    "status": "added",
                    "sha": discover.publish_git.blob_id(discover._content(self.entry).encode()),
                }
            ]
        if path.endswith("/reviews?per_page=100"):
            return self.reviews
        if path == f"/actions/workflows/verify.yml/runs?event=pull_request&head_sha={self.head}&per_page=1":
            run = self.workflow or next(iter(self.checks), None)
            if not run:
                return {"workflow_runs": []}
            return {
                "workflow_runs": [
                    {
                        "id": 456,
                        "run_attempt": 2,
                        "event": "pull_request",
                        "path": ".github/workflows/verify.yml",
                        "head_repository": self.fork,
                        "head_branch": self.branch,
                        "head_sha": self.head,
                        "repository": {"full_name": discover.UPSTREAM},
                        "created_at": self.pull["created_at"],
                        "pull_requests": [],
                        **run,
                    }
                ]
            }
        if path == "/actions/runs/456/attempts/2/jobs?per_page=100":
            return {
                "jobs": [
                    {**self.checks[0], "check_run_url": "https://api.github.com/repos/HermRetro/discover/check-runs/41"}
                ]
            }
        if path == "/check-runs/41/annotations?per_page=25":
            messages = ("Process completed with exit code 1.", self.checks[0]["output"]["title"])
            return [{"annotation_level": "failure", "message": message} for message in messages]
        if path.startswith("/contents/games/77.json?ref="):
            return {"sha": discover.publish_git.blob_id(discover._content(self.entry).encode())}
        if path.startswith("/pulls/") and method == "PATCH":
            self.pull.update(body)
            return self.pull
        raise AssertionError(path)
