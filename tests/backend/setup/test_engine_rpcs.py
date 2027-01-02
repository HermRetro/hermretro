"""Review, trust and use an extension as an ordinary Studio client."""

import base64
from dataclasses import replace
import hashlib
import http.client
import io
import json
from pathlib import Path
import shutil
from types import SimpleNamespace
import unittest
from tests.engine_fixture import ENGINE
from unittest.mock import patch

from backend.game import portable_build
from backend.hermes import host
from backend.library import shelf, engine_access
from backend.setup import engine_rpcs, package_transfer
from backend.system import engine_api, engine_check, engines, extensions, paths, official_engines
from backend.toolchain import first_run_store
from tests.support import isolated_home, make_rom


class EngineManagement(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(patch.object(paths, "ENGINE_ROOT", ENGINE))
        self.rpc = engine_rpcs.rpc_engines(SimpleNamespace(profile_name="hermretro"))
        self.source = shutil.copytree(paths.PLUGIN_ROOT / "sdk/templates/arcade", self.home.base / "sdk")
        official_engines.choose([])

    def request(self, action, **args):
        answer = self.rpc({"action": action, **args})
        self.assertTrue(answer["ok"], answer)
        return answer

    def upload(self, name, raw):
        token = self.request("begin", name=name, size=len(raw))["token"]
        self.request("append", token=token, offset=0, data=base64.b64encode(raw).decode())
        result = self.request("review", token=token)
        self.assertEqual(result["sha256"], hashlib.sha256(raw).hexdigest())
        return token, result

    def install(self):
        token, review = self.upload("test.hre", extensions.from_folder(self.source).encode())
        self.assertFalse(review["official"])
        self.assertFalse(self.rpc({"action": "install", "token": token, "sha256": "0" * 64})["ok"])
        self.request("install", token=token, sha256=review["sha256"])
        return review["components"]

    def test_player_only_import_and_protected_removal(self):
        (self.source / "engine.json").rename(self.source / "skip.json")
        (player,) = self.install()
        self.assertFalse(engines.choices("gbstudio"))
        token, review = self.upload("Star Dash.level", b"\x03")
        (choice,) = review["players"]
        self.assertFalse(self.rpc({"action": "import", "token": token, "sha256": review["sha256"]})["ok"])
        result = self.request("import", token=token, sha256=review["sha256"], player=choice)
        identifier = result["game"]
        entry = host.registry().get(identifier)
        root = Path(entry["projectRoot"])
        card = shelf.describe(entry, identifier, root, lambda key: None)
        self.assertEqual(card["title"], "Star Dash")
        self.assertEqual(card["state"], "ready")
        self.assertFalse(card["source"])
        self.assertTrue(card["webExport"])
        self.assertEqual(card["playerRelease"]["sha256"], player["sha256"])
        self.assertFalse(self.rpc({"action": "remove", "sha256": player["sha256"]})["ok"])
        self.assertEqual(portable_build.playback(root, entry["lastBuild"]).data, b"\x03")
        (root / "data/game.level").write_bytes(b"\x04")
        self.assertIsNone(portable_build.playback(root, entry["lastBuild"]))

    def test_disambiguation_and_rollback_preserve_exact_releases(self):
        player, engine = self.install()
        first = engines.choices("gbstudio")[0]["pin"]
        for key in ("engine", "player"):
            file = self.source / (key + ".json")
            file.write_text(json.dumps({**json.loads(file.read_text()), "version": "2.0"}))
        self.install()
        self.assertNotEqual(engines.choices("gbstudio")[0]["pin"], first)
        self.assertIsNotNone(engine_api.resolve(first))
        token, receipt = self.upload("Game.level", b"\x01")
        self.assertEqual(len(receipt["players"]), 2)
        self.request("cancel", token=token)
        self.request("activate", sha256=engine["sha256"])
        self.assertEqual(engines.choices("gbstudio")[0]["pin"], first)
        self.assertFalse(self.rpc({"action": "remove", "sha256": player["sha256"]})["ok"])
        self.request("remove", sha256=engine["sha256"])
        self.request("remove", sha256=player["sha256"])
        self.assertIsNone(engine_api.resolve(first))

    def test_checked_cartridge_import_does_not_require_an_authoring_worker(self):
        raw = make_rom()
        with patch.object(engine_rpcs.player_runtime, "install_player") as install:
            token, review = self.upload("Star Dash.gbc", raw)
            result = self.request("import", token=token, sha256=review["sha256"], player=review["players"][0])
            install.assert_called_once()
        entry = host.registry().get(result["game"])
        root = Path(entry["projectRoot"])
        card = shelf.describe(entry, result["game"], root, lambda key: None)
        self.assertEqual(card["title"], "Star Dash")
        self.assertEqual(card["state"], "ready")
        self.assertFalse(card["source"])
        self.assertTrue(card["webExport"])
        self.assertEqual(card["rom"]["sha256"], hashlib.sha256(raw).hexdigest())
        self.assertFalse(engines.choices("gbstudio"))

    def test_one_import_per_review_even_if_cancel_or_a_second_import_arrives(self):
        token, review = self.upload("Race.gbc", make_rom())
        args = {"action": "import", "token": token, "sha256": review["sha256"], "player": review["players"][0]}

        def while_importing(*params):
            self.assertFalse(self.rpc({"action": "cancel", "token": token})["ok"])
            self.assertFalse(self.rpc(args)["ok"])
            return "game"

        with (
            patch.object(engine_rpcs.player_runtime, "install_player"),
            patch.object(engine_rpcs.compiled, "import_game", side_effect=while_importing) as create,
        ):
            self.assertEqual(self.rpc(args)["game"], "game")
            self.assertFalse(self.rpc(args)["ok"])
            create.assert_called_once()

    def test_a_bare_chat_never_switches_after_removal_and_recovers_on_reinstall(self):
        _, engine = self.install()
        games = host.registry()
        profile = host.profile_identity()
        games.chat_kind(profile, "chat", lambda: engine["id"])
        before = engine_access(games, profile, ["chat"])
        self.assertEqual(before.release.sha256, engine["sha256"])
        self.request("remove", sha256=engine["sha256"])
        self.request("select", ids=[engine_api.HERMRETRO.id])
        self.assertTrue(engine_access(games, profile, ["chat"]).unavailable)
        self.install()
        self.assertEqual(engine_access(games, profile, ["chat"]).release, before.release)

    def test_a_pending_chat_protects_its_engine(self):
        _, engine = self.install()
        registry = host.registry()
        with registry.locked():
            data = registry.load()
            data.setdefault("pending", {})["chat"] = {"engineRelease": engines.choices("gbstudio")[0]["pin"]}
            registry.save(data)
        self.assertFalse(self.rpc({"action": "remove", "sha256": engine["sha256"]})["ok"])

    def test_active_portable_setup_needs_a_model_but_no_compiler(self):
        self.install()
        record = {"choose_engines": True}
        with patch.object(engine_rpcs.engine_catalog.node_discovery, "find_node", return_value={"ok": True}):
            engine_rpcs.engine_catalog.setup(record, {"action": "engines", "ids": []})
            self.assertTrue(record["portable_setup"])
            self.assertNotIn("verified", record)
            engine_rpcs.engine_catalog.setup(record, {"action": "verify", "model_confirmed": True})
        self.assertEqual(record["provider_decision"], "selected")
        self.assertTrue(record["verified"]["portable"])

    def test_stale_truncated_and_untrusted_transfers(self):
        foreign = engine_rpcs.rpc_engines(SimpleNamespace(profile_name="other"))
        self.assertEqual(foreign({"action": "list"})["code"], "NOT_STUDIO")
        self.assertFalse(self.rpc({"action": "begin", "name": "../outside", "size": 4})["ok"])
        token = self.request("begin", name="bad.hre", size=4)["token"]
        self.assertFalse(self.rpc({"action": "append", "token": token, "offset": 1, "data": "QQ=="})["ok"])
        self.assertFalse(self.rpc({"action": "review", "token": token})["ok"])
        self.request("append", token=token, offset=0, data="UEthYg==")
        self.assertFalse(self.rpc({"action": "review", "token": token})["ok"])
        self.request("cancel", token=token)
        self.assertFalse(self.rpc({"action": "review", "token": token})["ok"])
        self.assertFalse(self.rpc({"action": "select", "ids": ["missing"]})["ok"])
        self.assertFalse(extensions.installed().components)

    def test_github_requires_both_public_release_origin_and_independent_digest(self):
        raw = extensions.from_folder(self.source).encode()
        url = "https://github.com/example/test/releases/download/v1/test.hre"
        digest = hashlib.sha256(raw).hexdigest()
        with patch.object(package_transfer.urllib.request, "build_opener") as opener:
            for bad in (
                url.replace("github.com", "github.com.example"),
                url + "?download",
                url.replace("/test/", "/../"),
            ):
                self.assertFalse(self.rpc({"action": "github", "url": bad, "sha256": digest})["ok"])
            opener.assert_not_called()
            opener.return_value.open.side_effect = [io.BytesIO(raw), io.BytesIO(raw)]
            self.assertFalse(self.rpc({"action": "github", "url": url, "sha256": "0" * 64})["ok"])
            transfer = self.request("github", url=url, sha256=digest)
            review = self.request("review", token=transfer["token"])
            self.assertEqual(review["source"], url)
            self.assertFalse(extensions.installed().components)

    def test_a_partial_release_can_resume_after_a_network_failure(self):
        raw = extensions.from_folder(self.source).encode()
        url = "https://github.com/example/test/releases/download/v1/test.hre"
        sha = hashlib.sha256(raw).hexdigest()

        def part(start, end):
            response = io.BytesIO(raw[start:end])
            response.status = 206
            response.headers = {"Content-Range": f"bytes {start}-{end - 1}/{len(raw)}"}
            return response

        with patch.object(package_transfer.urllib.request, "build_opener") as opener:
            opener.return_value.open.side_effect = [part(0, 100), OSError(), part(100, len(raw))]
            result = self.request("github", url=url, sha256=sha)
            self.assertEqual(result["offset"], 100)
            token = result["token"]
            args = {"action": "github", "url": url, "sha256": sha, "token": token}
            self.assertFalse(self.rpc(args)["ok"])
            self.assertEqual(self.rpc(args)["offset"], len(raw))
            self.assertEqual(self.request("review", token=token)["sha256"], sha)

    def test_normal_install_will_not_fetch_or_expose_development_packages(self):
        source = self.source.parent / "plugins" / "hermretro"
        (source / ".git").mkdir(parents=True)
        items = self.install()
        raw = extensions.from_folder(self.source).encode()
        with patch.object(paths, "PLUGIN_ROOT", source), patch.object(package_transfer, "github") as fetch:
            self.assertFalse(self.request("list")["development"])
            self.assertFalse(self.request("list")["installed"])
            self.assertFalse(self.rpc({"action": "github", "url": "untrusted", "sha256": "0" * 64})["ok"])
            self.assertFalse(self.rpc({"action": "download", "id": "other", "sha256": "0" * 64})["ok"])
            fetch.assert_not_called()
            with self.assertRaises(ValueError):
                extensions.install(raw)
            for item in items:
                with self.assertRaises(ValueError):
                    extensions.payload(item["sha256"])
            with patch("backend.system.extensions.store.REVIEWED_COMPONENTS", frozenset(c["sha256"] for c in items)):
                self.assertEqual(len(extensions.installed().components), len(items))
        self.assertEqual(len(extensions.installed().components), len(items))

    def test_official_download_uses_only_the_pinned_size_source_and_digest(self):
        raw = b"release"
        release = replace(official_engines.ORIGINAL, archive=hashlib.sha256(raw).hexdigest(), size=len(raw))
        args = {"id": release.release.id, "sha256": release.archive, "url": "https://untrusted.example"}
        with (
            patch.object(official_engines, "catalog", return_value={release.release.id: release}),
            patch.object(package_transfer.urllib.request, "build_opener") as opener,
        ):
            self.assertFalse(self.rpc({"action": "download", **args, "sha256": "0" * 64})["ok"])
            opener.assert_not_called()
            partial = io.BytesIO(raw[:3])
            partial.status = 206
            partial.headers = {"Content-Range": "bytes 0-2/7"}
            opener.return_value.open.side_effect = [partial, OSError(), io.BytesIO(raw)]
            first = self.request("download", **args)
            self.assertEqual(first["offset"], 3)
            self.assertFalse(self.rpc({"action": "download", **args})["ok"])
            finished = self.request("download", **args)
            self.assertEqual(finished["token"], first["token"])
            self.assertEqual(finished["offset"], len(raw))
            self.assertEqual(opener.return_value.open.call_args.args[0].full_url, release.url)
            self.assertEqual(official_engines.selected(), [])
            self.request("cancel", token=finished["token"])
            with self.assertRaises(ValueError):
                package_transfer.read(finished["token"])

    def test_damaged_partial_download_does_not_poison_the_next_attempt(self):
        raw = b"release"
        release = replace(official_engines.ORIGINAL, archive=hashlib.sha256(raw).hexdigest(), size=len(raw))
        args = {"id": release.release.id, "sha256": release.archive}
        with (
            patch.object(official_engines, "catalog", return_value={release.release.id: release}),
            patch.object(package_transfer.urllib.request, "build_opener") as opener,
        ):
            partial = io.BytesIO(raw[:3])
            partial.status = 206
            partial.headers = {"Content-Range": "bytes 0-2/7"}
            opener.return_value.open.side_effect = [partial, http.client.IncompleteRead(b""), io.BytesIO(raw)]
            first = self.request("download", **args)
            interrupted = self.rpc({"action": "download", **args})
            self.assertFalse(interrupted["ok"])
            self.assertIn("interrupted", interrupted["error"])
            staged = paths.hermretro_home() / "extensions/incoming" / first["token"]
            (staged / "data").write_bytes(b"unexpected extra bytes")
            retry = self.request("download", **args)
            self.assertFalse(staged.exists())
            self.assertNotEqual(retry["token"], first["token"])
            self.assertEqual(retry["offset"], len(raw))
            self.assertEqual(package_transfer.read(retry["token"])[1], raw)

    def test_reject_official_size_and_digest_before_installation(self):
        item = official_engines.ORIGINAL
        for expected in (3, 5):
            response = io.BytesIO(b"bad")
            response.status = 206
            response.headers = {"Content-Range": "bytes 0-2/3"}
            with patch.object(package_transfer.urllib.request, "build_opener") as opener:
                opener.return_value.open.return_value = response
                with self.assertRaises(ValueError):
                    package_transfer.github(item.url, item.archive, expected_size=expected)
        self.assertFalse(item.folder.exists())

    def test_original_can_repair_tools_with_an_unusable_unselected_v3(self):
        original = engine_api.ORIGINAL.id
        with patch.object(engine_check, "verify_engine") as verify:
            verify.return_value = {"verified": False}
            self.assertTrue(official_engines.upstream_tools([original]))
            self.assertFalse(official_engines.upstream_tools([original, engine_api.HERMRETRO.id]))
            verify.return_value = {"verified": True}
            self.assertFalse(official_engines.upstream_tools([original]))

    def test_deselecting_game_boy_engines_preserves_but_stops_requiring_their_tools(self):
        proof = first_run_store.tool_identity()
        record = first_run_store.new(self.home.base, "start", legacy=False)
        record.update(
            profile=None,
            deletion=None,
            deletion_path=str(self.home.base / "gone"),
            verified=proof,
            completed=True,
            provider_decision="selected",
        )
        with first_run_store.locked():
            first_run_store.save(record)
        self.request("select", ids=[])
        saved = first_run_store.read()
        self.assertTrue(engine_rpcs.engine_catalog.play_only(saved))
        with patch.object(first_run_store, "tool_identity", side_effect=AssertionError("checked disabled tools")):
            self.assertFalse(first_run_store.needs_repair(saved))
        self.request("select", ids=[engine_api.HERMRETRO.id])
        restored = first_run_store.read()
        self.assertFalse(engine_rpcs.engine_catalog.play_only(restored))
        self.assertTrue(restored["completed"])
        self.assertEqual(restored["verified"], proof)
        self.assertEqual(restored["provider_decision"], "selected")

    def test_settings_preflight_preserves_play_only_until_tools_can_be_installed(self):
        record = first_run_store.new(self.home.base, "start", legacy=False)
        record.update(
            profile=None,
            deletion=None,
            deletion_path=str(self.home.base / "gone"),
            without_gb=True,
            verified={"playOnly": True},
            completed=True,
            provider_decision="skipped",
        )
        with first_run_store.locked():
            first_run_store.save(record)
        before = first_run_store.read()
        ids = [engine_api.HERMRETRO.id]
        with patch("backend.system.node_discovery.find_node", return_value={"ok": False}):
            self.assertFalse(self.rpc({"action": "select", "ids": ids})["ok"])
        with patch(
            "backend.toolchain.recovery.free_space",
            return_value={"enough": False, "needed_bytes": 750000000, "free_bytes": 1},
        ) as space:
            self.assertFalse(self.rpc({"action": "select", "ids": ids})["ok"])
            space.assert_called_once_with(paths.setup_root(), ids=ids)
        self.assertEqual(first_run_store.read(), before)
        self.assertEqual(official_engines.selected(), [])
        self.request("select", ids=ids)
        self.assertFalse(first_run_store.read()["completed"])
        self.assertEqual(official_engines.selected(), ids)

    def test_official_defaults_are_exact_and_independent_of_legacy_flags(self):
        v3 = engine_api.HERMRETRO
        self.assertTrue(self.request("select", ids=[v3.id])["selected"])
        row = engines.choices("gbstudio")[0]
        self.assertEqual(row["pin"], v3.pin())
        self.assertNotIn("guided", row)
        self.assertFalse(row["attachRom"])
        self.assertEqual(engines.of(engines.preferred("gbstudio")).release, v3)
        with patch("backend.setup.engine_catalog.prepare_original", side_effect=ValueError()):
            self.assertFalse(self.rpc({"action": "select", "ids": [engine_api.ORIGINAL.id]})["ok"])
        self.assertEqual(official_engines.selected(), [v3.id])
        self.request("select", ids=[])
        self.assertIsNone(engines.preferred("gbstudio"))
