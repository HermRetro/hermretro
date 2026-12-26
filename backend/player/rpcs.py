"""Hermes Desktop RPCs for the loopback browser player, device skins, and captures."""

from __future__ import annotations

from ..toolchain import player_runtime
from .. import game
from ..hermes import host
from ..hermes.declare import rpc
from . import captures as player_captures
from . import clips, frame, server as player_server, skins

logger = host.logger

MAX_IMAGE = 4 * 1024 * 1024


def _skins() -> dict:
    """The device skins for the page's player menu, and the one a player starts in."""
    return {"skins": skins.page_skins(), "skin": skins.default_skin()}


@rpc("skins_folder")
def rpc_skins_folder(ctx):
    def skins_folder(params, **_kwargs):
        try:
            return {"ok": True, "path": str(skins.user_skins_dir())}
        except OSError as error:
            return {"ok": False, "code": "UNAVAILABLE", "error": str(error)}

    return skins_folder


@rpc("player")
def rpc_player(ctx):
    """Open ModRetro's real player for one game, served from this process's loopback server. Without
    an id (or with ``demo``) it opens the built-in demo cartridge, which needs no project."""

    def player(params, **_kwargs):
        try:
            identifier = str((params or {}).get("id") or "") or frame.DEMO_ID
            if frame.is_demo(identifier):
                if not player_runtime.prepare_demo():
                    if (params or {}).get("preparing"):
                        return {"ok": True, "pending": True}
                    raise frame.PlayerError("The demo is unavailable. Check setup.")
                build = frame.demo_build()
                srv = player_server.get_server(host.game_root)
                return {
                    "ok": True,
                    "url": srv.url(identifier),
                    "romSha256": build["romSha256"],
                    "title": frame.DEMO["title"],
                    "demo": True,
                    **_skins(),
                }
            root = host.game_root(identifier)
            if root is None:
                return {"ok": False, "error": "Unknown game."}
            title = game.project.project_title(root)
            entry = host.registry().get(identifier) or {}
            direct = game.direct_play.playable(root, entry.get("lastBuild"))
            if direct is None and not game.play.plays_in_shell(root) and not game.project.has_web_export(root):
                return {
                    "ok": False,
                    "title": title,
                    "error": f"{title} has no playable build yet. Ask Hermes in its chat to build the game, "
                    "then press Play again.",
                }
            try:
                build = frame.game_build(root, direct)
            except frame.PlayerError as error:
                return {"ok": False, "title": title, "error": str(error)}
            srv = player_server.get_server(host.game_root)
            return {
                "ok": True,
                "url": srv.direct_url(identifier, direct)
                if direct is not None
                else srv.url(identifier, build["romSha256"] if build.get("shell") else None),
                "romSha256": build["romSha256"],
                **({"buildId": direct["identity"], "builtAt": int(direct["builtAt"])} if direct is not None else {}),
                "title": title,
                **_skins(),
            }
        except frame.PlayerError as error:
            return {"ok": False, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro player failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return player


@rpc("captures")
def rpc_captures(ctx):
    def captures(params, **_kwargs):
        try:
            identifier = str((params or {}).get("id") or "")
            root = player_captures.capture_root(identifier, host.game_root)
            if root is None:
                return {"ok": False, "error": "Unknown game.", "captures": []}
            srv = player_server.get_server(host.game_root)
            epoch = player_captures.pauses()
            instance = clips.instance(root, identifier)
            clips.recover(root, identifier)
            found = player_captures.list_captures(root, identifier)
            return {
                "ok": True,
                "instance": instance,
                "epoch": epoch.hex(),
                "captures": [
                    {
                        "path": c["path"],
                        "kind": c["kind"],
                        "createdAt": c["createdAt"],
                        "url": srv.capture_url(identifier, c["id"]),
                    }
                    for c in found
                ],
            }
        except Exception as error:
            logger.exception("hermretro captures failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}", "captures": []}

    return captures


@rpc("capture_image")
def rpc_capture_image(ctx):
    """Save a game-screen image under the project's captures folder: a frame for the chat (Ask Hermes / annotate), whose
    text can name a file the agent opens itself, the user's own ``screenshot`` of the Chromatic, or a ``gif`` made of a
    recording."""

    def capture_image(params, **_kwargs):
        try:
            params = params or {}
            identifier = str(params.get("id") or "")
            root = player_captures.capture_root(identifier, host.game_root)
            if root is None:
                return {"ok": False, "error": "Unknown game."}
            asked = player_captures.pauses()
            if "gif" in params:
                # The page may have been encoding a recording that a reset has since removed.
                if params.get("epoch") != asked.hex():
                    raise frame.PlayerError("The captures were reset before the GIF was ready.")
                kind, mime = "animation", "image/gif"
                image = game.thumbnails.decode_gif(params["gif"], MAX_IMAGE)
            else:
                kind, mime = "screenshot" if params.get("kind") == "screenshot" else "annotation", "image/png"
                image = game.thumbnails.decode_png(params.get("png"), MAX_IMAGE)
            instance = (params.get("instance") or "") if kind != "annotation" or "instance" in params else None
            receipt = player_captures.save_capture(root, identifier, kind, image, mime, None, asked, instance=instance)
            return {"ok": True, "path": receipt["path"]}
        except (ValueError, frame.PlayerError) as error:
            return {"ok": False, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro capture_image failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return capture_image
