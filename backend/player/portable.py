"""Only the trusted frame talks to Desktop. Extension code and game bytes go to a dedicated worker."""

from __future__ import annotations

import base64
import json
import secrets

from ..game import portable_build
from ..system import extensions, paths
from .frame import PlayerError, STALE_PLAYER

ROOT = paths.PLUGIN_ROOT / "player/portable"


def response(server, identifier, title, build: portable_build.Playback):
    return {
        "ok": True,
        "url": server.base(identifier) + f"portable-{build.identity}/index.html",
        "title": title,
        "buildId": build.identity,
        "romSha256": build.sha,
        "player": build.player.identity.pin(),
    }


def _encoded(data: bytes) -> str:
    return base64.b64encode(data).decode("ascii")


def document(build: portable_build.Playback) -> tuple[bytes, str]:
    player = build.player
    files = extensions.payload(player.identity.sha256)
    nonce = secrets.token_hex(16)
    policy = (
        f"default-src 'none'; script-src 'nonce-{nonce}' 'wasm-unsafe-eval'; style-src 'nonce-{nonce}'; "
        "worker-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; sandbox allow-scripts"
    )
    config = json.dumps(
        {
            "game": _encoded(build.data),
            "module": _encoded(files["player.mjs"]),
            "wasm": _encoded(files.get("player.wasm", b"")),
            "runner": _encoded((ROOT / "worker.mjs").read_bytes()),
            "fps": player.fps,
            "controls": dict(player.controls),
            "audio": player.audio,
            "saveBytes": player.save_bytes,
            "slot": player.identity.sha256,
        }
    )
    frame = (ROOT / "frame.js").read_text(encoding="utf-8")
    html = f"""<!doctype html><meta charset="utf-8">
<style nonce="{nonce}">
body {{margin:0;background:#111;display:grid;place-items:center;height:100vh;overflow:hidden}}
canvas {{width:100vw;height:100vh;object-fit:contain;image-rendering:pixelated}}
output {{position:absolute;background:#111;color:white;padding:1rem;font:16px system-ui}}
</style>
<canvas width="{player.width}" height="{player.height}"></canvas>
<output hidden>Player failed</output>
<script type="application/json" id="package">{config}</script>
<script nonce="{nonce}">{frame}</script>"""
    return html.encode(), policy


def serve(handler, server, identifier, root, relative):
    build = portable_build.playback(root, server.resolve_build(identifier))
    if not build or relative != f"portable-{build.identity}/index.html":
        raise PlayerError(STALE_PLAYER)
    try:
        body, policy = document(build)
    except (OSError, ValueError) as exc:
        raise PlayerError("Repair the installed player.") from exc
    handler._headers(200, "text/html; charset=utf-8", len(body), extra={"Content-Security-Policy": policy})
    if handler.command != "HEAD":
        handler.wfile.write(body)
