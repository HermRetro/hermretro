"""Exercise the HermRetro Engine studio tools, export and build history in an isolated profile."""

from __future__ import annotations

import hashlib
import json
import shutil
from pathlib import Path

from backend import game
from backend.hermes import host
from backend.publish.gateway import export_game, reviews
from backend.system import script_runner
from tests.acceptance.c_game_broker import call
from tests.acceptance.new_game_kind import in_chat, turn
from tests.acceptance.studio import ToolFailure, step

CHAT = {"conversation_id": "new-engine-game", "session_id": "new-engine-game", "task_id": "new-engine-task"}
READER = {"profile": "s01-profile", "conversation_id": "reopen-engine-source"}
SCRIPT = "assets/art/make.py"
LOCK = "assets/plugins.lock.json"
PLUGIN = "assets/plugins/local.pulse"
SHOP = "assets/plugins/local.shop"
SOURCE = """from hermretro import Game
g = Game("Coast", gold=3)
g.room("dock", ["..@...*....*........"])
g.player(at="@")
g.pickup("shell", at="*")
g.use("local.pulse", step=1)
g.controls(b=g.call("local.shop:charge",balance="gold",price=2))
g.plugin_checks("local.pulse", "single")
g.hud("{shell}/2")
g.test("shore", "right:44 a:4 -:4").expect(shell=2, hrp_local__pulse_count=1, late=0, gold=3).then("b:5 -:4 b:5", gold=1)
g.build()
"""


def check(suite, client):
    def exercise(studio):
        root, built = author(suite, studio)
        export(suite, client, root, suite.work, built)
        restore(suite, studio, root, built)

    in_chat(suite, CHAT, exercise)


def require(tool, response):
    if not response.get("ok"):
        raise ToolFailure(tool, response.get("code"), response.get("error") or response.get("blocking"))
    return response


def convert(studio):
    require("project_script", studio.call("chromatic_project_script", {"script": SCRIPT}))
    checked = require("component_validate", studio.call("chromatic_component_validate"))
    if not {"local.pulse", "local.shop"} <= checked.get("plugins", {}).keys():
        raise ToolFailure("component_validate", "MISSING_PLUGIN", checked)


def build(studio, *, convert_first=False):
    built = studio.engine("chromatic_rom_build", {"convert": True} if convert_first else {})
    if not built.get("rom") or built.get("verification") != "passed":
        raise ToolFailure("rom_build", "V3_PLAY", built.get("routeChecks") or built.get("diagnostics"))
    return built["rom"]["sha256"]


def add_shop(root, studio):
    args = {"names": ["new:local.shop"], "events": {"charge": ["balance:field", "price:u8"]}}
    plan = require("component_validate", studio.call("chromatic_component_validate", args))
    if (root / SHOP).exists() or plan.get("edit") != SHOP + "/src/plugin.c":
        raise ToolFailure("component_validate", "BAD_PREVIEW", plan)
    added = require("component_add", studio.call("chromatic_component_add", args))
    if added.get("changed") != plan["files"]:
        raise ToolFailure("component_add", "PREVIEW_MISMATCH", added)
    source = root / plan["edit"]
    body = "if (*balance >= price) *balance -= price;"
    source.write_text(source.read_text().replace("#error Implement local.shop:charge", body))
    require("component_save", studio.call("chromatic_component_save", {"name": "local.shop"}))


@step("NK12", "HermRetro Engine discovers motion and plays a game with a typed event and an update hook")
def author(check, studio):
    with studio.selection("hermretro_engine"):
        require("build", studio.rpc("build", {"action": "start", "stored": CHAT["session_id"], "name": "Coast"}))
    context = turn(studio, "A runner collects two seashells on a pier.", first=True)
    made = studio.engine(
        "chromatic_project_create", {"name": "Coast", "template": "c", "select": True, "foundation": "runtime"}
    )
    if not made.get("projectRoot"):
        raise ToolFailure("project_create", made.get("code"), made.get("error"))
    root = Path(made["projectRoot"])
    found = require("component_search", studio.call("chromatic_component_search", {"query": "platform"}))
    motion = require("component_inspect", studio.call("chromatic_component_inspect", {"name": "motion"}))
    add_shop(root, studio)
    require("component_add", studio.call("chromatic_component_add", {"names": ["new:local.pulse"]}))
    folder = root / PLUGIN
    metadata = folder / "plugin.json"
    package = json.loads(metadata.read_text())
    step_size = {"type": "integer", "default": 1, "minimum": 1, "maximum": 5}
    package.update(hooks=["update"], state={"count": "u8"}, settings={"step": step_size})
    metadata.write_text(json.dumps(package))
    (folder / "src/plugin.c").write_text("void HR(update)(void) BANKED { if (pressed & J_A) HR(count) += HR(step); }\n")
    (folder / "play-routes.json").write_text(
        json.dumps({"single": [["a:6", {"count": 1}]], "triple": [["a:6", {"count": 3}]]})
    )
    (root / SCRIPT).write_text(SOURCE)
    convert(studio)
    built = build(studio)
    entry = host.registry().game_for_root(str(root)) or {}
    check(
        "hermretro:engine-authoring" in context
        and "motion" in found.get("matches", {})
        and motion.get("source") == "project"
        and motion.get("id") == "motion"
        and motion.get("example")
        and entry.get("engine") == "hermretro_engine"
        and entry.get("lastBuild", {}).get("sha256") == built,
        engine=entry.get("engine"),
        matches=list(found.get("matches", {})),
        inspected=motion.get("source"),
        context="hermretro:engine-authoring" in context,
        history=entry.get("lastBuild", {}).get("sha256"),
        rom=built,
    )
    return root, built


