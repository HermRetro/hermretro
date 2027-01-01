"""A standalone browser game made from the checked cartridge and HermRetro's bundled player."""

from __future__ import annotations

import base64
import hashlib
import html
import json
from pathlib import Path

from ...game import cartridge, direct_play, layout
from ...system import paths
from ...toolchain import player_runtime
from . import package


PLAYER = paths.PLUGIN_ROOT / "player"
WEB = PLAYER / "web"


def _text(name: str) -> str:
    return (WEB / name).read_text(encoding="utf-8")


def _script() -> str:
    # The runtime's serial callback needs the player's emulator in its scope.
    # Keep game-controlled data outside this single, hash-pinned script.
    return f"""{(PLAYER / "offline.js").read_text(encoding="utf-8")}
runHermRetroPlayer(function (fetch, localStorage, runtime) {{
    "use strict"
{_text("js/binjgb.js")}
    Binjgb = Binjgb.bind(null, {{ wasmBinary: runtime }})
{_text("js/script.js")}
window.addEventListener("pagehide", () => {{
    if (vm.extRamUpdated) vm.updateExtRam();
}});
}});"""


def write(
    target: Path,
    rom: Path,
    runtime: bytes,
    title: str,
    identity: str,
    license_text: str,
    *,
    direct=None,
    checkpoint=None,
):
    index = _text("index.html")
    controls = index.split("<body>", 1)[1].split("<script", 1)[0]
    config = json.loads(_text("gbstudio.json"))
    config.pop("project", None)
    background = ""
    if direct:
        for key in ("customControls", "colorCorrection"):
            config[key] = direct["config"][key]
        if direct["background"]:
            background = "body {background:#" + direct["background"] + "}"
    config["rom"] = "game" + rom.suffix
    with rom.open("rb") as source:
        config["ramBytes"] = cartridge.ram_bytes(source.read(512))
    settings = json.dumps(config).replace("<", r"\u003c")
    notices = [_text(f"LICENSES/{name}-LICENSE.txt") for name in ("gb-studio", "binjgb")]
    if license_text:
        notices.append(license_text)
    licenses = html.escape("\n\n".join(notices))
    save_key = hashlib.sha256(identity.encode("utf-8")).hexdigest()
    script = _script()
    digest = base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
    policy = (
        f"default-src 'none'; script-src 'sha256-{digest}' 'wasm-unsafe-eval'; "
        "style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'"
    )
    head = f"""<!doctype html>
<html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{policy}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title>
<style>{_text("css/style.css")}{background}</style></head>
<body>{controls}
<template id="licenses">{licenses}</template>
<script type="application/json" id="settings" data-cartridge="{save_key}">{settings}</script>
<script type="application/octet-stream" id="runtime">{base64.b64encode(runtime).decode()}</script>
<script type="application/octet-stream" id="cartridge">"""
    with target.open("xb") as output, rom.open("rb") as source:
        output.write(head.encode())
        # Multiples of three leave no base64 padding between chunks.
        while block := source.read(96 * 1024):
            if checkpoint:
                checkpoint()
            output.write(base64.b64encode(block))
        output.write(f"</script>\n<script>{script}</script></body></html>\n".encode())


def prepare(root: Path, build, copy: Path, output: Path, ready: dict, title: str, checkpoint=None):
    # The game card and README are outside the standalone player. Keep all blockers,
    # licence and privacy findings, but omit editorial warnings about excluded files.
    ready["warnings"] = [item for item in ready["warnings"] if item["code"] not in ("CARD", "README_LINK")]
    original = ready["manifest"]
    ready["manifest"] = []
    if ready["problems"] or not ready["rom"]:
        return
    runtime = player_runtime.runtime()
    if not runtime:
        ready["problems"].append(package.finding("NO_PLAYER", "", "Check the emulator in Setup and try again."))
        return
    sha = next(item["sha256"] for item in original if item["path"] == ready["rom"])
    if checkpoint:
        checkpoint()
    direct = direct_play.current(root, build, verify_sources=True)
    if direct and direct["romSha256"] != sha:
        direct = None
    output.mkdir()
    identity = layout.game_identity(root, bounded=True) or sha
    license_text = ""
    if any(item["path"] == "LICENSE" for item in original):
        license_text = (copy / "LICENSE").read_text(encoding="utf-8", errors="replace")
    write(
        output / "index.html",
        copy / ready["rom"],
        runtime,
        title,
        identity,
        license_text,
        direct=direct,
        checkpoint=checkpoint,
    )
    ready["manifest"] = package.manifest(output, ["index.html"], checkpoint)
