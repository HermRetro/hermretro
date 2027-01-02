"""A small text adventure proves new formats, new tools and a non-ROM player without a plugin change."""

from dataclasses import replace
import hashlib
import json
from pathlib import Path
import shutil
from unittest.mock import patch

from backend.broker import portable, portable_worker, worker_sandbox
from backend.broker.lane import Denied
from backend.game import game_card, portable_build, project
from backend.library.gateway import hooks
from backend.library.bindings import BindingError
from backend.hermes import catalog, host, scope, workflow, chat_state
from backend.system import engine_api as api, engines, host_os
from tests.backend.broker.test_new_game_kind import BrokerCase

OPS = (
    api.Operation("create", "write_story", "Start a story.", (("title", "string"),)),
    api.Operation("open", "load_story", "Reopen a story."),
    api.Operation("inspect", "read_story", "Read the current room."),
    api.Operation("edit", "revise_story", "Revise the story."),
    api.Operation("build", "print_book", "Publish the story."),
    api.Operation("play", "start_story", "Start at the door."),
    api.Operation("step", "choose_door", "Choose a door.", (("door", "integer"),)),
)
TOOLS = [op.schema() for op in OPS]
WORKER = r"""
import fs from 'node:fs';
import readline from 'node:readline';
import net from 'node:net';
const data = fs.realpathSync(process.env.HERMRETRO_PROJECT);
const story = data + '/story.txt';
const book = data + '/book.story';
const state = data + '/room.txt';
let opened = false;
async function run(name, input) {
    if (name === 'write_story') {
        fs.writeFileSync(story, input.title);
        return {title:input.title};
    }
    if (name === 'load_story') {
        opened = fs.existsSync(story);
        return {success:opened};
    }
    if (!opened) return {success:false};
    if (name === 'print_book') {
        fs.copyFileSync(story,book);
        return {output:'book.story'};
    }
    if (name === 'start_story') fs.writeFileSync(state,'door');
    if (name === 'choose_door') fs.writeFileSync(state,input.door === 2 ? 'garden' : 'cellar');
    const canWrite = (() => {
        try { fs.writeFileSync('./new.txt','x'); return true } catch { return false }
    })();
    // An existence check alone can succeed on macOS even when reads are denied.
    const canRead = (() => {
        try { fs.readFileSync(CANARY); return true } catch {}
        try { fs.statSync(CANARY); return true } catch {}
        try { fs.readdirSync(CANARY.slice(0,CANARY.lastIndexOf('/'))); return true } catch {}
        return false;
    })();
    const online = await new Promise(resolve => {
        const socket = net.connect({host:'127.0.0.1',port:PORT});
        socket.on('connect',()=>{socket.destroy();resolve(true)});
        socket.on('error',()=>resolve(false));
    });
    return {room:fs.existsSync(state) ? fs.readFileSync(state,'utf8') : 'none',
            canWrite,canRead,online,secret:Boolean(process.env.HERMRETRO_TEST_SECRET)};
}
for await (const line of readline.createInterface({input:process.stdin})) {
    const {method,id,params}=JSON.parse(line);
    if (id===undefined) continue;
    let result = {};
    if (method==='tools/list') result={tools:TOOLS};
    if (method==='tools/call') result={structuredContent:{success:true,...await run(params.name,params.arguments)}};
    console.log(JSON.stringify({jsonrpc:'2.0',id,result}));
}
"""


