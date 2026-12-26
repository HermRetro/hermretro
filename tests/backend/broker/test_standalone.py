"""The first single-file build creates a bound game. Later probes stay separate."""

import json
from dataclasses import replace
from unittest.mock import patch

from backend import game, library
from backend.broker.broker import Denied
from backend.hermes import catalog, host, results, scope
from backend.history import rpcs as history_rpcs
from backend.system import engines
from tests.backend.broker.test_new_game_kind import BrokerCase
from tests.support import registered_hook


class Standalone(BrokerCase):
    def setUp(self):
        super().setUp()
        self.profile = host.profile_identity()
        self.registry = self.broker.games

    def access(self, chat):
        return library.engine_access(self.registry, self.profile, [chat])

    def draft(self, chat, *, plain=False):
        if plain:
            self.registry.chat_kind(self.profile, chat, lambda: engines.MODRETRO)
        else:
            self.registry.build_start(chat, self.profile, name="Firefly", kind=lambda: engines.MODRETRO)
        access = self.access(chat)
        self.assertIsNone(access.root)
        self.assertFalse(access.workspace.parent.exists())
        source = access.workspace / "main.c"
        self.assertTrue(scope.permitted(access, "write_file", {"path": str(source)}))
        source.parent.mkdir(parents=True)
        source.write_text("void main(void) {}")
        return source

    def build(self, chat, **arguments):
        return self.broker.call(
            {
                "conversation": chat,
                "tool": "rom_build",
                "origin": {"studio": True, "session_id": chat},
                "arguments": arguments,
            }
        )

    def test_first_build_keeps_the_file_and_recipe_for_the_next_worker(self):
        for mode, suffix in (("dmg", "gb"), ("gbc", "gbc"), ("gbc-only", "gbc")):
            with self.subTest(mode=mode):
                chat = f"new-{mode}"
                source = self.draft(chat, plain=mode == "gbc")
                root = source.parent.parent
                arguments = {"sourcePath": "main.c", "timeoutMs": 20000}
                if mode != "dmg":
                    arguments.update(colorMode=mode, sourcePath=str(source))
                self.assertTrue(scope.permitted(self.access(chat), "chromatic_rom_build", arguments))
                self.assertTrue(self.build(chat, **arguments)["ok"])
                access = self.access(chat)
                self.assertIsNone(access.workspace)
                self.assertEqual(access.root, root)
                self.assertEqual(access.engine, engines.MODRETRO_C)
                self.assertTrue(access.writable(str(source)))
                self.assertTrue((root / "game.json").is_file())
                self.assertEqual(
                    json.loads((root / "gbdk.json").read_text()),
                    {
                        "name": "New Game" if mode == "gbc" else "Firefly",
                        "standaloneSource": "src/main.c",
                        "colorMode": mode,
                    },
                )
                worker = self.engines[-1]
                rom = f"build/game.{suffix}"
                self.assertEqual(
                    worker.calls,
                    [
                        ("project_select", {"projectPath": str(root / "gbdk.json")}),
                        ("rom_build", {"detail": "full", "outputPath": rom, "timeoutMs": 20000}),
                    ],
                )
                self.assertTrue(worker.meta["hermretro/modretro"])
                kind, entry = self.registry.binding_for(self.profile, [chat])
                self.assertEqual(kind, "game")
                self.assertEqual(entry["lastBuild"]["sources"], game.freshness.source_digest(root))
                worker.close()
                self.assertTrue(self.build(chat)["ok"])
                self.assertIsNot(self.engines[-1], worker)
                self.assertEqual(self.engines[-1].calls[-1], ("rom_build", {"detail": "full", "outputPath": rom}))
                self.assertEqual(self.access(chat).engine, engines.MODRETRO_C)

    def test_history_restores_the_first_game_build_and_excludes_later_single_file_probes(self):
        chat = "history"
        source = self.draft(chat)
        original = source.read_text()
        hook = registered_hook("post_tool_call")

        def compile_and_record(call, **args):
            reply = self.build(chat, **args)
            tool = "chromatic_rom_build"
            result = results.encode(reply, tool, None, False, context="Resumed chat")
            payload = json.loads(result)
            prefix = ["buildRef", "gameBuild"] if "sourcePath" in args else ["buildRef"]
            self.assertEqual(list(payload)[: len(prefix)], prefix, "compact history confirms the stored prefix")
            hook(tool_name=tool, args=args, result=result, conversation_id=chat, session_id=chat, tool_call_id=call)
            return payload

        first = compile_and_record("first", sourcePath="main.c")
        self.assertIs(first["gameBuild"], True)
        source.write_text("void main(void) { for (;;) {} }")
        probe = compile_and_record("probe", sourcePath="src/main.c")
        self.assertIs(probe["gameBuild"], False)
        second = compile_and_record("second")
        game_id = game.game_id(source.parent.parent)
        newer, older = history_rpcs.rpc_builds(None)({"game": game_id})["builds"]
        self.assertEqual(older["buildRefs"], [first["buildRef"]])
        self.assertEqual(newer["buildRefs"], [second["buildRef"]])
        restored = history_rpcs.rpc_build_restore(None)(
            {"game": game_id, "id": older["id"], "buildRef": first["buildRef"]}
        )
        self.assertTrue(restored["ok"], restored)
        self.assertEqual(source.read_text(), original)

    def test_workspace_is_private_to_a_build_it_chat_through_compaction(self):
        source = self.draft("original")
        other = self.draft("other", plain=True)
        self.registry.note_alias(self.profile, "original", "rotated")
        access = self.access("rotated")
        self.assertEqual(access.workspace, source.parent)
        self.assertIsNone(library.engine_access(self.registry, "elsewhere", ["original"]).workspace)
        self.assertTrue(scope.permitted(access, "read_file", {"path": str(source)}))
        for path in [
            other,
            "main.c",
            source.parent / ".private.c",
            source.parent / "a\nb.c",
            source.parent / "../evil.c",
            source.parent / "gbdk.json",
            source.parent / "path" / "else.c",
        ]:
            for op in ("write_file", "read_file"):
                self.assertFalse(scope.permitted(access, op, {"path": str(path)}))
        self.assertFalse(scope.permitted(access, "search_files", {"path": str(source.parent)}))
        child = replace(access, child=True)
        self.assertFalse(scope.permitted(child, "write_file", {"path": str(source)}))
        self.assertFalse(scope.permitted(child, "chromatic_rom_build", {"sourcePath": "main.c"}))
        self.assertTrue(self.build("rotated", sourcePath="main.c")["ok"])
        self.assertEqual(self.access("original").root, source.parent.parent)
        self.assertEqual(self.access("other").workspace, other.parent)

    def test_plain_chat_rotated_before_the_first_worker_keeps_the_game(self):
        source = self.draft("first", plain=True)
        self.registry.note_alias(self.profile, "first", "later")
        self.assertTrue(self.build("later", sourcePath="main.c")["ok"])
        self.assertEqual(self.access("first").root, source.parent.parent)
        self.assertEqual(self.access("first"), self.access("later"))

    def test_no_new_file_grant_for_other_modes(self):
        for engine, guided in ((engines.MODRETRO, True), (engines.HERMRETRO, False), (engines.SCRATCH, False)):
            self.registry.build_start(engine, self.profile, plan=guided, kind=lambda engine=engine: engine)
            self.assertIsNone(self.access(engine).workspace)
            with self.assertRaises(Denied):
                self.build(engine, sourcePath="main.c")

    def test_rejected_recipes_never_claim_a_game_or_start_a_worker(self):
        source = self.draft("mine")
        other = self.draft("other")
        linked = source.parent / "linked.c"
        linked.symlink_to(other)
        hard = source.parent / "hard.c"
        hard.hardlink_to(other)
        for path in (linked, hard):
            self.assertFalse(self.access("mine").writable(str(path)))
        for extra in (
            {"sourcePath": "absent.c"},
            {"sourcePath": " " * 4096 + "main.c"},
            {"sourcePath": str(other)},
            {"sourcePath": linked.name},
            {"sourcePath": hard.name},
            {"sourcePath": "../src/main.c"},
            {"sourcePath": ".c"},
            {"colorMode": "color"},
            {"outputPath": str(other.parent / "other.gb")},
            {"projectPath": str(other.parent)},
            {"captureDebugArtifacts": True},
            {"timeoutMs": 0},
            {"detail": "full"},
            {"replayChecks": True},
        ):
            with self.subTest(arguments=extra):
                args = {"sourcePath": "main.c", **extra}
                self.assertFalse(scope.permitted(self.access("mine"), "chromatic_rom_build", args))
                with self.assertRaises(Denied):
                    self.build("mine", **args)
        self.assertFalse(self.engines)
        self.assertFalse((source.parent.parent / "gbdk.json").exists())
        self.assertEqual(self.registry.binding_for(self.profile, ["mine"])[0], "pending")

    def test_an_existing_descriptor_is_never_replaced(self):
        source = self.draft("existing")
        descriptor = source.parent.parent / "gbdk.json"
        descriptor.write_text("{}")
        self.assertFalse(self.access("existing").writable(str(source)))
        with self.assertRaises(Denied):
            self.build("existing", sourcePath="main.c")
        self.assertEqual(descriptor.read_text(), "{}")
        self.assertFalse(self.engines)

    def test_failed_registry_write_preserves_the_draft_for_retry(self):
        source = self.draft("retry")
        with patch.object(self.registry, "save", side_effect=OSError), self.assertRaises(Denied):
            self.build("retry", sourcePath="main.c")
        self.assertFalse((source.parent.parent / "gbdk.json").exists())
        self.assertTrue(source.is_file())
        self.assertTrue(self.build("retry", sourcePath="main.c")["ok"])

    def test_schemas_describe_the_right_build_at_each_stage(self):
        self.draft("schema")
        before = catalog._schema("chromatic_rom_build", {}, self.access("schema"))
        self.assertIn("Omit outputPath", before["description"])
        self.assertIn("dmg", before["description"])
        self.build("schema", sourcePath="main.c")
        after = self.access("schema")
        for tool in ("chromatic_rom_build", "chromatic_project_select"):
            schema = catalog._schema(tool, {}, after)
            self.assertNotIn("gbsproj", json.dumps(schema))
            self.assertIn("gbdk.json", schema["parameters"]["properties"]["projectPath"]["description"])
        self.assertFalse(scope.permitted(after, "chromatic_rom_build", {"colorMode": "gbc"}))
        self.assertFalse(scope.permitted(after, "chromatic_graphics_analyze", {"colorMode": "mono"}))
        graphics = catalog._schema("chromatic_graphics_analyze", {}, after)
        self.assertNotIn("colorMode", graphics["parameters"]["properties"])
