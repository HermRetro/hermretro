"""Stores what the page records of the Chromatic it shows (``backend/player/clips.py``). The page opens the camera, after
hermretro's own dialog; nothing here reaches a device, and no tool, skill or chat reaches this."""

from __future__ import annotations

import base64

from ...hermes import host
from ...hermes.declare import rpc
from ...library.gateway import answered_with_ctx, bad
from ...player import PlayerError, capture_root, clips
from .device_rpcs import HARDWARE_DISABLED, hardware_enabled

ACTIONS = ("prepare", "begin", "append", "finish")
MAX_PIECE = 1024 * 1024


@rpc("device_recording")
@answered_with_ctx
def rpc_device_recording(params: dict, ctx) -> dict:
    action = params.get("action")
    if action not in ACTIONS:
        return bad(f"action is one of {', '.join(ACTIONS)}.")
    enabled = hardware_enabled(ctx)
    if action == "prepare" and not enabled:
        return {"ok": True, "hardware_enabled": False}
    if action != "finish" and not enabled:
        return HARDWARE_DISABLED
    game, clip = params.get("id"), str(params.get("clip"))
    root = capture_root(game, host.game_root)
    if root is None:
        return bad("This game is not in the library any more.", "NO_GAME")
    try:
        if action == "prepare":
            return {"ok": True, "hardware_enabled": True, "instance": clips.instance(root, game)}
        expected = params.get("instance") or ""
        if action == "begin":
            clip = clips.begin(
                root, game, last30=params.get("last30") is True, mac=params.get("mac") is True, expected=expected
            )
            return {"ok": True, "clip": clip}
        if action == "finish":
            return {"ok": True, "path": clips.finish(root, game, clip)}
        piece = _piece(params.get("data"))
        at = params.get("at")
        if piece is None or type(at) is not int or at < 0:
            return bad("A piece is its place in the recording and up to 1 MiB in base64.")
        clips.append(root, game, clip, at, piece, expected=expected)
        return {"ok": True}
    except clips.ClipError as error:
        return bad(str(error), error.code)
    except PlayerError as error:
        return bad(str(error), "CHANGED")


def _piece(data) -> bytes | None:
    if not isinstance(data, str) or len(data) > (MAX_PIECE + 2) // 3 * 4:
        return None
    try:
        piece = base64.b64decode(data, validate=True)
        return piece if 0 < len(piece) <= MAX_PIECE else None
    except ValueError:
        return None
