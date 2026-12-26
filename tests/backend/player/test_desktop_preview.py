"""An explicit preview joins the owning Build conversation's player, without publishing its control token."""

import json
import unittest
from unittest.mock import MagicMock, Mock, patch

from backend.broker.lane import Lane
from backend.hermes import host
from backend.player import frame, rpcs
from backend.system import engines
from tests.backend.broker.bare import bare_broker
from tests.backend.player.http_client import player_fixture
from tests.support import direct_receipt, isolated_home, make_library_game, record_build


class DesktopPreview(unittest.TestCase):
    def setUp(self):
        home = isolated_home(self)
        player_fixture(self)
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

    def open(self, **changes):
        result = {
            "_meta": {"hermretro/desktop-preview": {**self.binding, **changes}, "other": 1},
            "structuredContent": {"success": True, "url": "http://127.0.0.1:23131/preview/"},
        }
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
        for changes in ({"kind": "gbdk", "engine": engines.SCRATCH}, {"chat": {"profile": "other"}}):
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
            with patch.object(host, "engine_call", return_value=(response, None)):
                delivered = json.loads(handler({}, conversation_id="chat"))
            self.assertEqual("desktopPreview" in delivered, native)
            self.assertNotIn(self.binding["token"], json.dumps(delivered))
