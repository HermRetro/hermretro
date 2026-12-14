"""Contribute from a real installed project to an in-memory GitHub remote."""

import base64
import shutil
import time
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from backend.catalog import layout, release
from backend.install import install_source
from backend.publish import publish_github
from backend.contributions import contribution_rpcs, changes, github, monitor, records, service, sync
from backend.install.gateway import baseline
from backend.library.gateway.jobs import JobError
from backend.publish.gateway import publish_git
from tests.backend.install.test_c_install import CPayload
from tests.support import git, make_game_repo

BASE = "a" * 40
HEAD = "b" * 40
REPO = "author/light"
FORK = "reader/light"
FILE = "src/main.c"
PREVIEW = {"action": "preview", "title": "Slow the beacon", "files": [FILE]}


class Remote:
    def __init__(self, original):
        self.files = baseline.blobs(original)
        self.refs = {(REPO, "main"): BASE}
        self.repo = dict(full_name=REPO, owner={"id": 1}, id=1, private=False, default_branch="main")
        self.fork = dict(full_name=FORK, owner={"id": 2}, id=2, private=False, source=self.repo)
        self.number = 42
        self.pull = None
        self.writes = []
        self.lost = False
        self.comments = []

    def api(self, account, repo, path="", *, method="GET", body=None, missing=False):
        if method != "GET":
            self.writes.append((path, body))
        if not path:
            return self.repo if repo == REPO else self.fork
        if path.startswith("/git/ref/heads/"):
            branch = path.removeprefix("/git/ref/heads/")
            sha = self.refs.get((repo, branch))
            return {"ref": "refs/heads/" + branch, "object": {"sha": sha}} if sha else None
        if path.startswith("/git/commits/"):
            return {"tree": {"sha": "tree"}}
        if path.startswith("/git/trees/"):
            return {"tree": [{"path": p, "sha": sha, "mode": "100644"} for p, sha in self.files.items()]}
        if path == "/git/blobs":
            return {"sha": publish_git.blob_id(base64.b64decode(body["content"]))}
        if path == "/git/trees":
            return {"sha": "new-tree"}
        if path == "/git/commits":
            return {"sha": HEAD if not self.pull else "c" * 40}
        if path.startswith("/git/refs/heads/") and method == "PATCH":
            assert not body["force"]
            self.refs[repo, self.pull["head"]["ref"]] = self.pull["head"]["sha"] = body["sha"]
            return {}
        if path == "/git/refs":
            self.refs[repo, body["ref"].removeprefix("refs/heads/")] = body["sha"]
            return {}
        if path.startswith("/pulls?"):
            return [self.pull] if self.pull else []
        if path == "/pulls":
            self.pull = dict(
                number=self.number,
                title=body["title"],
                state="open",
                commits=1,
                comments=1,
                review_comments=0,
                base={"repo": self.repo, "ref": "main"},
                head={"repo": self.fork, "ref": body["head"].split(":")[1], "sha": HEAD},
            )
            if self.lost:
                raise ConnectionError
            return self.pull
        if path == f"/pulls/{self.number}":
            return self.pull
        if path.startswith("/issues/42/comments"):
            return self.comments
        if path.startswith("/pulls/42/reviews"):
            return []
        if path.endswith("/check-runs?per_page=100"):
            return {"check_runs": [{"name": "unit", "conclusion": "success"}]}
        if path.endswith("/status"):
            return {"total_count": 0}
        raise AssertionError((path, method))


