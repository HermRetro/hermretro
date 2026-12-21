import os
import shutil
import threading
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest import mock

from backend.hermes import api as hermes_api
from backend.hermes import host as hermes_host
from backend.install import discover
from backend.install.gateway import install_rpcs, install_swap, installs
from backend.library.gateway import jobs
from backend.game import release
from backend.library.gateway import rpcs as library_rpcs
from backend.system import flags as experiments
from tests.support import commit_all, isolated_home, make_game_repo, make_installed_game, make_rom

COMMIT = "a" * 40
INSTALL = {
    "requestId": "request-0001",
    "source": {"canonical": "https://github.com/someone/space-game", "url": "https://github.com/someone/space-game",
               "ref": "main", "subdir": None},
    "commit": COMMIT, "mode": "game", "title": "Space Game", "identity": "ab" * 16,
}  # fmt: skip


def settle():
    for thread in threading.enumerate():
        if thread.name == "hermretro-job":
            thread.join()


class Rpcs(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(mock.patch.dict(jobs._jobs, clear=True))
        self.enterContext(mock.patch.object(hermes_host, "try_connect", lambda _dir: (None, None)))
        self.told = []
        self.enterContext(
            mock.patch.object(hermes_api, "broadcast", lambda event, payload: self.told.append((event, payload)))
        )
        self.workers = self.enterContext(mock.patch.object(install_rpcs.game_workers, "BrokerWorkers"))
        self.studio = mock.Mock(profile_name="hermretro", get_config=lambda key, default=None: default)

    def call(self, name, params, ctx=None):
        return getattr(install_rpcs, f"rpc_{name}")(ctx or self.studio)(params)

    def test_every_rpc_answers_only_in_the_studio_profile(self):
        other = mock.Mock(profile_name="work")
        for name in (
            "game_inspect",
            "game_install",
            "game_update",
            "game_go_back",
            "game_check_updates",
            "game_updates",
            "game_jobs",
        ):
            with self.subTest(name):
                self.assertEqual(self.call(name, {}, other)["code"], "NOT_STUDIO")
        with mock.patch.dict(os.environ, {"HERMRETRO_EVERY_PROFILE": "1"}):
            self.assertEqual(self.call("game_jobs", {}, other), {"ok": True, "jobs": []})

    def test_params_are_checked_before_anything_starts(self):
        cases = {
            "BAD_PARAMS": ("game_install", {**INSTALL, "requestId": "x"}),
            "BAD_COMMIT": ("game_install", {**INSTALL, "commit": "abc"}),
            "BAD_MODE": ("game_install", {**INSTALL, "mode": "rom"}),
            "BAD_CHOICE": ("game_update", {"requestId": "request-0002", "id": "0" * 12, "choice": "merge"}),
        }
        for code, (name, params) in cases.items():
            with self.subTest(code):
                self.assertEqual(self.call(name, params)["code"], code)
        self.assertEqual(self.call("game_update", {"requestId": "request-0003", "id": "nope"})["code"], "BAD_PARAMS")
        choice = {"requestId": "request-0004", "id": "0" * 12, "choice": "take_theirs"}
        self.assertEqual(self.call("game_update", choice)["code"], "BAD_PARAMS")  # a choice comes with its expect
        self.assertEqual(self.call("game_jobs", {"ids": "request-0001"})["code"], "BAD_PARAMS")
        self.assertEqual(self.call("game_inspect", {"link": " "})["code"], "BAD_PARAMS")
        for conflict in (
            {"choice": "merge", "holder": "0" * 12},
            {"choice": "rename", "holder": "nope"},
            {"choice": "rename", "holder": "0" * 12, "title": "  "},  # Rename's title is 1 to 60 characters
            {"choice": "rename", "holder": "0" * 12, "title": "A" * 61},
            {"choice": "rename", "holder": "0" * 12, "title": 7},
            {"choice": "overwrite", "holder": "0" * 12},  # Overwrite comes with the plan's revision
        ):
            with self.subTest(conflict=conflict):
                self.assertEqual(self.call("game_install", {**INSTALL, "conflict": conflict})["code"], "BAD_PARAMS")
        both = {**INSTALL, "holder": "0" * 12, "conflict": {"choice": "rename", "holder": "0" * 12}}
        self.assertEqual(self.call("game_install", both)["code"], "BAD_PARAMS")  # an update has no conflict
        self.assertEqual(jobs.status(), [])

    def test_an_unknown_game_is_no_game_and_starts_nothing(self):
        for name in ("game_update", "game_go_back"):
            with self.subTest(name):
                self.assertEqual(self.call(name, {"requestId": f"request-{name}", "id": "0" * 12})["code"], "NO_GAME")
        self.assertEqual(jobs.status(), [])

    def test_github_uses_only_the_login_chosen_for_this_preview(self):
        github = install_rpcs.publish_github
        with (
            mock.patch.object(github, "accounts", return_value=["other", "player"]),
            mock.patch.object(github, "identity", return_value=mock.Mock(login="player", token="fixture")) as identify,
            mock.patch.object(installs, "inspect", return_value={"ok": True}) as inspect,
        ):
            self.assertEqual(self.call("game_inspect", {"action": "accounts"})["accounts"], ["other", "player"])
            self.assertFalse(self.call("game_inspect", {"previewLink": "someone/game", "account": True})["ok"])
            inspect.assert_not_called()
            identify.assert_not_called()
            found = self.call("game_inspect", {"previewLink": "someone/game", "account": "player"})
            identify.assert_called_once_with("player")
            self.assertEqual(found, {"ok": True, "account": "player"})
            self.assertEqual(self.call("game_inspect", {"previewLink": "someone/game"}), {"ok": True})
            self.assertEqual(identify.call_count, 1)

    def test_a_link_is_read_as_inspect_reads_it(self):
        self.assertEqual(self.call("game_inspect", {"link": "file:///tmp/repo"})["code"], "BAD_LINK")
        with mock.patch.object(install_rpcs.installs, "inspect", return_value={"ok": True}) as inspected:
            self.assertEqual(self.call("game_inspect", {"link": " owner/repo "}), {"ok": True})
        self.assertEqual(inspected.call_args.args, ("owner/repo",))

    def test_discover_reads_and_confirmations_are_off_by_default(self):
        source = discover.source("123").record()
        identifier, _ = make_installed_game(self.home)
        with mock.patch.object(discover, "_read") as read:
            for action in ("discoverList", "discoverDetail", "discoverCovers", "discoverAsset", "discoverPreview"):
                with self.subTest(action):
                    answer = self.call("game_install", {"action": action, "id": "123", "sha256": "a" * 64})
                    self.assertEqual(answer["code"], "FLAG_OFF")
            for key in ("source", "reviewedSource"):
                with self.subTest(key):
                    answer = self.call("game_install", {**INSTALL, key: {**source, "canonical": "other"}})
                    self.assertEqual(answer["code"], "FLAG_OFF")
            stale = {"choice": "take_theirs", "expect": {"source": source}}
            for name, params in (
                ("game_install", {**INSTALL, "holder": identifier}),
                ("game_update", {"requestId": "request-0002", "updateId": identifier}),
            ):
                with self.subTest(name):
                    self.assertEqual(self.call(name, {**params, **stale})["code"], "FLAG_OFF")
            settle()
            self.assertEqual(jobs.status(), [])
            read.assert_not_called()

    def test_private_selection_enables_discover_only_for_the_current_request(self):
        with mock.patch.object(discover, "browse", return_value={"ok": True, "games": []}) as browse:
            with mock.patch.object(experiments, "read", return_value=experiments.Selection(("discover",))):
                self.assertEqual(self.call("game_install", {"action": "discoverList"}), {"ok": True, "games": []})
            self.assertEqual(self.call("game_install", {"action": "discoverList"})["code"], "FLAG_OFF")
            browse.assert_called_once_with(None, cards=False)

    def test_an_install_runs_as_a_job_the_page_follows(self):
        def install(source, commit, *, step, **options):
            step("fetching")
            return {"ok": True, "root": "/games/Space Game", "commit": commit}

        with mock.patch.object(install_rpcs.installs, "install", side_effect=install) as installed:
            request = INSTALL.copy()
            request["reviewedSource"] = request.pop("source")
            answer = self.call("game_install", request)
            settle()
        self.assertEqual((answer["ok"], answer["job"]["kind"], answer["job"]["game"]), (True, "install", "ab" * 16))
        self.assertEqual(installed.call_args.kwargs["mode"], "game")
        self.assertEqual(installed.call_args.kwargs["identity"], "ab" * 16)
        [job] = self.call("game_jobs", {"ids": ["request-0001"]})["jobs"]
        self.assertEqual((job["state"], job["title"], job["result"]["commit"]), ("succeeded", "Space Game", COMMIT))
        self.assertEqual(
            [payload["state"] for event, payload in self.told if event == "job"][-2:], ["running", "succeeded"]
        )
        self.assertEqual(self.call("game_install", INSTALL)["job"]["state"], "succeeded")  # a retry: the same job

    def test_a_reviewed_update_runs_on_the_holder_in_its_recorded_mode(self):
        identifier, root = make_installed_game(self.home)
        params = {
            **INSTALL,
            "requestId": "request-0005",
            "holder": identifier,
            "choice": "take_theirs",
            "expect": {"x": 1},
        }
        with mock.patch.object(install_rpcs.installs, "update", return_value={"ok": True}) as updated:
            answer = self.call("game_install", params)
            settle()
        self.assertEqual((answer["job"]["kind"], answer["job"]["game"]), ("update", identifier))
        self.assertEqual(updated.call_args.args, (root,))
        options = updated.call_args.kwargs
        self.assertEqual((options["source"], options["commit"], options["mode"]), (INSTALL["source"], COMMIT, "game"))
        self.assertEqual((options["choice"], options["expect"]), ("take_theirs", {"x": 1}))
        record = release.installed(root)  # the same game and commit, read in another mode than it was installed in
        other = {**INSTALL, "requestId": "request-0006", "holder": identifier, "mode": "game+source"}
        self.call("game_install", {**other, "source": record["source"], "commit": record["commit"]})
        settle()
        [job] = self.call("game_jobs", {"ids": ["request-0006"]})["jobs"]
        self.assertEqual((job["state"], job["error"]["code"]), ("failed", "MODE_DIFFERS"))
        self.assertEqual(release.installed(root)["mode"], "game")

    def test_shelf_offer_is_checked_and_part_of_the_update_job(self):
        identifier, _ = make_installed_game(self.home)
        offer = {"commit": COMMIT, "romSha256": "d" * 64}
        params = {"requestId": "request-0005", "updateId": identifier, "advertised": offer}
        self.assertEqual(self.call("game_update", params)["code"], "FLAG_OFF")
        self.enterContext(mock.patch.object(experiments, "read", return_value=experiments.Selection(("discover",))))
        for invalid in ({"commit": COMMIT}, {**offer, "commit": "main"}, {**offer, "romSha256": "bad"}):
            self.assertEqual(self.call("game_update", {**params, "advertised": invalid})["code"], "BAD_PARAMS")
        with mock.patch.object(installs, "update", return_value={"ok": True}) as updated:
            self.assertTrue(self.call("game_update", params)["ok"])
            settle()
        self.assertEqual(updated.call_args.kwargs["advertised"], offer)
        other = {**offer, "romSha256": "e" * 64}
        self.assertEqual(self.call("game_update", {**params, "advertised": other})["code"], "REQUEST_REUSED")

    def test_update_admission_during_keep_both_uses_the_original_library_path(self):
        registry = hermes_host.registry()
        repo, link = make_game_repo(self.home.base / "repos")
        workers = self.workers.return_value
        found = installs.inspect(link, registry=registry, allow_local=True)
        installed = installs.install(
            found["source"], found["commit"], registry=registry, workers=workers, allow_local=True
        )
        root = Path(installed["root"])
        library_id = registry.game_for_root(str(root))["id"]
        local = root / "README.md"
        local.write_text("My edited Space Game.")
        (repo / "README.md").write_text("Space Game from the author.")
        tip = commit_all(repo, "New README")
        update_params = {"requestId": "request-0007", "id": library_id}
        reviewed_params = {**INSTALL, "requestId": "request-0008", "holder": library_id, "commit": tip}
        refused = []
        real_rename = os.rename

        def rename(source, target, *args, **kwargs):
            if Path(source).name == "incoming" and target == root:
                self.assertIsNone(registry.get(library_id), "the registry already followed the remix")
                self.assertFalse(root.exists())
                for name, params in (("game_update", update_params), ("game_install", reviewed_params)):
                    refused.append(pool.submit(self.call, name, params).result(timeout=5))
            return real_rename(source, target, *args, **kwargs)

        with (
            ThreadPoolExecutor(max_workers=1) as pool,
            mock.patch.object(install_swap.os, "rename", side_effect=rename),
        ):
            done = installs.update(root, workers=workers, registry=registry, choice="keep_both", allow_local=True)

        self.assertEqual([answer["code"] for answer in refused], ["GAME_BUSY", "GAME_BUSY"])
        self.assertEqual(jobs.status(), [])
        self.assertEqual(release.installed(root)["commit"], tip)
        self.assertEqual(local.read_text(), "Space Game from the author.")
        remix = Path(done["remix"])
        self.assertEqual((remix / local.name).read_text(), "My edited Space Game.")
        self.assertEqual((root / release.installed_rom_path(root)).read_bytes(), make_rom())
        self.assertEqual(registry.get(library_id)["projectRoot"], str(root))
        self.assertEqual(list(root.parent.glob(".install-*")), [])

        root.rename(self.home.base / "removed")
        self.assertEqual(self.call("game_update", update_params)["code"], "NO_GAME")
        self.assertEqual(jobs.status(), [])

    def test_the_shelf_shows_each_games_job_and_a_game_away_while_its_job_runs(self):
        identifier, root = make_installed_game(self.home)
        release = threading.Event()
        with mock.patch.object(install_rpcs.installs, "update", side_effect=lambda *a, **k: release.wait(5) and {}):
            self.call("game_update", {"requestId": "request-0006", "updateId": identifier})
            [game] = library_rpcs.rpc_games(self.studio)({})["games"]
            self.assertEqual((game["job"]["id"], game["job"]["state"]), ("request-0006", "running"))
            shutil.move(root, root.with_name("away"))  # the instant between the swap's two renames
            answer = library_rpcs.rpc_games(self.studio)({})
            self.assertEqual((answer["games"], answer["unavailable"], answer["pending"]), ([], [identifier], []))
            release.set()
            settle()
        self.assertEqual(library_rpcs.rpc_games(self.studio)({})["unavailable"], [])  # no job: it is gone

    def test_the_update_check_starts_the_batch(self):
        with mock.patch.object(
            install_rpcs.install_updates, "start", return_value={"ok": True, "checking": True}
        ) as started:
            for method in ("game_check_updates", "game_updates"):
                self.assertEqual(self.call(method, {}), {"ok": True, "checking": True})
        started.call_args.kwargs["broadcast"]("updates", {"game": "g"})
        self.assertEqual(self.told, [("updates", {"game": "g"})])
