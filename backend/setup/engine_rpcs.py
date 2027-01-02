"""Studio-only package operations. Game tools cannot install or replace code."""

from ..game import compiled
from ..hermes import host
from ..hermes.declare import rpc
from ..system import extensions, official_engines
from ..system.profiles import STUDIO_PROFILE
from ..toolchain import player_runtime
from . import engine_catalog, package_transfer as transfer


def _review(token):
    receipt, raw = transfer.read(token)
    if receipt["name"].lower().endswith(".hre"):
        return {**receipt, **engine_catalog.review(raw)}
    return {**receipt, "players": compiled.candidates(receipt["name"])}


def _accept(params):
    if not isinstance(params.get("sha256"), str):
        raise ValueError("Review this file before continuing.")
    token = params["token"]
    receipt, raw = transfer.read(token, expected=params["sha256"])
    if params["action"] == "import":
        choice = params.get("player")
        if receipt["name"].lower().endswith(".hre") or choice not in compiled.candidates(receipt["name"]):
            raise ValueError("Select a compatible player.")
        if "player" not in choice:
            compiled.check_cartridge(receipt["name"], raw)
            player_runtime.install_player()
        result = {"game": compiled.import_game(host.registry(), receipt["name"], raw, choice)}
    elif not receipt["name"].lower().endswith(".hre"):
        raise ValueError("Select an engine or player package.")
    elif official_engines.identify(raw):
        item = official_engines.install(raw)
        result = {"added": item.release.id}
    else:
        extensions.install(raw)
        result = {}
    transfer.cancel(token)
    return result


def _download(params):
    key = params.get("id")
    item = official_engines.catalog().get(key) if isinstance(key, str) else None
    if not item or params.get("sha256") != item.archive or not item.row()["downloadable"]:
        raise ValueError("Refresh the engine catalog.")
    return transfer.github(item.url, item.archive, token=params.get("token"), expected_size=item.size)


def _handle(params):
    action = params.get("action")
    if action == "begin":
        return transfer.begin(params["name"], params["size"])
    if action == "append":
        return transfer.append(params["token"], params["offset"], params["data"])
    if action == "download":
        return _download(params)
    if action == "github" and extensions.development():
        return transfer.github(params["url"], params["sha256"], token=params.get("token"))
    if action == "cancel":
        transfer.cancel(params["token"])
        return {}
    if action == "review":
        return _review(params["token"])
    if action in ("install", "import"):
        return _accept(params)
    if action in ("remove", "activate"):
        engine_catalog.change(host.registry(), params["sha256"], remove=action == "remove")
    elif action == "select":
        engine_catalog.apply_selection(params["ids"])
    elif action == "player":
        player_runtime.install_player()
    elif action != "list":
        raise ValueError("Invalid engine request.")
    return {**engine_catalog.inventory(), "gb_player": player_runtime.runtime() is not None}


@rpc("engines")
def rpc_engines(ctx):
    def answer(params, **_kwargs):
        if ctx.profile_name != STUDIO_PROFILE:
            return {"ok": False, "code": "NOT_STUDIO", "error": "Open the hermretro profile."}
        try:
            return {**_handle(params if isinstance(params, dict) else {}), "ok": True}
        except ValueError as error:
            return {"ok": False, "code": "PACKAGE_INVALID", "error": str(error)[:240]}
        except (OSError, KeyError, TypeError, RecursionError):
            return {"ok": False, "code": "PACKAGE_FAILED", "error": "Could not complete the transfer. Try again."}

    return answer
