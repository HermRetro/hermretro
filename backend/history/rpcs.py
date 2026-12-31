from __future__ import annotations

from pathlib import Path

from .. import game, player
from ..hermes import host
from ..hermes.declare import rpc
from . import previews, review, snapshots
from .build_refs import confirm_build_calls

logger = host.logger


def _snapshots_dir() -> Path:
    return host.data_dir() / "snapshots"


@rpc("builds")
def rpc_builds(ctx):
    def builds(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            library_id = str(params.get("game") or "")
            root = host.game_root(library_id)
            if root is None:
                return {"ok": False, "code": "NO_GAME", "error": "Only a game in your library has builds."}
            identity = game.layout.game_identity(root)
            ref = params.get("checkRef")
            if isinstance(ref, str) and ref:
                return previews.status(_snapshots_dir() / library_id, root, library_id, identity, ref)
            stored = params.get("stored")
            bound = host.bound_game(stored, None) if isinstance(stored, str) and stored else None
            if not bound or bound["id"] != library_id or bound["session"]["storedId"] != stored:
                stored = None
            listed = snapshots.list_snapshots(_snapshots_dir(), library_id, stored=stored, identity=identity)
            if stored:
                confirm_build_calls(host.profile_home() / "state.db", stored, listed)
            if listed:
                if not params.get("evidenceOnly"):
                    previews.attach(_snapshots_dir() / library_id, root, listed)
                return {"ok": True, "builds": listed, "canReview": True}
            return {"ok": True, "builds": []}
        except Exception as error:
            logger.exception("hermretro builds failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return builds


@rpc("build_restore")
def rpc_build_restore(ctx):
    def build_restore(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            library_id = str(params.get("game") or "")
            root = host.game_root(library_id)
            if root is None:
                return {"ok": False, "code": "NO_GAME", "error": "Only a game in your library can be restored."}
            identifier = str(params.get("id") or "")
            if not game.ownership.chat_allowed(root):
                return {"ok": False, "code": "NO_SOURCE", "error": "This game has no source to restore."}
            with game.game_card.folder_lock(root):  # never while an installed game's update replaces its files
                restored = snapshots.restore(
                    _snapshots_dir(),
                    library_id,
                    root,
                    identifier,
                    build_ref=params.get("buildRef"),
                    build_at=params.get("buildAt"),
                    review=params.get("review"),
                    identity=game.layout.game_identity(root),
                )
            if restored.get("problems"):
                return {"ok": False, "code": "PARTIAL", "error": "Some files could not be restored.", **restored}
            return {"ok": True, **restored}
        except snapshots.SnapshotError as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro build_restore failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return build_restore


@rpc("build_review")
def rpc_build_review(ctx):
    def build_review(params, **_kwargs):
        params = params if isinstance(params, dict) else {}
        library_id = str(params.get("game") or "")
        root = host.game_root(library_id)
        if root is None or not game.ownership.chat_allowed(root):
            return {"ok": False, "code": "NO_SOURCE", "error": "No game files to restore."}
        try:
            with game.game_card.folder_lock(root):
                if root.resolve(strict=True) != root.absolute():
                    raise OSError("The game moved.")
                return review.compare(
                    _snapshots_dir() / library_id, library_id, root, str(params.get("id") or ""), params.get("buildRef")
                )
        except snapshots.SnapshotError as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except (OSError, RuntimeError):
            return {"ok": False, "code": "UNAVAILABLE", "error": "Could not check the game files."}

    return build_review


@rpc("build_preview")
def rpc_build_preview(ctx):
    def build_preview(params, **_kwargs):
        params = params if isinstance(params, dict) else {}
        if "release" in params:
            handle = params["release"]
            if isinstance(handle, str) and handle.isascii() and len(handle) == 32:
                player.release_preview(handle)
            return {"ok": True}
        library_id = str(params.get("game") or "")
        root = host.game_root(library_id)
        if root is None or not game.ownership.chat_allowed(root):
            return {"ok": False, "code": "NO_GAME", "error": "Game unavailable."}
        try:
            with game.game_card.folder_lock(root):
                if root.resolve(strict=True) != root.absolute():
                    raise OSError("The game moved.")
                data = previews.load(
                    _snapshots_dir() / library_id,
                    library_id,
                    game.layout.game_identity(root),
                    str(params.get("id") or ""),
                    str(params.get("buildRef") or ""),
                )
            if data and (info := game.cartridge.check_bytes(data))["ok"]:
                return {"ok": True, **player.guest_url(data, info["colour"], info["title"], preview=True)}
        except (OSError, RuntimeError, player.PlayerError):
            logger.warning("hermretro: could not open the saved build", exc_info=True)
        return {"ok": False, "code": "UNAVAILABLE", "error": "Preview unavailable."}

    return build_preview
