"""Write an editable SDK example. Keep generated work outside the installed plugin files."""

import json
from pathlib import Path
import re
import shutil

from backend.system import extensions, paths

TEMPLATE = paths.PLUGIN_ROOT / "sdk/templates/arcade"


def _level_player(digest: str):
    for pin, player in extensions.installed().players.items():
        if pin.sha256 == digest:
            for target in player.formats:
                if (target.artifact, target.suffix) == ("level", ".level"):
                    return target.platform, pin.pin()
    raise ValueError("Choose the digest of an installed .level player from engine list.")


def scaffold(workspace: Path, name: str, *, player_only=False, use_player=None) -> Path:
    if name in {"gbstudio", "gbdk", "playback"}:
        raise ValueError("Choose a project name that is not reserved by the studio.")
    if not re.fullmatch(r"[a-z][a-z0-9-]{0,39}", name):
        raise ValueError("Choose a lowercase project name with letters, numbers and hyphens.")
    folder = workspace / name
    if folder.exists():
        raise ValueError(f"Already exists: {folder}")
    platform, player = _level_player(use_player) if use_player else (f"local.{name}", "bundled")
    folder.mkdir(parents=True)
    if not player_only:
        spec = json.loads((TEMPLATE / "engine.json").read_text())
        spec.update(name=name.replace("-", " ").title(), id=f"local.{name}", project=name)
        spec["targets"][0].update(platform=platform, player=player)
        _write(folder, "engine", spec)
    if not use_player:
        spec = json.loads((TEMPLATE / "player.json").read_text())
        spec.update(name=name.replace("-", " ").title() + " Player", id=f"local.{name}-player")
        spec["formats"][0].update(platform=platform)
        _write(folder, "player", spec)
    return folder


def _write(folder, kind, spec):
    shutil.copytree(TEMPLATE / kind, folder / kind)
    (folder / f"{kind}.json").write_text(json.dumps(spec, indent=2) + "\n")