@step(
    "NK13",
    "A HermRetro Engine source export opens with its local plugin in an independent worker and rebuilds identically",
)
def export(check, client, root, destination, built):
    def entry():
        return host.registry().game_for_root(str(root))

    # Review and export into the disposable acceptance directory only. The new
    # worker has no build cache and cannot borrow files from the original game.
    scope = ("studio", game.game_id(str(root)), str(root), "export")
    settings = {"destination": str(destination), "mode": "source", "format": "folder"}
    plan = require("game_share", export_game.export(root, entry, settings, scope))
    review = reviews.get(plan["review"], scope, consume=True)
    exported = require("game_share", export_game.export(root, entry, review.options, scope, review))
    folder = Path(exported["path"])
    packaged = hashlib.sha256((folder / "build/game.gbc").read_bytes()).hexdigest()
    copy = shutil.copytree(folder, destination / "fresh-engine", ignore=shutil.ignore_patterns("build"))
    code, output = script_runner.run(copy, SCRIPT, [], preload_pillow=True)
    if code:
        raise ToolFailure("export", "V3_CONVERT", output[:1000])
    preserved = all(
        (copy / f).is_file() and (copy / f).read_bytes() == (root / f).read_bytes()
        for f in [
            LOCK,
            SCRIPT,
            PLUGIN + "/plugin.json",
            PLUGIN + "/src/plugin.c",
            PLUGIN + "/play-routes.json",
            SHOP + "/plugin.json",
            SHOP + "/src/plugin.c",
        ]
    )
    selected = call(client, "project_select", {"projectPath": str(copy / "gbdk.json")}, owner=READER)
    rebuilt = call(client, "rom_build", owner=READER)
    fresh = copy / "build/game.gbc"
    check(
        preserved
        and selected.get("projectRoot") == str(copy)
        and fresh.is_file()
        and hashlib.sha256(fresh.read_bytes()).hexdigest() == built
        and rebuilt.get("rom", {}).get("sha256") == packaged == built,
        source=preserved,
        exported=packaged,
        selected=selected.get("projectRoot"),
        rebuilt=rebuilt.get("rom", {}).get("sha256"),
        error=rebuilt.get("error"),
    )


@step("NK14", "HermRetro Engine restores an earlier conversion, plugin settings and ROM through the studio history")
def restore(check, studio, root, built):
    game_id = game.game_id(str(root))
    history = require("builds", studio.rpc("builds", {"game": game_id}))
    if not history.get("builds"):
        raise ToolFailure("builds", "MISSING_HISTORY", history)
    snapshot = history["builds"][0]["id"]
    lock = (root / LOCK).read_bytes()
    script = root / SCRIPT
    script.write_text(
        SOURCE.replace("step=1", "step=3").replace("pulse_count=1", "pulse_count=3").replace("single", "triple")
    )
    changed = build(studio, convert_first=True)
    changed_lock = (root / LOCK).read_bytes() != lock
    restored = require("build_restore", studio.rpc("build_restore", {"game": game_id, "id": snapshot}))
    inspected = studio.engine("chromatic_project_inspect", {"summary": True})
    recovered = build(studio)
    check(
        changed != built
        and changed_lock
        and script.read_text() == SOURCE
        and (root / LOCK).read_bytes() == lock
        and inspected.get("settings", {}).get("runtimeVersion") == 3
        and recovered == built,
        changed=changed,
        changed_lock=changed_lock,
        restored=restored,
        settings=inspected.get("settings"),
        original=built,
        rebuilt=recovered,
    )
