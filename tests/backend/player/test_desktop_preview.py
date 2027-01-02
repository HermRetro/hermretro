"""An explicit preview joins the owning Build conversation's player, without publishing its control token."""

import json
import re
import unittest
from hashlib import sha256
from pathlib import Path
from unittest.mock import MagicMock, Mock, patch

from backend.broker.lane import Lane
from backend.hermes import host
from backend.player import frame, rpcs, server
from backend.system import engines
from tests.backend.broker.bare import bare_broker
from tests.backend.player.http_client import fetch, multipart, player_fixture
from tests.support import direct_receipt, isolated_home, make_library_game, record_build


class DesktopPreview(unittest.TestCase):
    def setUp(self):
        home = isolated_home(self)
        self.wasm, self.rom = player_fixture(self)
        self.identifier, self.root = make_library_game(home, chat="chat", web=False)
        self.profile = host.profile_identity()
        self.receipt = direct_receipt(self.root)
        record_build(self.root, directPlayer=self.receipt)
        build = frame.direct_build(self.root, self.receipt)
        self.binding = {
            **{key: build[key] for key in ("romSha256", "sourceRevision", "runtimeSha256")},
            "projectRoot": str(self.root),
            "outputRoot": str(self.root / "build/web"),
            "port": 23131,
            "token": "b" * 64,
            "generation": "c" * 32,
        }
        self.broker = bare_broker(games=host.registry())
        self.lane = Lane((self.profile, "chat"))
        self.lane.selected_root = str(self.root)
        self.lane.engine = Mock()
        self.broker.lanes.by_owner[self.lane.owner] = self.lane
        self.rpc = rpcs.rpc_player(None)
        client = MagicMock()
        client.request.side_effect = self.broker.controller.control
        self.enterContext(patch.object(host, "try_connect", return_value=(client, None)))

    def open(self, inventory=None, **changes):
        result = {
            "_meta": {"hermretro/desktop-preview": {**self.binding, **changes}, "other": 1},
            "structuredContent": {"success": True, "url": "http://127.0.0.1:23131/preview/"},
        }
        if inventory:
            result["structuredContent"]["exportIdentity"] = {"inventorySha256": inventory}
        self.lane.remember("web_preview", "runtime", result, 0.1)
        self.assertEqual(result["_meta"], {"other": 1})
        return result

    def attach(self):
        answer = self.rpc({"id": self.identifier, "desktopPreview": True})
        self.assertTrue(answer.get("ok"), answer)
        return answer["desktopPreview"]

    def test_only_the_matching_frame_receives_control(self):
        result = self.open()
        self.assertEqual(result["desktopPreview"]["gameId"], self.identifier)
        self.assertNotIn(self.binding["token"], json.dumps(result))
        self.assertNotIn("desktop_preview", host.broker_activity(["chat"])["lane"])
        self.assertIsNone(host.broker_activity(["other"], desktop=True)["lane"])
        self.assertEqual(self.attach(), {k: v for k, v in self.binding.items() if not k.endswith("Root")})
        for key in ("romSha256", "runtimeSha256", "sourceRevision"):
            self.open(**{key: "0" * 64})
            self.assertIsNone(self.attach(), key)
        self.assertNotIn("desktopPreview", self.open(outputRoot=str(self.root / "custom")))
        self.assertIsNone(self.attach())
        self.open()
        self.lane.engine.alive.return_value = False
        self.assertIsNone(self.attach())
        self.lane.engine.alive.return_value = True
        self.lane.remember("web_preview_close", "runtime", {"structuredContent": {"closed": True}}, 0.1)
        self.assertIsNone(self.attach())

    def test_other_profiles_and_c_games_do_not_attach(self):
        self.open()
        entry = host.registry().get(self.identifier)
        for changes in ({"kind": "gbdk", "engine": engines.HERMRETRO}, {"chat": {"profile": "other"}}):
            with patch.object(host, "broker_activity") as activity:
                self.assertIsNone(rpcs._desktop_preview({**entry, **changes}, self.identifier, self.binding))
                activity.assert_not_called()

    def test_manual_play_can_request_attachment_without_publishing_the_binding(self):
        self.open()
        host.registry().upsert(str(self.root), web_export=1)
        server = Mock()
        server.direct_url.return_value = "http://127.0.0.1:1234/game"
        with patch.object(rpcs.player_server, "get_server", return_value=server):
            result = self.rpc({"id": self.identifier})
        self.assertTrue(result["previewEligible"])
        self.assertNotIn(self.binding["token"], json.dumps(result))

    def test_only_native_build_chat_gets_an_open_event(self):
        result = self.open()
        handler = host.make_tool_handler(Mock(), {"name": "web_preview"})
        for native in (False, True):
            response = {"ok": True, "nativeChat": native, "result": result}
            with (
                patch.object(host, "engine_call", return_value=(response, None)),
                patch.object(host.hermes_api, "broadcast") as notify,
            ):
                delivered = json.loads(handler({}, conversation_id="chat"))
                if native:
                    notify.assert_called_once_with("preview", {})
                else:
                    notify.assert_not_called()
            self.assertEqual("desktopPreview" in delivered, native)
            self.assertNotIn(self.binding["token"], json.dumps(delivered))

    def test_progress_off_finds_only_this_chats_new_opening_and_never_a_control_token(self):
        event = self.open()["desktopPreview"]
        params = {"id": self.identifier, "sessionId": "chat", "previewSince": event["openedAt"] - 1}
        self.assertEqual(self.rpc(params), {"ok": True, "preview": {**event, "sessionId": "chat"}})
        self.assertIsNone(self.rpc({**params, "sessionId": "other"})["preview"])
        self.assertIsNone(self.rpc({**params, "previewSince": event["openedAt"]})["preview"])
        status = {"structuredContent": {"success": True, "url": "http://127.0.0.1:23131/preview/"}}
        self.lane.remember("web_preview", "runtime", status, 0.1, {"action": "status"})
        self.assertNotIn("desktopPreview", status)
        self.assertEqual(self.rpc(params)["preview"]["openedAt"], event["openedAt"])
        self.lane.remember("web_preview_close", "runtime", {"structuredContent": {"closed": True}}, 0.1)
        self.assertIsNone(self.rpc(params)["preview"])

    def custom_export(self):
        web = self.root / "build" / "custom" / "test"
        assets = {
            "index.html": b'<html><head></head><body>custom<script src="js/script.js"></script></body></html>',
            "gbstudio.json": b'{"rom":"rom/custom.gbc"}',
            "rom/custom.gbc": self.rom,
            "js/binjgb.wasm": self.wasm,
            "js/script.js": b"// custom script",
        }
        files = []
        for name, body in assets.items():
            path = web / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(body)
            files.append({"path": name, "sha256": sha256(body).hexdigest(), "sizeBytes": len(body)})
        manifest = {
            "sourceRevision": "custom-revision",
            "indexPath": "index.html",
            "romPath": "rom/custom.gbc",
            "files": files,
        }
        (web / ".codex-web-build.json").write_text(json.dumps(manifest))
        inventory = sha256(json.dumps(files, separators=(",", ":")).encode()).hexdigest()
        result = self.open(
            inventory, outputRoot=str(web), romSha256=sha256(self.rom).hexdigest(), sourceRevision="custom-revision"
        )
        srv = server.PlayerServer(host.game_root)
        self.addCleanup(srv.close)
        self.enterContext(patch.object(rpcs.player_server, "get_server", return_value=srv))
        params = {"id": self.identifier, "sessionId": "chat", "previewAt": result["desktopPreview"]["openedAt"]}
        return web, params

    def test_nondefault_export_uses_a_private_verified_route_without_replacing_play(self):
        original = host.registry().get(self.identifier)
        web, params = self.custom_export()
        self.assertFalse(self.rpc({**params, "sessionId": "other"})["ok"])
        self.assertFalse(self.rpc({**params, "previewAt": params["previewAt"] - 1})["ok"])
        opened = self.rpc(params)
        self.assertTrue(opened["ok"], opened)
        self.assertNotIn(str(web), json.dumps(opened))
        self.assertNotIn(self.binding["token"], json.dumps(opened))
        self.assertIn("/preview-", opened["url"])
        base = opened["url"].removesuffix("index.html")
        status, _, html = fetch(opened["url"])
        self.assertEqual(status, 200, html[:160])
        self.assertIn(b"custom-revision", html)
        self.assertEqual(fetch(base + "rom/custom.gbc")[2], self.rom)
        self.assertEqual(fetch(base + "js/script.js")[2], b"// custom script")
        self.assertEqual(
            fetch(base + "codex-annotations/binjgb-" + self.binding["runtimeSha256"] + ".wasm")[2], self.wasm
        )
        self.assertEqual(fetch(base + ".codex-web-build.json")[0], 404)
        (web / "private.txt").write_text("unlisted")
        self.assertEqual(fetch(base + "private.txt")[0], 404)
        request = {**params, "desktopPreview": True, "previewPin": opened["previewPin"]}
        self.assertEqual(self.rpc(request)["desktopPreview"]["token"], self.binding["token"])
        self.assertFalse(self.rpc({**request, "previewPin": "0" * 64})["ok"])
        self.assertIsNone(self.attach())
        self.assertIn("/direct-", self.rpc({"id": self.identifier})["url"])
        self.assertEqual(host.registry().get(self.identifier), original)
        (web / "js/script.js").write_text("changed")
        self.assertEqual(fetch(base + "js/script.js")[0], 409)
        (web / "rom/custom.gbc").write_bytes(b"changed")
        self.assertEqual(fetch(base + "rom/custom.gbc")[0], 409)
        self.assertEqual(fetch(opened["url"])[0], 409)
        self.assertFalse(self.rpc(request)["ok"])
        self.assertFalse(self.rpc(params)["ok"])

    def test_export_must_still_have_the_workers_inventory_and_no_symlink(self):
        web, params = self.custom_export()
        path = web / ".codex-web-build.json"
        original = path.read_text()
        manifest = json.loads(original)
        manifest["files"][0]["sha256"] = "0" * 64
        path.write_text(json.dumps(manifest))
        self.assertFalse(self.rpc(params)["ok"])
        path.write_text(original)
        self.assertTrue(self.rpc(params)["ok"])
        moved = web.with_name("other")
        web.rename(moved)
        web.symlink_to(moved, target_is_directory=True)
        self.assertFalse(self.rpc(params)["ok"])

    def test_custom_route_keeps_game_ram_and_its_own_capture_generation(self):
        _, params = self.custom_export()
        opened = self.rpc(params)
        base = opened["url"].removesuffix("index.html")
        html = fetch(opened["url"])[2]
        revision = re.search(rb'data-save-revision="(.*?)"', html).group(1).decode()
        self.assertEqual(fetch(base + "codex-save?revision=" + revision, "POST", b"test")[0], 200)
        canonical = self.rpc({"id": self.identifier})["url"]
        self.assertIn(b'data-save="dGVzdA=="', fetch(canonical)[2])
        context = json.loads(re.search(rb'id="codex-web-annotations-context">(.*?)</script>', html).group(1))
        body, mime = multipart([("kind", b"video", None, None), ("media", b"test", "test.webm", "video/webm")])
        headers = {"Content-Type": mime, "x-codex-preview-capture": context["captures"]["generation"]}
        other = canonical.removesuffix("index.html")
        self.assertEqual(fetch(other + "codex-captures", "POST", body, headers)[0], 409)
        status, _, receipt = fetch(base + "codex-captures", "POST", body, headers)
        self.assertEqual(status, 200, receipt)
        metadata = json.loads(Path(json.loads(receipt)["metadataPath"]).read_text())
        self.assertEqual(metadata["sourceRevision"], "custom-revision")
        self.assertEqual(metadata["romSha256"], sha256(self.rom).hexdigest())