class Contributions(CPayload):
    def setUp(self):
        super().setUp()
        self.repo, link = self.c_repo()
        self.root = Path(self.install(link)["root"])
        record = release.installed(self.root)
        record["source"] = install_source.Source("https://github.com/" + REPO, "main").record()
        layout.write_state(self.root, layout.INSTALL_FILE, record)
        self.remote = Remote(baseline.current(self.root))
        self.file = self.root / FILE
        self.file.write_text("int speed = 1;\n")
        self.enterContext(patch.object(service, "session_of", return_value="chat"))
        self.enterContext(patch.object(monitor, "schedule"))
        self.enterContext(patch.object(github, "api", self.remote.api))
        self.enterContext(patch.object(publish_github, "identity", return_value=SimpleNamespace(id=2, login="reader")))

    def draft(self, **opts):
        service.propose(self.root, {**PREVIEW, **opts}, "chat")
        return service.view(self.root)["draft"]["key"]

    def submit(self):
        return service.confirm(self.root, self.draft())

    def test_explicit_delta_immutable_review_and_one_use(self):
        (self.root / "src/other.c").write_text("int unrelated;")
        (self.root / "src/other.sav").write_text("save")
        key = self.draft()
        self.assertEqual(self.remote.writes, [])
        self.assertEqual(service.confirm(self.root, key)["number"], 42)
        with self.assertRaises(JobError):
            service.confirm(self.root, key)
        tree = dict(self.remote.writes)["/git/trees"]
        self.assertEqual(tree["base_tree"], "tree")
        self.assertEqual([entry["path"] for entry in tree["tree"]], [FILE])
        self.assertEqual(service.view(self.root, include_files=True)["files"], ["src/other.c"])
        self.file.write_text("int speed = 2;")
        with self.assertRaisesRegex(JobError, "earlier contribution"):
            self.draft()
        self.assertEqual(service.view(self.root, include_files=True)["files"], [FILE, "src/other.c"])

    def test_old_review_cannot_follow_a_moved_chat_or_a_different_payload(self):
        key = self.draft()
        with patch.object(service, "session_of", return_value="remix"), self.assertRaises(JobError):
            service.confirm(self.root, key)
        self.file.write_text("changed again")
        with self.assertRaises(JobError):
            service.confirm(self.root, key)
        key = self.draft()
        self.remote.refs[REPO, "main"] = "c" * 40
        with self.assertRaises(JobError):
            service.confirm(self.root, key)
        self.assertEqual(self.remote.writes, [])

    def test_isolated_review_fix_leaves_concurrent_edits_in_the_same_file_unsent(self):
        self.submit()
        sent = self.file.read_bytes()
        self.remote.files[FILE] = publish_git.blob_id(sent)
        self.file.write_bytes(sent + b"int later;")

        def checkout(record, folder, commit, login):
            self.assertEqual(commit, HEAD)
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))
            (folder / FILE).write_bytes(sent)

        with patch.object(baseline, "checkout", checkout):
            key = self.draft(number=42, edits=[{"path": FILE, "before": "speed = 1", "after": "speed = 2"}])
            service.confirm(self.root, key)
        self.assertEqual(self.file.read_bytes(), sent + b"int later;")
        self.assertEqual(base64.b64decode(dict(self.remote.writes)["/git/blobs"]["content"]), b"int speed = 2;\n")
        view = service.view(self.root, include_files=True)
        self.assertEqual(view["files"], [FILE])
        self.assertEqual(view["pulls"][0]["commits"], 2)
        self.assertIn("## Testing", dict(self.remote.writes)["/git/commits"]["message"])
        data = records.read(self.root)
        with self.assertRaisesRegex(JobError, "isolated text edits"):
            changes.choose(
                data,
                release.installed(self.root),
                {FILE: b"updated"},
                {FILE: self.file.read_bytes()},
                PREVIEW,
                data["pulls"][0],
            )

    def test_reviewed_test_build_is_private_and_bound_to_the_submission(self):
        key = self.draft()

        def checkout(record, folder, commit, login):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))

        def build(root, approval):
            folder = Path(approval["candidate"])
            self.assertNotEqual(root, folder)
            self.assertFalse((folder / "build/game.gbc").exists())
            self.assertEqual((folder / FILE).read_bytes(), self.file.read_bytes())
            return {"built": True}

        with (
            patch.object(baseline, "checkout", checkout),
            patch.object(service.game_workers.BrokerWorkers, "test_build", side_effect=build),
        ):
            service.confirm(self.root, key, test=True)
        updated = service.view(self.root)["draft"]
        self.assertTrue(updated["tested"])
        self.assertNotEqual(updated["key"], key)
        self.assertIn("Local ROM build passed.", updated["summary"]["body"])
        self.assertNotIn("Not tested", updated["summary"]["body"])
        with self.assertRaises(JobError):
            service.confirm(self.root, key)
        self.assertFalse(self.remote.writes)
        service.confirm(self.root, updated["key"])
        self.assertEqual(dict(self.remote.writes)["/pulls"]["body"], updated["summary"]["body"])
        self.assertTrue(service.view(self.root)["pulls"][0]["tested"])

    def test_confirmation_sign_out_requests_setup_and_another_review(self):
        key = self.draft()
        error = publish_github.GitHubError("GH_SIGNED_OUT", "Sign in")

        def start(request, intent, run, check):
            return run(SimpleNamespace(step=lambda name: None))

        with (
            patch.object(contribution_rpcs, "started", start),
            patch.object(contribution_rpcs, "game_root", return_value=self.root),
            patch.object(publish_github, "identity", side_effect=error),
            self.assertRaisesRegex(JobError, "Reconnect GitHub"),
        ):
            contribution_rpcs.rpc_game_contributions.__wrapped__(
                {"action": "confirm", "review": key, "id": "a" * 12, "requestId": "a" * 12}
            )
        view = service.view(self.root)
        self.assertTrue(view["setup"])
        self.assertNotIn("draft", view)
        self.assertFalse(self.remote.writes)

    def adopt_remote_revision(self):
        self.submit()
        local = self.file.read_bytes()
        external = b"int speed = 4;"
        new = "e" * 40
        branch = self.remote.pull["head"]["ref"]

        def move(sha):
            self.remote.pull["head"]["sha"] = sha
            self.remote.refs[FORK, branch] = sha

        move(new)
        monitor.refresh(self.root)
        with self.assertRaisesRegex(JobError, "adopt"):
            self.draft(number=42)

        def tree(account, repo, commit):
            value = local if commit == HEAD else external
            return "tree", {FILE: {"sha": publish_git.blob_id(value), "type": "blob", "mode": "100644"}}

        writes = list(self.remote.writes)
        with patch.object(github, "read_tree", tree):
            key = self.draft(kind="adopt", number=42)
            self.assertEqual(
                service.view(self.root)["draft"]["summary"]["files"], [{"path": FILE, "change": "modified"}]
            )
            move("f" * 40)
            with self.assertRaises(JobError):
                service.confirm(self.root, key)
            self.assertEqual(records.read(self.root)["pulls"][0]["head"], HEAD)
            move(new)
            service.confirm(self.root, self.draft(kind="adopt", number=42))
        self.assertEqual(writes, self.remote.writes)
        item = records.read(self.root)["pulls"][0]
        self.assertEqual(item["head"], new)
        self.assertEqual(item["sent"][FILE], publish_git.blob_id(external))
        self.assertEqual(item["local"][FILE], publish_git.blob_id(local))

        return local, external, new

    def test_reviewed_adoption_uses_the_new_branch_without_modifying_local_edits(self):
        local, external, new = self.adopt_remote_revision()

        def checkout(record, folder, commit, login):
            self.assertEqual(commit, new)
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))
            (folder / FILE).write_bytes(external)

        self.remote.files[FILE] = publish_git.blob_id(external)
        with patch.object(baseline, "checkout", checkout):
            self.assertEqual(
                service.inspect_file(self.root, {"number": 42, "path": FILE})["content"], external.decode()
            )
            key = self.draft(number=42, edits=[{"path": FILE, "before": "4", "after": "5"}])
            service.confirm(self.root, key)
        self.assertEqual(dict(self.remote.writes)["/git/commits"]["parents"], [new])
        self.assertEqual(self.file.read_bytes(), local)

        self.sync_adopted(b"int speed = 5;")

    def test_sync_adopted_revision_requires_the_original_local_snapshot(self):
        _, external, _ = self.adopt_remote_revision()
        self.sync_adopted(external)

    def sync_adopted(self, merged):
        local = self.file.read_bytes()
        self.remote.pull.update(state="closed", merged=True, merged_at="2026-01-02T00:00:00Z")
        monitor.refresh(self.root, force=True)

        def download(source, commit, folder):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))
            (folder / FILE).write_bytes(merged)

        with (
            patch.object(sync.install_github, "download", download),
            patch.object(sync.host, "registry", return_value=self.registry),
            patch.object(sync.game_workers, "BrokerWorkers", return_value=self.workers),
        ):
            for later in (local + b"int later;", (self.repo / FILE).read_bytes()):
                self.file.write_bytes(later)
                with self.assertRaisesRegex(JobError, "overlapping"):
                    self.draft(kind="sync", number=42)
                self.assertEqual(self.file.read_bytes(), later)
            self.file.write_bytes(local)
            key = self.draft(kind="sync", number=42)
            self.assertEqual(self.file.read_bytes(), local)
            service.confirm(self.root, key)
        self.assertEqual(self.file.read_bytes(), merged)
        self.assertTrue(sync.install_previous.previous(self.root))

    def test_sync_includes_independent_merged_revisions_on_the_same_branch(self):
        _, speed, _ = self.adopt_remote_revision()
        sound_path = "src/sprites/hero.h"
        sound = self.root / sound_path
        original = sound.read_bytes()
        submitted = b"extern int sound;"
        reviewed = b"extern int volume;"
        sound.write_bytes(submitted)
        with records.locked(self.root) as data:
            first = records.lookup(data, 42)
            first["state"] = "merged"
            second = dict(
                first,
                number=43,
                local={sound_path: publish_git.blob_id(submitted)},
                sent={sound_path: publish_git.blob_id(reviewed)},
                external=[sound_path],
            )
            data["pulls"].append(second)
            records.save(self.root, data)

        def download(source, commit, folder):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))
            (folder / FILE).write_bytes(speed)
            (folder / sound_path).write_bytes(reviewed)

        with (
            patch.object(sync.install_github, "download", download),
            patch.object(sync.host, "registry", return_value=self.registry),
            patch.object(sync.game_workers, "BrokerWorkers", return_value=self.workers),
        ):
            for field, value in (
                ("repoId", 55),
                ("base", "beta"),
                ("subdir", "other"),
                ("installation", HEAD),
                ("state", "open"),
            ):
                with records.locked(self.root) as data:
                    records.lookup(data, 43)[field] = value
                    records.save(self.root, data)
                with self.subTest(field=field), self.assertRaisesRegex(JobError, "overlapping"):
                    self.draft(kind="sync", number=42)
                with records.locked(self.root) as data:
                    records.lookup(data, 43)[field] = second[field]
                    records.save(self.root, data)
            sound.write_bytes(original)
            with self.assertRaisesRegex(JobError, "overlapping"):
                self.draft(kind="sync", number=42)
            sound.write_bytes(submitted)
            for number in (42, 43):
                key = self.draft(kind="sync", number=number)
                files = service.view(self.root)["draft"]["summary"]["files"]
                self.assertEqual({entry["path"] for entry in files}, {FILE, sound_path})
            service.confirm(self.root, key)
        self.assertEqual(self.file.read_bytes(), speed)
        self.assertEqual(sound.read_bytes(), reviewed)

    def test_sync_keeps_later_local_edit_when_review_restored_the_original_file(self):
        _, speed, _ = self.adopt_remote_revision()
        name = "src/sprites/hero.h"
        path = self.root / name
        with records.locked(self.root) as data:
            item = records.lookup(data, 42)
            item["state"] = "merged"
            item["local"][name] = publish_git.blob_id(b"extern int sound;")
            item["sent"][name] = publish_git.blob_id(path.read_bytes())
            item["external"].append(name)
            records.save(self.root, data)
        path.write_bytes(b"extern int later;")

        def download(source, commit, folder):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))
            (folder / FILE).write_bytes(speed)

        with (
            patch.object(sync.install_github, "download", download),
            patch.object(sync.host, "registry", return_value=self.registry),
            patch.object(sync.game_workers, "BrokerWorkers", return_value=self.workers),
        ):
            key = self.draft(kind="sync", number=42)
            self.assertEqual(service.view(self.root)["draft"]["summary"]["preserved"], [name])
            service.confirm(self.root, key)
        self.assertEqual(path.read_bytes(), b"extern int later;")
        self.assertEqual(self.file.read_bytes(), speed)

    def test_interrupted_submission_uses_existing_pr(self):
        self.remote.lost = True
        with self.assertRaises(ConnectionError):
            self.submit()
        self.assertTrue(service.view(self.root)["pending"])
        key = self.draft(kind="recover")
        self.assertEqual(service.confirm(self.root, key)["number"], 42)
        self.assertEqual(sum(1 for p, _ in self.remote.writes if p == "/pulls"), 1)
        self.assertFalse(service.view(self.root)["pending"])

    def test_monitor_recovers_lost_response_with_reads_only(self):
        self.remote.lost = True
        with self.assertRaises(ConnectionError):
            self.submit()
        writes = list(self.remote.writes)
        self.draft(kind="retire")
        self.assertIn(self.root, list(records.roots()))
        monitor.refresh(self.root)
        view = service.view(self.root)
        self.assertEqual([p["number"] for p in view["pulls"]], [42])
        self.assertFalse(view["pending"])
        self.assertNotIn("draft", view)
        self.assertEqual(writes, self.remote.writes)

    def delayed_update(self):
        self.submit()
        sent = self.file.read_bytes()
        self.remote.files[FILE] = publish_git.blob_id(sent)
        self.file.write_bytes(sent + b"int later;")
        old = dict(self.remote.pull, head=dict(self.remote.pull["head"]))

        def checkout(record, folder, commit, login):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))
            (folder / FILE).write_bytes(sent)

        def delayed(account, repo, path="", **kwargs):
            if path == "/pulls/42":
                return old
            return self.remote.api(account, repo, path, **kwargs)

        with patch.object(baseline, "checkout", checkout), patch.object(github, "api", delayed):
            key = self.draft(number=42)
            self.assertEqual(service.confirm(self.root, key), {"ok": True, "pending": True})
        view = service.view(self.root)
        self.assertTrue(view["pending"])
        self.assertTrue(view["awaitingConfirmation"])
        self.assertEqual(view["pulls"][0]["head"], HEAD)
        self.remote.pull["commits"] = 2
        return old

    def test_verified_update_waits_for_github_to_catch_up_without_resubmitting(self):
        self.delayed_update()
        writes = list(self.remote.writes)
        monitor.refresh(self.root)
        view = service.view(self.root)
        self.assertFalse(view["pending"])
        self.assertFalse(view["awaitingConfirmation"])
        self.assertEqual(view["pulls"][0]["commits"], 2)
        self.assertEqual(view["events"][-1]["kind"], "updated")
        self.assertEqual(self.remote.writes, writes)

    def refresh_with_stale_recovery(self, old, *, force=False):
        reads = []

        def catch_up(account, repo, path="", **kwargs):
            if path == "/pulls/42":
                reads.append(path)
                if len(reads) == 1:
                    return old
            return self.remote.api(account, repo, path, **kwargs)

        with patch.object(github, "api", catch_up):
            monitor.refresh(self.root, force=force)
        self.assertEqual(len(reads), 2)

    def test_regular_poll_confirms_our_update_when_the_recovery_read_still_sees_its_parent(self):
        old = self.delayed_update()
        writes = list(self.remote.writes)
        self.refresh_with_stale_recovery(old)
        view = service.view(self.root)
        self.assertEqual([e["kind"] for e in view["events"]], ["opened", "updated"])
        self.assertFalse(view["pending"])
        item = view["pulls"][0]
        self.assertEqual(item["head"], self.remote.pull["head"]["sha"])
        self.assertEqual(item["remoteHead"], item["head"])
        self.assertEqual(item["commits"], 2)
        self.assertEqual(item["checks"], "passed")
        self.assertEqual(service.view(self.root, include_files=True)["files"], [])
        monitor.refresh(self.root, force=True)
        self.assertEqual(service.view(self.root)["events"], view["events"])
        self.assertEqual(self.remote.writes, writes)

    def test_poll_can_confirm_a_merged_update_before_the_next_recovery_check(self):
        self.delayed_update()
        writes = list(self.remote.writes)
        with records.locked(self.root) as data:
            data["recheck"] = time.time() + monitor.PERIOD
            records.save(self.root, data)
        self.remote.pull.update(state="closed", merged=True, merged_at="2026-06-01T00:00:00Z")
        monitor.refresh(self.root)
        view = service.view(self.root)
        self.assertFalse(view["pending"])
        self.assertEqual(view["pulls"][0]["state"], "merged")
        self.assertEqual(view["pulls"][0]["head"], self.remote.pull["head"]["sha"])
        self.assertEqual([e["kind"] for e in view["events"]], ["opened", "updated", "merged"])
        self.assertEqual(self.remote.writes, writes)

    def test_other_commit_still_reports_external_change_while_our_update_is_pending(self):
        self.delayed_update()
        writes = list(self.remote.writes)
        approved = self.remote.pull
        self.remote.pull = dict(approved, head=dict(approved["head"], sha="e" * 40))
        monitor.refresh(self.root)
        monitor.refresh(self.root, force=True)
        view = service.view(self.root)
        self.assertTrue(view["pending"])
        self.assertEqual(view["pulls"][0]["head"], HEAD)
        self.assertEqual(view["pulls"][0]["remoteHead"], "e" * 40)
        self.assertEqual([e["kind"] for e in view["events"]], ["opened", "changed"])

        external = self.remote.pull
        self.remote.pull = approved
        self.refresh_with_stale_recovery(external, force=True)
        monitor.refresh(self.root, force=True)
        confirmed = service.view(self.root)
        self.assertEqual(confirmed["events"][:-1], view["events"])
        self.assertEqual(confirmed["events"][-1]["kind"], "updated")
        self.assertFalse(confirmed["pending"])
        self.assertEqual(confirmed["pulls"][0]["head"], approved["head"]["sha"])
        self.assertEqual(self.remote.writes, writes)

    def test_bot_summary_keeps_the_visible_status_without_the_metadata_or_table(self):
        self.submit()
        bot = {"login": "review-helper[bot]"}
        marker = "<!-- codex-pull-request-review-summary -->"
        body = marker + '<!-- codex-review-state:v1 {"sha":"' + "a" * 1200 + '"} -->'
        body += "<details><summary><strong>Codex Review Summary</strong>: Completed</summary> | **Review** |"
        self.remote.comments = [
            {"id": 1, "user": bot, "body": body},
            {"id": 2, "user": bot, "body": "<!-- internal --> **Fix** the beam in `main.c`"},
            {"id": 3, "user": {"login": "author"}, "body": "Keep `x < y` here."},
        ]
        monitor.refresh(self.root, force=True)
        monitor.refresh(self.root, force=True)
        view = service.view(self.root)
        notes = [n["text"] for n in view["pulls"][0]["feedback"]]
        self.assertEqual(notes, ["Codex Review Summary: Completed", "Fix the beam in main.c", "Keep `x < y` here."])
        events = [e for e in view["events"] if e["kind"] == "comment"]
        self.assertEqual([e["text"].split(" · ")[1] for e in events], notes)

        # Old ledgers may be truncated in the middle of hidden JSON, even in merged History.
        with records.locked(self.root) as data:
            item = data["pulls"][0]
            item["state"] = "merged"
            item["feedback"][0]["text"] = body[:1000]
            data["events"][1]["text"] = "@" + bot["login"] + " · " + body[:1000]
            data["ack"] = data["events"][1]["id"]
            records.save(self.root, data)
        view = service.view(self.root)
        self.assertEqual(view["events"][1]["id"], view["ack"])
        self.assertNotIn("<!--", str(view))
        self.assertNotIn("aaaaaa", str(view["events"]))

    def test_bot_feedback_preserves_c_operators_in_the_card_and_chat(self):
        self.submit()
        body = "**Change** `char *p` to `char **p` and keep `**p = **q;`. Also check **p = **(q + 1)."
        self.remote.comments = [{"id": 1, "user": {"login": "helper[bot]"}, "body": body}]
        monitor.refresh(self.root)
        view = service.view(self.root)
        expected = "Change char *p to char **p and keep **p = **q;. Also check **p = **(q + 1)."
        self.assertEqual(view["pulls"][0]["feedback"][0]["text"], expected)
        self.assertEqual(view["events"][-1]["text"], "@helper[bot] · " + expected)

    def legacy_bot_feedback(self, *, read, statuses=("Running",)):
        self.submit()
        prefix = "<!-- codex-pull-request-review-summary -->\n<!-- " + "a" * 1200 + " -->"
        self.remote.comments = [
            {"id": i, "user": {"login": "helper[bot]"}, "body": prefix + f"<summary>{status}</summary>"}
            for i, status in enumerate(statuses, start=1)
        ]
        monitor.refresh(self.root)
        with records.locked(self.root) as data:
            item = data["pulls"][0]
            for note, event in zip(item["feedback"], data["events"][1:], strict=True):
                note["text"] = " ".join(prefix.split())[:1000]
                event["text"] = "@helper[bot] · " + note["text"]
            item["seen"] = [records.reviews.digest(note) for note in item["feedback"]]
            data["ack"] = data["events"][1 if read else 0]["id"]
            records.save(self.root, data)
        return prefix, self.remote.comments[0]

    def test_matching_truncated_notices_keep_the_latest_unread_status(self):
        self.legacy_bot_feedback(read=True, statuses=("Running", "Completed"))
        monitor.refresh(self.root, force=True)
        view = service.view(self.root)
        self.assertEqual(view["ack"], view["events"][1]["id"])
        self.assertEqual([e["text"] for e in view["events"][2:]], ["@helper[bot] · Completed"])

    def test_refresh_repairs_an_unread_truncated_notice_once_without_moving_the_ack(self):
        self.legacy_bot_feedback(read=False)
        before = service.view(self.root)
        self.assertEqual(before["events"][-1]["text"], "@helper[bot] · Codex Review Summary")
        monitor.refresh(self.root, force=True)
        monitor.refresh(self.root, force=True)
        view = service.view(self.root)
        self.assertEqual([e["id"] for e in view["events"]], [e["id"] for e in before["events"]])
        self.assertEqual(view["ack"], before["ack"])
        self.assertEqual(view["events"][-1]["text"], "@helper[bot] · Running")
        self.assertEqual(view["pulls"][0]["feedback"][0]["text"], "Running")

    def test_first_refresh_keeps_old_bot_feedback_read_then_reports_new_status_once(self):
        prefix, comment = self.legacy_bot_feedback(read=True)
        monitor.refresh(self.root, force=True)
        view = service.view(self.root)
        self.assertEqual(view["events"][-1]["id"], view["ack"])
        self.assertEqual(view["pulls"][0]["feedback"][0]["text"], "Running")
        self.assertNotIn("legacyText", view["pulls"][0]["feedback"][0])
        comment["body"] = prefix + "<summary>Completed</summary>"
        monitor.refresh(self.root, force=True)
        monitor.refresh(self.root, force=True)
        events = service.view(self.root)["events"]
        self.assertEqual([e["kind"] for e in events], ["opened", "comment", "comment"])
        self.assertEqual(events[-1]["text"], "@helper[bot] · Completed")

    def test_outage_backoff_deduplicated_feedback_then_merge(self):
        self.submit()
        self.assertIn(self.root, list(records.roots()))
        with patch.object(monitor, "inspect", side_effect=ConnectionError):
            monitor.refresh(self.root)
        item = service.view(self.root)["pulls"][0]
        self.assertTrue(item["error"])
        self.assertTrue(item["next"])
        self.remote.comments = [{"id": 1, "user": {"login": "author"}, "body": "Try a slower beam"}]
        monitor.refresh(self.root, force=True)
        monitor.refresh(self.root, force=True)
        view = service.view(self.root)
        self.assertEqual(view["pulls"][0]["checks"], "passed")
        self.assertFalse(view["error"])
        self.assertEqual([e["kind"] for e in view["events"]], ["opened", "offline", "comment"])
        service.change(self.root, "pause")
        self.assertFalse(list(records.roots()))
        self.remote.pull.update(state="closed", merged=True, merged_at="2026-06-01T00:00:00Z")
        service.change(self.root, "resume")
        monitor.refresh(self.root)
        self.assertEqual(service.view(self.root)["pulls"][0]["state"], "merged")
        self.assertEqual(self.file.read_text(), "int speed = 1;\n")
        self.assertFalse(list(records.roots()))

    def test_local_patch_is_reviewed_and_works_without_an_account(self):
        with (
            patch.object(Path, "home", return_value=self.home.base),
            patch.object(publish_github, "identity", side_effect=AssertionError),
        ):
            key = self.draft(kind="patch")
            output = service.confirm(self.root, key)
            self.file.write_text("int speed = 3;")
            second = service.confirm(self.root, self.draft(kind="patch"))
            self.assertNotEqual(output["path"], second["path"])
            self.assertIn("+int speed = 3;", Path(second["path"]).read_text())
        self.assertIn("+int speed = 1;", Path(output["path"]).read_text())
        self.assertFalse(self.remote.writes)

    def test_legacy_sync_normalizes_the_pinned_base_and_preserves_unrelated_edits(self):
        record = release.installed(self.root)
        record.pop("baseArchive")
        record.pop("otherFiles")
        layout.write_state(self.root, layout.INSTALL_FILE, record)

        def checkout(record, folder, commit, login):
            self.assertEqual(commit, record["commit"])
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))

        with patch.object(baseline, "checkout", checkout):
            self.sync_edited_game()

    def test_sync_installs_the_reviewed_revision_and_keeps_unrelated_edits(self):
        self.sync_edited_game()

    def sync_edited_game(self):
        self.submit()
        self.remote.pull.update(state="closed", merged=True, merged_at="2026-01-02T00:00:00Z")
        monitor.refresh(self.root)
        extra = self.root / "src/later.c"
        extra.write_text("int later;")

        def download(source, commit, folder):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))
            (folder / FILE).write_bytes(self.file.read_bytes())

        with (
            patch.object(sync.install_github, "download", download),
            patch.object(sync.host, "registry", return_value=self.registry),
            patch.object(sync.game_workers, "BrokerWorkers", return_value=self.workers),
        ):
            key = self.draft(kind="sync", number=42)
            self.assertEqual(service.view(self.root)["draft"]["summary"]["preserved"], ["src/later.c"])
            service.confirm(self.root, key)
        self.assertEqual(extra.read_text(), "int later;")
        self.assertEqual(release.installed(self.root)["commit"], BASE)
        self.assertTrue(sync.install_previous.previous(self.root))
        self.assertEqual(sync.install_updates.read()[layout.game_identity(self.root)]["seen"]["commit"], BASE)
        self.assertEqual(service.local(self.root, records.read(self.root)), ["src/later.c"])

    def test_split_file_cannot_overwrite_another_pr_or_discard_local_edits_on_sync(self):
        self.submit()
        local = self.file.read_bytes() + b"int sound = 1;"
        self.file.write_bytes(local)
        merged = b"int sound = 1;"
        with records.locked(self.root) as data:
            first = data["pulls"][0]
            data["pulls"].insert(
                0,
                dict(
                    first,
                    number=43,
                    state="merged",
                    local={FILE: publish_git.blob_id(local)},
                    sent={FILE: publish_git.blob_id(merged)},
                ),
            )
            records.save(self.root, data)
        with self.assertRaisesRegex(JobError, "isolated text edits"):
            changes.choose(data, release.installed(self.root), {FILE: b"first"}, {FILE: local}, PREVIEW, first)

        def download(source, commit, folder):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))
            (folder / FILE).write_bytes(merged)

        with patch.object(sync.install_github, "download", download), self.assertRaisesRegex(JobError, "overlapping"):
            self.draft(kind="sync", number=43)
        self.assertEqual(self.file.read_bytes(), local)

    def test_split_snapshot_survives_closure_then_sync_of_an_unrelated_pr(self):
        original = (self.repo / FILE).read_text()
        speed = "int speed = 1;"
        self.file.write_text(original + speed)
        self.submit()
        merged = original + "int sound = 1;"
        local = merged + speed
        self.file.write_text(local)
        self.remote.number = 43
        self.remote.pull = None
        key = self.draft(edits=[dict(path=FILE, before=original, after=merged)])
        service.confirm(self.root, key)
        with records.locked(self.root) as data:
            first = records.lookup(data, 42)
            first["state"] = "closed"
            data["pulls"].append(dict(first, number=44, state="merged", sent={}, local={}))
            records.save(self.root, data)

        def download(source, commit, folder):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))
            (folder / "src/extra.c").write_text("int extra;")
            if commit != BASE:
                (folder / FILE).write_text(merged)

        with (
            patch.object(sync.install_github, "download", download),
            patch.object(sync.host, "registry", return_value=self.registry),
            patch.object(sync.game_workers, "BrokerWorkers", return_value=self.workers),
        ):
            service.confirm(self.root, self.draft(kind="sync", number=44))
            self.assertEqual(self.file.read_text(), local)
            with records.locked(self.root) as data:
                second = records.lookup(data, 43)
                self.assertEqual(second["installation"], BASE)
                self.assertEqual(second["split"], [FILE])
                second["state"] = "merged"
                records.save(self.root, data)
            self.remote.refs[REPO, "main"] = "d" * 40
            with self.assertRaisesRegex(JobError, "overlapping"):
                self.draft(kind="sync", number=43)
        self.assertEqual(self.file.read_text(), local)

    def test_whole_image_update_after_an_unrelated_closed_submission(self):
        name = "assets/hero.png"
        image = self.root / name
        image.write_bytes(b"\x89PNG\x00first")
        service.confirm(self.root, self.draft(files=[name]))
        self.remote.pull.update(state="closed", merged=False)
        monitor.refresh(self.root)
        self.remote.pull = None
        self.remote.number = 43
        image.write_bytes(b"\x89PNG\x00replacement")
        service.confirm(self.root, self.draft(files=[name]))
        item = records.lookup(records.read(self.root), 43)
        self.assertEqual(item["local"], item["sent"])
        self.assertEqual(item["split"], [])
        before = image.read_bytes()
        self.remote.files[name] = publish_git.blob_id(before)
        image.write_bytes(b"\x89PNG\x00revision")

        def checkout(record, folder, commit, login):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))
            (folder / name).write_bytes(before)

        with patch.object(baseline, "checkout", checkout):
            service.confirm(self.root, self.draft(number=43, files=[name]))
        updated = records.lookup(records.read(self.root), 43)
        self.assertEqual(updated["sent"][name], publish_git.blob_id(image.read_bytes()))

    def test_closed_refresh_failure_does_not_mark_open_pr_offline(self):
        self.submit()
        with records.locked(self.root) as data:
            data["pulls"].append(dict(data["pulls"][0], number=43, state="closed"))
            records.save(self.root, data)
        healthy = monitor.inspect(records.read(self.root)["pulls"][0])
        with patch.object(monitor, "inspect", side_effect=[healthy, ConnectionError()]):
            monitor.refresh(self.root, force=True)
        view = service.view(self.root)
        self.assertIsNone(view["error"])
        self.assertIn("closed PR", records.lookup(view, 43)["error"])
        with patch.object(monitor, "inspect", side_effect=[healthy, ({}, {"state": "closed"})]):
            monitor.refresh(self.root, force=True)
        self.assertIsNone(records.lookup(service.view(self.root), 43)["error"])

    def test_retiring_unknown_result_is_local_and_preserves_the_receipt(self):
        self.remote.lost = True
        with self.assertRaises(ConnectionError):
            self.submit()
        pending = records.read(self.root)["pending"]
        writes = list(self.remote.writes)
        key = self.draft(kind="retire")
        self.assertEqual(records.read(self.root)["pending"], pending)
        service.confirm(self.root, key)
        data = records.read(self.root)
        self.assertNotIn("pending", data)
        self.assertEqual(data["retired"], [pending])
        self.assertEqual(writes, self.remote.writes)

    def test_closed_old_head_releases_the_unsent_revision_and_can_reopen(self):
        self.submit()
        with records.locked(self.root) as data:
            data["pending"] = dict(data["pulls"][0], head="c" * 40, parent=HEAD)
            records.save(self.root, data)
        self.remote.pull.update(state="closed", merged=False)
        monitor.refresh(self.root)
        data = records.read(self.root)
        self.assertNotIn("pending", data)
        self.assertEqual(data["retired"][0]["head"], "c" * 40)
        self.assertFalse(list(records.roots()))
        self.remote.pull.update(state="open")
        monitor.refresh(self.root, force=True)
        self.assertIn(self.root, list(records.roots()))
        self.assertEqual(records.read(self.root)["pulls"][0]["state"], "open")
        self.assertEqual(records.read(self.root)["events"][-1]["kind"], "reopened")

    def test_explicit_legacy_comparison_uses_pinned_files_and_handles_offline(self):
        record = release.installed(self.root)
        record.pop("baseArchive")
        layout.write_state(self.root, layout.INSTALL_FILE, record)

        def download(source, commit, folder):
            self.assertEqual(commit, record["commit"])
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))

        with patch.object(sync.install_github, "download", side_effect=download) as remote:
            service.view(self.root)
            remote.assert_not_called()
            self.assertEqual(service.view(self.root, include_files=True)["files"], [FILE])
        with (
            patch.object(contribution_rpcs, "game_root", return_value=self.root),
            patch.object(sync.install_github, "account") as account,
            patch.object(
                sync.install_github, "download", side_effect=install_source.SourceError("GITHUB_ACCESS", "Private")
            ) as remote,
        ):
            request = {"id": "a" * 12, "local": True}
            rpc = contribution_rpcs.rpc_game_contributions.__wrapped__
            self.assertEqual(rpc(request)["comparisonCode"], "GITHUB_ACCESS")
            account.assert_not_called()
            remote.side_effect = download
            self.assertEqual(rpc({**request, "account": "reader"})["files"], [FILE])
            account.assert_called_once_with("reader")
        with patch.object(sync.install_github, "download", side_effect=OSError):
            view = service.view(self.root, include_files=True)
            self.assertIsNone(view["files"])
            self.assertTrue(view["comparisonError"])

    def test_sync_refuses_losing_the_rom_or_switching_project_kind(self):
        self.submit()
        self.remote.pull.update(state="closed", merged=True, merged_at="2026-01-01T00:00:00Z")
        monitor.refresh(self.root)

        def download(source, commit, folder):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))

        with patch.object(sync.install_github, "download", download):
            with (
                patch.object(sync.steps, "payload_kind", return_value="gbstudio"),
                self.assertRaises(sync.steps.InstallError) as refused,
            ):
                self.draft(kind="sync", number=42)
            self.assertEqual(refused.exception.code, "KIND_DIFFERS")
            payload = sync.steps.payload

            def without_rom(*args):
                return {**payload(*args), "rom": None}

            with patch.object(sync.steps, "payload", without_rom), self.assertRaisesRegex(JobError, "no ROM"):
                self.draft(kind="sync", number=42)
        self.assertTrue(sync.play.verified(self.root))

    def test_mixed_case_descriptor_stays_in_the_offline_archive(self):
        repo, link = self.c_repo(name="upper")
        # Stage the case-only change explicitly on case-insensitive filesystems.
        git(repo, "mv", "-f", "gbdk.json", "GBDK.json")
        root = Path(self.install(self.committed(repo))["root"])
        original = baseline.original(root, release.installed(root), self.home.base / "upper")
        self.assertIn("GBDK.json", original)
        self.assertIn(FILE, original)
        self.assertEqual(original, baseline.current(root))

    def test_three_way_sync_keeps_later_edits_and_stops_on_conflicts(self):
        self.assertEqual(sync.reapply({"a": b"0"}, {"a": b"1", "b": b"2"}, {"a": b"1"}), {"b": b"2"})
        with self.assertRaises(JobError):
            sync.reapply({"a": b"0"}, {"a": b"1"}, {"a": b"2"})

    def test_review_replacements_are_against_the_submitted_file(self):
        base = {FILE: b"beam = 3; sound = 0;"}
        self.assertEqual(
            changes.replacements(base, [{"path": FILE, "before": "beam = 3", "after": "beam = 4"}]),
            {FILE: b"beam = 4; sound = 0;"},
        )

    def test_gb_studio_original_survives_offline_and_is_private(self):
        _, link = make_game_repo(self.repos, source=True)
        root = Path(self.install(link)["root"])
        record = release.installed(root)
        self.assertNotIn(".hermretro/source-base.zip", release.files(root, source=True))
        self.assertEqual(baseline.original(root, record, self.home.base / "base"), baseline.current(root))
