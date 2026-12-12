"""Contribute from a real installed project to an in-memory GitHub remote."""

import base64
import shutil
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from backend.catalog import install_source, layout, publish_github, release
from backend.library.contributions import baseline, changes, github, monitor, records, service, sync
from backend.library.jobs import JobError
from backend.library.publish import publish_git
from tests.backend.library.install.test_c_install import CPayload
from tests.support import make_game_repo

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
                number=42,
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
        if path == "/pulls/42":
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
        self.enterContext(
            patch.object(
                publish_github, "identity", return_value=SimpleNamespace(id=2, login="reader", token="fixture")
            )
        )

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
        self.assertTrue(service.view(self.root)["draft"]["tested"])
        self.assertFalse(self.remote.writes)
        service.confirm(self.root, key)
        self.assertTrue(service.view(self.root)["pulls"][0]["tested"])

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
        self.assertIn(self.root, list(records.roots()))
        monitor.refresh(self.root)
        view = service.view(self.root)
        self.assertEqual([p["number"] for p in view["pulls"]], [42])
        self.assertFalse(view["pending"])
        self.assertEqual(writes, self.remote.writes)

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
        self.assertIn("+int speed = 1;", Path(output["path"]).read_text())
        self.assertFalse(self.remote.writes)

    def test_sync_installs_the_reviewed_revision_and_keeps_unrelated_edits(self):
        self.submit()
        self.remote.pull.update(state="closed", merged=True, merged_at="2026-01-02T00:00:00Z")
        monitor.refresh(self.root)
        (self.repo / FILE).write_bytes(self.file.read_bytes())
        extra = self.root / "src/later.c"
        extra.write_text("int later;")

        def download(source, commit, folder):
            shutil.copytree(self.repo, folder, ignore=shutil.ignore_patterns(".git"))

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
        self.assertEqual(service.local(self.root, records.read(self.root)), ["src/later.c"])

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
