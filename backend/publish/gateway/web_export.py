"""Build a single offline web page from the reviewed ROM and the verified local player."""

from __future__ import annotations

import base64
import hashlib
import html
import json
from pathlib import Path

from ...game import cartridge, game_card, layout
from ...system import paths
from ...toolchain import player_runtime
from . import package


PLAYER = paths.PLUGIN_ROOT / "player"


def _text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def _encode(data: bytes) -> str:
    return base64.b64encode(data).decode("ascii")


def _scripts(web: Path) -> tuple[str, str]:
    boot = f"""{_text(PLAYER / "offline.js")}
runHermRetroPlayer(function (Binjgb, fetch, localStorage) {{
{_text(web / "js/script.js")}
window.addEventListener("pagehide", () => {{
    if (vm.extRamUpdated) vm.updateExtRam();
}});
}});"""
    scripts = (_text(web / "js/binjgb.js"), boot)
    hashes = " ".join(f"'sha256-{_encode(hashlib.sha256(code.encode()).digest())}'" for code in scripts)
    return hashes, "\n".join(f"<script>{code}</script>" for code in scripts)


def render(rom: bytes, wasm: bytes, title: str, identity: str, license_text: str) -> bytes:
    """Only installed player code is executable. All game data stays in inert elements."""
    web = PLAYER / "web"
    index = _text(web / "index.html")
    canvas = index[index.index('<div id="game">') : index.index('<script src=')]
    config = json.loads(_text(web / "gbstudio.json"))
    controls = json.dumps(
        {
            "rom": "cartridge",
            "ramBytes": cartridge.ram_bytes(rom),
            "customControls": config["customControls"],
            "colorCorrection": config["colorCorrection"],
        },
        separators=(",", ":"),
    ).replace("<", r"\u003c")
    notices = [_text(web / "LICENSES" / name) for name in ("gb-studio-LICENSE.txt", "binjgb-LICENSE.txt")]
    if license_text:
        notices.append(license_text)
    licenses = html.escape("\n\n".join(notices))
    save_key = hashlib.sha256(identity.encode("utf-8")).hexdigest()
    hashes, scripts = _scripts(web)
    policy = (
        f"default-src 'none'; script-src {hashes} 'wasm-unsafe-eval'; "
        "style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'"
    )
    page = f"""<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{policy}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<style>{_text(web / "css/style.css")}</style>
</head>
<body>
{canvas}
<template id="licenses">{licenses}</template>
<script type="application/json" id="settings" data-cartridge="{save_key}">{controls}</script>
<script type="application/octet-stream" id="cartridge">{_encode(rom)}</script>
<script type="application/octet-stream" id="emulator">{_encode(wasm)}</script>
{scripts}
</body>
</html>
"""
    return page.encode("utf-8")


def stage(root: Path, copy: Path, ready: dict) -> None:
    """Turn only a successful game-only review into a single portable index.html."""
    files = {row["path"]: row for row in ready["manifest"]}
    ready["manifest"] = []
    if ready["problems"]:
        return
    runtime = player_runtime.runtime()
    if runtime is None:
        ready["problems"].append(package.finding("NO_PLAYER", "", "Run setup to install the verified web player."))
        return
    name = ready["rom"]
    card = game_card.load(copy)
    title = str(card.get("title") or "Game")
    identity = layout.game_identity(root, bounded=True) or files[name]["sha256"]
    license_text = (copy / "LICENSE").read_text(encoding="utf-8", errors="replace") if "LICENSE" in files else ""
    page = render((copy / name).read_bytes(), runtime, title, identity, license_text)
    with (copy / "index.html").open("xb") as stream:
        stream.write(page)
    ready["manifest"] = package.manifest(copy, ["index.html"])
