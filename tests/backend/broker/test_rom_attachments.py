"""Build passes a browser-selected ROM by value. Only its pending chat can inspect it."""

import base64
import hashlib
import json
from dataclasses import replace
from pathlib import Path
from unittest.mock import MagicMock, Mock, patch

from backend import library
from backend.broker import attachments
from backend.broker.broker import Broker, Denied
from backend.build.gateway import build_rpcs
from backend.hermes import catalog, host, scope
from backend.install.gateway import import_files, install_rpcs
from backend.system import engine_api, engines, official_engines
from tests.backend.broker.test_new_game_kind import BrokerCase
from tests.support import make_rom


class RomAttachments(BrokerCase):
    def setUp(self):
        super().setUp()
        self.profile = host.profile_identity()
        self.registry = self.broker.games
        self.broker.owner_of = Broker.owner_of
        self.rpc = install_rpcs.rpc_game_inspect(Mock(profile_name="hermretro"))
        self.enterContext(patch.dict(import_files._transfers, clear=True))
        self.client = MagicMock(request=self.broker.control)
        self.client.__enter__.return_value = self.client
        self.enterContext(patch.object(host, "ensure_broker", return_value=self.client))
        self.enterContext(patch("backend.broker.client.try_connect", return_value=(self.client, None)))
        self.registry.build_start("first", self.profile, kind=lambda: engines.ORIGINAL)
        self.registry.build_start("other", self.profile, kind=lambda: engines.ORIGINAL)

    def access(self, stored="first"):
        return library.engine_access(self.registry, self.profile, [stored])

    def request(self, action, sequence=0, stored="first", **extra):
        return self.rpc({"action": action, "requestId": "pick-123", "storedId": stored, "sequence": sequence, **extra})

    def chunk(self, data, *, path="rom.gb", offset=0, **params):
        chunk = {"path": path, "data": base64.b64encode(data).decode("ascii"), "offset": offset}
        return self.request("romChunk", chunks=[chunk], **params)

    def attached(self, data=b"rom"):
        self.assertTrue(self.chunk(data)["ok"])
        reply = self.request("romAttach", sequence=1)
        self.assertTrue(reply["ok"], reply)
        return reply["romPath"]

    def inspect(self, handle, stored="first", *, delegated=False, tool="rom_inspect"):
        return self.broker.call(
            {
                "owner": {"profile": self.profile, "conversation_id": stored},
                "tool": tool,
                "origin": {"studio": True, "session_id": stored, "delegated": delegated},
                "arguments": {"romPath": handle},
            }
        )

    def test_managed_original_rom_inspection_uses_the_original_worker(self):
        self.broker.node = "node"
        official_engines.choose([engine_api.HERMRETRO.id, engine_api.ORIGINAL.id])
        self.assertTrue(engines.choices(engines.HERMRETRO)[1]["attachRom"])
        self.registry.build_start("original", self.profile, engine_release=engine_api.ORIGINAL.pin())
        data = make_rom()
        self.assertTrue(self.chunk(data, stored="original")["ok"])
        reply = self.request("romAttach", stored="original", sequence=1)
        with patch.object(attachments.routing.original, "start") as start:
            start.return_value.call_tool.return_value = {
                "structuredContent": {
                    "sha256": hashlib.sha256(data).hexdigest(),
                    "sizeBytes": len(data),
                }
            }
            response = self.inspect(reply["romPath"], "original")
            self.assertTrue(response["ok"])
            self.assertEqual(start.call_args.args[-1], "chromatic-inspect")
            start.return_value.close.assert_called_once()
        self.assertFalse(self.engines)

    def test_one_read_only_worker_with_the_exact_uploaded_bytes_and_no_project(self):
        data = make_rom(size=256 * 1024)
        split = 192 * 1024
        self.assertTrue(self.chunk(data[:split], path="Game.GBC")["ok"])
        self.assertTrue(self.chunk(data[split:], path="Game.GBC", offset=split, sequence=1)["ok"])
        reply = self.request("romAttach", sequence=2)
        path = reply["romPath"]
        self.assertRegex(path, r"^attached/[0-9a-f]{32}-[0-9a-f]{32}\.gbc$")
        self.assertEqual(reply["sizeBytes"], len(data))
        self.assertEqual(reply["sha256"], hashlib.sha256(data).hexdigest())
        self.assertFalse(self.engines)
        self.registry.note_alias(self.profile, "first", "after-compaction")
        access = self.access("after-compaction")
        self.assertTrue(scope.permitted(access, "chromatic_rom_inspect", {"romPath": path}))
        schema = catalog._schema("chromatic_rom_inspect", {}, access)
        self.assertIn("attached/", schema["parameters"]["properties"]["romPath"]["description"])
        temporary = []

        def worker(name, workspace):
            target = Path(workspace)
            temporary.append(target)
            engine = self.new_engine(name, workspace)

            def inspect(tool, args, timeout=None):
                self.assertEqual(tool, "rom_inspect")
                rom = Path(args["romPath"])
                self.assertEqual(list(target.iterdir()), [rom])
                self.assertEqual(rom.read_bytes(), data)
                report = {"path": str(rom), "sizeBytes": len(data), "sha256": reply["sha256"]}
                return {"structuredContent": report, "content": [{"type": "text", "text": json.dumps(report)}]}

            engine.call_tool = inspect
            return engine

        self.enterContext(
            patch("backend.broker.original.start", side_effect=lambda node, folder, client: worker(client, folder))
        )
        response = self.inspect(path, "after-compaction")
        self.assertTrue(response["ok"])
        self.assertEqual(response["result"]["structuredContent"]["path"], path)
        self.assertNotIn(str(temporary[0]), json.dumps(response))
        self.assertFalse(temporary[0].exists())
        self.assertTrue(self.engines[0].closed)
        self.assertIsNone(response["lane"]["selected_root"])
        self.assertIsNone(response["lane"]["engine_pid"])
        self.assertEqual(self.registry.binding_for(self.profile, ["first"])[0], "pending")
        self.assertFalse(access.workspace.parent.exists())

    def test_a_handle_is_not_a_file_grant_or_a_device_or_runtime_argument(self):
        handle = self.attached()
        args = {"romPath": handle}
        access = self.access()
        for tool in ("read_file", "write_file", "search_files"):
            self.assertFalse(scope.permitted(access, tool, {"path": handle}))
        for tool in ("chromatic_play", "chromatic_flash", "chromatic_emulator_run", "chromatic_rom_build"):
            self.assertFalse(scope.permitted(access, tool, args))
        with self.assertRaises(Denied):
            self.inspect(handle, tool="emulator_run")
        for current in (self.access("other"), replace(access, child=True)):
            self.assertFalse(scope.permitted(current, "chromatic_rom_inspect", args))
            self.assertFalse(
                scope.permitted(current, "tool_call", {"calls": [{"name": "chromatic_rom_inspect", "arguments": args}]})
            )
        with self.assertRaises(Denied):
            self.inspect(handle, "other")
        with self.assertRaises(Denied):
            self.inspect(handle, delegated=True)
        for value in ("../" + handle, str(self.home.base / "elsewhere.gb"), "test.gb", handle + "/x", None, []):
            self.assertFalse(scope.permitted(access, "chromatic_rom_inspect", {"romPath": value}))
            with self.assertRaises(Denied):
                self.inspect(value)
        for forged in (handle + "c", access.attachment_prefix + "0" * 32 + ".gb"):
            with self.assertRaises(Denied) as denied:
                self.inspect(forged)
            self.assertEqual(denied.exception.code, "ATTACHMENT_EXPIRED")
        self.assertFalse(self.engines)

    def test_scope_is_revoked_by_cancel_and_new_chats_cannot_finalize_old_chunks(self):
        handle = self.attached()
        self.assertTrue(self.chunk(b"another")["ok"])
        self.assertFalse(self.request("romAttach", sequence=1, stored="other")["ok"])
        cancel = build_rpcs.rpc_build(self.ctx)
        self.assertTrue(cancel({"action": "cancel", "stored": "first"})["cancelled"])
        self.assertNotIn(handle, self.broker.attachments._files)
        self.registry.build_start("first", self.profile, kind=lambda: engines.ORIGINAL)
        self.assertFalse(self.request("romAttach", sequence=1)["ok"])
        self.assertFalse(scope.permitted(self.access(), "chromatic_rom_inspect", {"romPath": handle}))
        with self.assertRaises(Denied):
            self.inspect(handle)
        self.assertFalse(self.engines)

    def test_discard_releases_a_completed_upload_even_if_its_receipt_was_lost(self):
        first = self.attached()
        second = self.attached()
        self.assertTrue(self.request("romDiscard", stored="other", romPath=first)["ok"])
        self.assertIn(first, self.broker.attachments._files)
        self.assertTrue(self.request("romDiscard", romPath=first)["ok"])
        self.assertNotIn(first, self.broker.attachments._files)
        self.assertIn(second, self.broker.attachments._files)
        self.assertTrue(self.request("romDiscard")["ok"])
        self.assertNotIn(second, self.broker.attachments._files)
        self.assertFalse(self.engines)

    def test_attachments_expire_and_memory_is_bounded(self):
        with patch.object(attachments, "_MAX_ATTACHMENTS", 1):
            old = self.attached()
            current = self.attached()
        with self.assertRaises(Denied):
            self.inspect(old)
        with patch.object(attachments.time, "monotonic", return_value=float("inf")):
            self.broker.attachments.housekeeping()
        with self.assertRaises(Denied):
            self.inspect(current)
        self.assertFalse(self.engines)

    def test_broker_rechecks_the_owner_byte_limit_and_suffix_before_issuing_a_handle(self):
        payload = {
            "op": "attach_rom",
            "requestId": "pick-123",
            "owner": {"profile": self.profile, "conversation_id": "first"},
            "prefix": self.access().attachment_prefix,
            "suffix": ".gb",
            "data": "eA==",
        }
        for invalid in (
            {"prefix": self.access("other").attachment_prefix},
            {"suffix": ".zip"},
            {"suffix": ".gb/../game.gb"},
            {"data": ""},
            {"data": "invalid"},
            {"data": []},
        ):
            with self.assertRaises(Denied):
                self.broker.control({**payload, **invalid})
        with patch("backend.game.cartridge.MAX_ROM_BYTES", 2):
            with self.assertRaises(Denied):
                self.broker.control({**payload, "data": "AAAA"})
            self.assertFalse(self.chunk(b"big")["ok"])
        self.assertFalse(self.engines)

    def test_failed_worker_verification_and_wrong_digest_close_the_private_worker(self):
        handle = self.attached()

        def refuse(node, folder, client):
            engine = self.new_engine(client, folder)
            engine.close()
            raise Denied("ENGINE_PIN_MISMATCH", "Changed native tool contract")

        with patch("backend.broker.original.start", side_effect=refuse), self.assertRaises(Denied) as refused:
            self.inspect(handle)
        self.assertEqual(refused.exception.code, "ENGINE_PIN_MISMATCH")
        self.assertTrue(self.engines[-1].closed)
        self.assertFalse(self.engines[-1].calls)
        with self.assertRaises(Denied) as refused:
            self.inspect(handle)
        self.assertEqual(refused.exception.code, "ROM_CHANGED")
        self.assertTrue(self.engines[-1].closed)
        self.assertFalse(Path(self.engines[-1].calls[0][1]["romPath"]).exists())

    def test_transfer_refuses_paths_and_invalid_or_mixed_payloads(self):
        for path in ("game.zip", "a/file.gb", "C:\\game.gb", "/tmp/game.gb", ".gb"):
            self.assertFalse(self.chunk(b"rom", path=path)["ok"])
        for data in (b"", b"A" * (192 * 1024 + 1)):
            self.assertFalse(self.chunk(data)["ok"])
        self.assertFalse(self.chunk(b"rom", offset=3)["ok"])
        self.assertTrue(self.chunk(b"one")["ok"])
        self.assertFalse(self.chunk(b"two", path="two.gb", sequence=1)["ok"])
        self.assertTrue(self.chunk(b"rom")["ok"])
        self.assertTrue(self.request("romDiscard")["ok"])
        self.assertFalse(self.request("romAttach", sequence=1)["ok"])
        self.assertFalse(self.engines)

    def test_unsupported_chats_refuse_upload_before_contacting_the_broker(self):
        self.registry.chat_kind(self.profile, "plain", lambda: engines.ORIGINAL)
        self.assertTrue(self.access("plain").workspace)
        self.assertIsNone(self.access("plain").attachment_prefix)
        self.assertEqual(self.chunk(b"rom", stored="plain")["code"], "PROJECT_PATH")
        for name, engine in (("c", engines.HERMRETRO), ("library", engines.HERMRETRO)):
            self.registry.build_start(name, self.profile, kind=lambda engine=engine: engine)
            self.assertEqual(self.chunk(b"rom", stored=name)["code"], "PROJECT_PATH")
        self.assertEqual(self.chunk(b"rom", stored="unknown")["code"], "PROJECT_PATH")
        self.assertFalse(self.engines)