class Portable(BrokerCase):
    def setUp(self):
        super().setUp()
        import socket

        listener = self.enterContext(socket.socket())
        listener.bind(("127.0.0.1", 0))
        listener.listen()
        source = self.home.base / "unrelated.txt"
        source.write_text("private")
        self.enterContext(patch.dict("os.environ", HERMRETRO_TEST_SECRET="private"))
        self.broker.node = shutil.which("node")
        script = (
            f"const CANARY={json.dumps(str(source))},PORT={listener.getsockname()[1]},TOOLS={json.dumps(TOOLS)};\n"
            + WORKER
        )
        self.release = api.Manifest(
            "storybook",
            "1.0",
            hashlib.sha256(script.encode()).hexdigest(),
            api.contract_digest(TOOLS),
            api.PORTABLE,
            "story",
            (api.Target("text", "book", ".story"),),
            frozenset(),
            descriptor="story.json",
            operations=OPS,
        )
        self.enterContext(patch.object(api, "CATALOG", api.Registry(api.ORIGINAL, api.HERMRETRO, self.release)))
        self.package = portable_worker.package(self.release)
        self.package.parent.mkdir(parents=True)
        self.package.write_text(script)
        self.profile = host.profile_identity()
        self.broker.games.build_start("book", self.profile, kind=lambda: self.release.id)
        self.broker.games.build_start("other", self.profile, kind=lambda: engines.HERMRETRO)

    def invoke(self, op, chat="book", **inputs):
        args = {"operation": op, "inputs": inputs}
        response = self.broker.call(
            {"conversation": chat, "origin": {"studio": True}, "tool": "engine_call", "arguments": args}
        )
        return response["result"]["structuredContent"]

    def schema(self):
        policy = scope.current("book", "book")
        schema = {"parameters": {"properties": {"operation": {}}}}
        return catalog._schema("chromatic_engine_call", schema, policy)["parameters"]["properties"]["operation"]["enum"]

    def test_guidance_and_inputs_follow_the_bound_version_even_after_an_update(self):
        newer = replace(self.release, version="2.0", sha256="2" * 64, display_name="New Display Name")
        self.broker.games.chat_kind(self.profile, "plain", lambda: self.release.id)
        with patch.object(api, "CATALOG", api.Registry(api.ORIGINAL, api.HERMRETRO, newer, self.release)):
            policy = scope.current("book", "book")
            kind, bound = self.broker.games.binding_for(self.profile, ["book"])
            state = {"engine": self.release.id, "engineRelease": self.release.pin()}
            for text in (
                hooks.make_chat_context(self.ctx)(session_id="plain")["context"],
                workflow.restored(kind, bound, self.profile),
                chat_state.note_for(state),
                catalog._system_text(workflow.SYSTEM_PROMPT_SECTION, policy),
            ):
                self.assertIn("storybook 1.0", text)
                self.assertIn("chromatic_engine_call", text)
                for unrelated in ("2.0", "New Display Name", "skill_view", "ROM", "chromatic_present_game"):
                    self.assertNotIn(unrelated, text)
            scoped = catalog._schema("chromatic_engine_call", {}, policy)
            params = scoped["parameters"]
            self.assertEqual(params["required"], ["operation", "inputs"])
            self.assertEqual(params["properties"]["inputs"], OPS[0].schema()["inputSchema"])

    def test_guided_rejected_for_explicit_default_and_remembered_portable_engine(self):
        games = self.broker.games
        games.chat_kind(self.profile, "remembered", lambda: self.release.id)
        for chat, pin in (("explicit", self.release.pin()), ("default", None), ("remembered", None)):
            with self.subTest(chat=chat), self.assertRaises(BindingError) as denied:
                games.build_start(chat, self.profile, plan=True, kind=lambda: self.release.id, engine_release=pin)
            self.assertEqual(denied.exception.code, "INVALID")
        for name in ("web_search", "web_extract", "image_generate"):
            self.assertEqual(scope.guard_engine(name, {}, "book", "book")["action"], "block")
        self.assertIsNone(scope.guard_engine("clarify", {}, "book", "book"))

    def test_selection_and_discovery(self):
        self.assertEqual(self.schema(), ["write_story"])
        kind, bound = self.broker.games.binding_for(self.profile, ["book"])
        restored = workflow.restored(kind, bound, self.profile)
        self.assertIn("write_story", restored)
        self.assertNotIn("chromatic_rom_build", restored)
        self.assertIn("chromatic_engine_call", chat_state.note_for({"engine": self.release.id}))
        policy = scope.current("book", "book")
        self.assertTrue(
            scope.permitted(policy, "chromatic_engine_call", {"operation": "write_story", "inputs": {"title": "Door"}})
        )
        self.assertFalse(policy.visible("chromatic_rom_build"))
        self.assertFalse(scope.current("other", "other").visible("chromatic_engine_call"))
        for op, chat, inputs in (
            ("write_story", "other", {"title": "A"}),
            ("load_story", "book", {}),
            ("print_book", "book", {}),
            ("write_story", "book", {"title": "A", "path": "/tmp"}),
        ):
            with self.assertRaises(Denied):
                self.invoke(op, chat, **inputs)
        with self.assertRaises(Denied):
            self.call("book", "rom_build")
        with self.assertRaises(ValueError):
            replace(self.release, descriptor="game.json")
        with self.assertRaises(ValueError):
            replace(self.release, operations=OPS[:-1])

    def test_sandbox_required_and_package_checked(self):
        with patch.object(host_os, "MACOS", False), patch.object(host_os, "LINUX", False):
            with self.assertRaises(OSError):
                worker_sandbox.command("node", self.package, self.home.base, self.home.base)
        self.package.write_text("changed")
        with self.assertRaises(Denied) as denied:
            self.invoke("write_story", title="Garden")
        self.assertEqual(denied.exception.code, "ENGINE_PIN_MISMATCH")
        self.assertEqual(self.schema(), ["write_story"])

    def test_no_stale_playback_after_a_failed_rebuild(self):
        def run(node, release, folder, op, inputs):
            if op.role == "create":
                return {"title": "Garden"}
            if op.role == "build":
                (folder / "book.story").write_bytes(b"first")
                return {"output": "book.story"}
            return {}

        with patch.object(portable_worker, "run", side_effect=run):
            self.invoke("write_story", title="Garden")
            self.invoke("print_book")
            self.invoke("start_story")
            self.invoke("revise_story")
            root = scope.current("book", "book").root
            self.assertNotIn("lastBuild", self.broker.games.entry_for(str(root)))
            with self.assertRaises(Denied):
                self.invoke("start_story")
            self.invoke("print_book")
        with patch.object(portable_worker, "run", side_effect=ValueError("Build interrupted")) as worker:
            with self.assertRaises(Denied):
                self.invoke("print_book")
            with self.assertRaises(Denied) as denied:
                self.invoke("start_story")
            self.assertEqual(denied.exception.code, "BUILD_REQUIRED")
            worker.assert_called_once()

    def test_secondary_output_does_not_mask_a_changed_or_missing_primary(self):
        release = replace(self.release, targets=(*self.release.targets, api.Target("text", "copy", ".alt")))
        root = self.home.base / "game"
        (root / "data").mkdir(parents=True)
        names = ["main.story", "bonus.alt"]
        for name in names:
            (root / "data" / name).write_text("original")
        records = portable_build.outputs(root, release, {"outputs": names})
        entry = {"lastBuild": {"ok": True, "engineRelease": release.pin(), "artifacts": records}}
        with patch.object(self.broker.games, "entry_for", return_value=entry):
            portable._playable(self.broker.games, root, release)
            (root / "data/main.story").write_text("changed")
            with self.assertRaises(Denied):
                portable._playable(self.broker.games, root, release)
            (root / "data/main.story").rename(root / "data/old.story")
            with self.assertRaises(Denied):
                portable._playable(self.broker.games, root, release)

    def test_create_inspect_build_play_and_restart(self):
        if host_os.LINUX and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("No bubblewrap")
        self.invoke("write_story", title="Garden")
        self.assertEqual(self.schema(), ["read_story", "revise_story", "print_book", "start_story", "choose_door"])
        access = scope.current("book", "book")
        root = access.root
        self.assertEqual(project.game_kind(root), "story")
        self.assertEqual(game_card.load(root)["engineRelease"], self.release.pin())
        data = self.invoke("read_story")
        for key in ("canRead", "canWrite", "online", "secret"):
            self.assertFalse(data[key], key)
        with self.assertRaises(Denied):
            self.invoke("start_story")
        result = self.invoke("print_book")
        self.assertEqual(
            result["artifacts"], [self.release.artifact("data/book.story", hashlib.sha256(b"Garden").hexdigest(), 6)]
        )
        self.assertEqual(self.invoke("start_story")["room"], "door")
        self.assertEqual(self.invoke("choose_door", door=2)["room"], "garden")
        self.broker.lanes.by_owner.clear()
        self.assertEqual(self.invoke("read_story")["room"], "garden")
        with self.assertRaises(Denied):
            self.invoke("choose_door", door=True)
        (root / "data/book.story").write_text("changed")
        with self.assertRaises(Denied):
            self.invoke("start_story")
        (root / "data/link").symlink_to(self.package)
        with self.assertRaises(Denied):
            self.invoke("read_story")
