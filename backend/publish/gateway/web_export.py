"""A standalone browser game made from the checked cartridge and HermRetro's bundled player."""

from __future__ import annotations

import base64
import html
import json
from pathlib import Path

from ...game import direct_play
from ...system import paths
from ...toolchain import player_runtime
from . import package

# Supply only the two reads the GB Studio player makes. file: URLs cannot fetch
# adjacent files reliably. No server, project scripts, Desktop shim or remote URLs.
_BOOT = """
(() => {
  const bytes = id => {
    const node = document.getElementById(id)
    const encoded = node.textContent
    node.remove()
    if (Uint8Array.fromBase64) return Uint8Array.fromBase64(encoded)
    const raw = atob(encoded)
    const data = new Uint8Array(raw.length)
    for (let i = 0; i < raw.length; i++) data[i] = raw.charCodeAt(i)
    return data
  }
  const key = 'hermretro:' + document.body.dataset.build
  const storage = {
    getItem() {
      try {
        const text = window.localStorage.getItem(key)
        if (!text || text.length > 524289) return null
        const data = JSON.parse(text)
        if (Array.isArray(data) && data.length <= 131072 &&
            data.every(byte => Number.isInteger(byte) && byte >= 0 && byte <= 255)) return text
      } catch {}
      return null
    },
    setItem(_, value) {
      try { window.localStorage.setItem(key, value) } catch {}
    }
  }
  const read = async path => {
    if (path === 'gbstudio.json') return { json: () => config }
    if (path === config.rom) return { arrayBuffer: () => bytes('cartridge').buffer }
    throw new Error('Unknown player asset')
  }
"""


def _write(target: Path, rom: Path, sha: str, title: str, runtime: bytes, checkpoint, direct):
    web = paths.PLUGIN_ROOT / "player/web"

    def text(name):
        return (web / name).read_text(encoding="utf-8")

    # Use the exact controls and player template shipped with the plugin.
    controls = text("index.html").split("<body>", 1)[1].split("<script", 1)[0]
    config = json.loads(text("gbstudio.json"))
    config.pop("project", None)
    # A direct player receipt holds the keyboard map and colours used by Studio.
    # Keep project metadata, paths and scripts out of the standalone page.
    background = ""
    if direct:
        for key in ("customControls", "colorCorrection"):
            config[key] = direct["config"][key]
        if direct["background"]:
            background = "body {background:#" + direct["background"] + "}"
    config["rom"] = "game" + rom.suffix
    settings = json.dumps(config).replace("<", "\\u003c")
    notices = "\n".join(text(f"LICENSES/{name}-LICENSE.txt") for name in ("gb-studio", "binjgb"))
    head = f"""<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title>
<style>{text("css/style.css")}{background}</style></head>
<body data-build="{sha}">{controls}
<template id="licenses">{html.escape(notices)}</template>
<script type="application/octet-stream" id="runtime">{base64.b64encode(runtime).decode()}</script>
<script type="application/octet-stream" id="cartridge">"""
    # The runtime's serial callback calls emulator.serialCallback in the player's scope.
    # Keep both scripts together and pass the verified bytes to the existing factory.
    tail = f"""</script>
<script>{_BOOT}
  const config = {settings}
  ;(function (fetch, localStorage) {{
    "use strict"
{text("js/binjgb.js")}
    Binjgb = Binjgb.bind(null, {{ wasmBinary: bytes('runtime') }})
{text("js/script.js")}
  }})(read, storage)
}})()
</script></body></html>
"""
    with target.open("xb") as output, rom.open("rb") as source:
        output.write(head.encode())
        # Multiples of three leave no base64 padding between chunks.
        while block := source.read(96 * 1024):
            if checkpoint:
                checkpoint()
            output.write(base64.b64encode(block))
        output.write(tail.encode())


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
    _write(output / "index.html", copy / ready["rom"], sha, title, runtime, checkpoint, direct)
    ready["manifest"] = package.manifest(output, ["index.html"], checkpoint)
