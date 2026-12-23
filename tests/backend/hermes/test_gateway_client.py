import asyncio
import json
import os
import sys
import unittest
from contextlib import asynccontextmanager
from types import SimpleNamespace
from unittest import mock

from backend.hermes import api, finite_chat, gateway_client as gateway
from tests.support import isolated_home


class Gateway(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).base
        self.enterContext(mock.patch.dict(os.environ, {"HERMES_TUI_GATEWAY_URL": ""}))
        self.target = {
            "url": "ws://127.0.0.1:1234/api/ws",
            "protocol": gateway.PROTOCOL,
            "protocols": [gateway.PROTOCOL, "hermes-gateway-ticket.probe"],
            "ticket": "probe",
            "endpoint": {"profile_id": str(self.home), "instance_id": "owner"},
        }

    def test_attach_pins_the_profile_and_requests_a_fresh_ticket(self):
        reply = SimpleNamespace(returncode=0, stdout=json.dumps(self.target))
        with mock.patch.object(gateway, "run_profile_command", return_value=reply) as run:
            for _ in range(2):
                self.assertEqual(gateway._attach(self.home), (self.target["url"], self.target["protocols"], "owner"))
            self.assertEqual(run.call_count, 2)
            self.assertEqual(run.call_args.args[:4], (self.home, "gateway", "attach", "--json"))

    def test_never_dial_another_profile_remote_host_or_different_protocol(self):
        for change in (
            {"endpoint": {"instance_id": "id", "profile_id": str(self.home / "other")}},
            {"url": "ws://192.0.2.1:1234/api/ws"},
            {"url": "ws://user@127.0.0.1:1234/api/ws"},
            {"url": "ws://127.0.0.1:1234/api/ws?other"},
            {"protocol": "unknown"},
            {"ticket": "different"},
            {"protocols": [*self.target["protocols"], "extra"]},
        ):
            with self.subTest(change=change), self.assertRaises(gateway.TransportError):
                gateway._target(self.home, self.target | change)

    def test_missing_error_message_cannot_establish_a_refusal(self):
        self.assertEqual(gateway._reason({"data": {"reason": "invalid_params"}}), "request_failed")

    def test_a_handshake_error_cannot_escape_into_the_benchmark(self):
        with mock.patch.object(gateway, "connect", side_effect=ValueError("private transport details")):
            with self.assertRaises(api.GatewayError) as failure:
                api.on_gateway(self.home, None)
        self.assertNotIn("private", str(failure.exception))
        self.assertNotIsInstance(failure.exception, api.GatewayRefused)

    def test_notifications_are_not_receipts_and_only_matching_errors_are_refusals(self):
        socket = mock.AsyncMock()
        client = gateway.Client(socket)
        answer = {"jsonrpc": "2.0", "id": 1}
        socket.recv.side_effect = [
            json.dumps({"method": "event", "params": {}}),
            json.dumps(answer | {"result": {"status": "started"}}),
            json.dumps(answer | {"id": 2, "error": {"message": "not free text", "data": {"reason": "queue_full"}}}),
            json.dumps(answer | {"id": 3, "error": {"message": "private diagnostics"}}),
            json.dumps(answer | {"error": {"message": "not_found"}}),
            json.dumps(answer | {"id": 5, "result": {}, "error": {"message": "not_found"}}),
        ]
        self.assertEqual(asyncio.run(client.rpc("prompt.receipt")), {"status": "started"})
        for reason in ("queue_full", "request_failed"):
            with self.assertRaisesRegex(gateway.RpcError, reason):
                asyncio.run(client.rpc("prompt.submit"))
        for _ in range(2):
            with self.assertRaises(gateway.TransportError):
                asyncio.run(client.rpc("prompt.submit"))

    def test_a_finite_turn_hands_back_the_viewer_before_disconnect_even_on_resume(self):
        for method in ("session.create", "session.resume"):
            with self.subTest(method=method):
                self.check_detach(method, rejected=False)

    def test_a_late_detach_refusal_cannot_turn_an_admission_into_a_failed_submit(self):
        with self.assertLogs(gateway.__name__, "WARNING"):
            self.check_detach("session.create", rejected=True)

    def check_detach(self, method, *, rejected):
        requests = []
        viewer = {"session_id": "live", "subscription_id": "viewer"}
        owner = self.target["endpoint"] | {"session_create": {"sources": ["oneshot"]}}

        class Socket:
            subprotocol = gateway.PROTOCOL

            def __init__(self, url, **options):
                self.url = url

            async def __aenter__(self):
                return self

            async def __aexit__(self, *_exc):
                requests.append(("close", {}))

            async def send(self, text):
                frame = json.loads(text)
                requests.append((frame["method"], frame["params"]))

            async def recv(self):
                result = [owner, viewer, {"admission_id": "original"}, {"detached": True}][len(requests) - 1]
                reply = {"result": result}
                if rejected and len(requests) == 4:
                    reply = {"error": {"message": "not_found"}}
                return json.dumps({"jsonrpc": "2.0", "id": len(requests), **reply})

        async def submit(client):
            await client.rpc(method)
            return await client.rpc("prompt.submit", finite=True)

        reply = SimpleNamespace(returncode=0, stdout=json.dumps(self.target))
        with (
            mock.patch.dict(sys.modules, {"websockets.asyncio.client": SimpleNamespace(connect=Socket)}),
            mock.patch.object(gateway, "run_profile_command", return_value=reply),
        ):
            self.assertEqual(api.on_gateway(self.home, submit), {"admission_id": "original"})
        self.assertEqual(requests[-2:], [("session.detach", viewer), ("close", {})])

    def test_receipts_reuse_the_socket_until_disconnect_and_never_replay_a_write(self):
        connections = []
        closed = []
        rpc = mock.AsyncMock(side_effect=[{"status": "started"}, OSError("closed"), {"status": "terminal"}])

        @asynccontextmanager
        async def connect(home):
            connections.append(home)
            try:
                yield SimpleNamespace(rpc=rpc)
            finally:
                closed.append(home)

        with mock.patch.object(gateway, "connect", connect), finite_chat.watch_receipts() as read:
            self.assertEqual(read(self.home, "chat", "a")["status"], "started")
            with self.assertRaises(api.GatewayError):
                read(self.home, "chat", "a")
            self.assertEqual(connections, [self.home])
            self.assertEqual(closed, connections)
            self.assertEqual(read(self.home, "chat", "a")["status"], "terminal")
        self.assertEqual(closed, [self.home, self.home])
        self.assertEqual(
            rpc.await_args_list,
            [mock.call("prompt.receipt", session_id="chat", admission_id="a", include_result=True)] * 3,
        )
