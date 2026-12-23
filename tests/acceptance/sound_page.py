"""The sound page's script and events, in a ROM that another check builds."""

import re
import subprocess
import sys
from pathlib import Path

PAGE = Path(__file__).resolve().parents[2] / "skills/game-planning/references/gb-studio-sound.md"
SCRIPT = re.search(r"```python\n(.*?)```", PAGE.read_text(), re.S)[1]
EVENTS = re.search(r"```\n(\.globl.*?)\n```", PAGE.read_text(), re.S)[1]


def write(root: Path, engine: str) -> dict:
    """The page's songs and effects in this project's plugin, and the scene event that plays its first ones."""
    script = SCRIPT.replace("plugins/mygame/engine", engine)
    subprocess.run([sys.executable, "-c", script], cwd=root, check=True, timeout=60)
    return {"command": "EVENT_GBVM_SCRIPT", "args": {"script": EVENTS, "references": []}}


def check(suite, played: dict, built: dict):
    active = [channel["channel"] for channel in played.get("channels", []) if channel.get("active")]
    suite.check(
        "C10",
        "The sound page's script builds as the page gives it, and a scene's event plays its song on the lead, bass and "
        "drum channels through GB Studio's own player",
        built.get("success") is True and {"pulse2", "wave", "noise"} <= set(active),
        active=active,
        diagnostics=built.get("diagnostics", [])[:5],
    )
