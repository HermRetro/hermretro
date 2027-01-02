"""Create playback-only library entries from explicitly selected file and player pairs."""

import hashlib
from pathlib import Path
import tempfile
import time
import uuid

from ..system import extensions, paths
from . import cartridge, game_card, layout, play, portable_build, project

__all__ = ["candidates", "check_cartridge", "import_game"]


def candidates(name: str) -> list[dict]:
    suffix = Path(name).suffix.lower()
    rows = []
    if suffix in {".gb", ".gbc"}:
        rows.append({"name": "Game Boy Color" if suffix == ".gbc" else "Game Boy", "suffix": suffix})
    for pin, player in extensions.installed().players.items():
        for target in player.formats:
            if target.suffix == suffix:
                rows.append(
                    {
                        "name": player.name,
                        "player": pin.pin(),
                        "platform": target.platform,
                        "type": target.artifact,
                        "suffix": suffix,
                    }
                )
    if not rows:
        raise ValueError("Install a compatible player first.")
    return rows


def check_cartridge(name: str, data: bytes) -> None:
    info = cartridge.check_bytes(data)
    problems = info["problems"] + cartridge.check_name(info, name.lower())
    if problems:
        raise ValueError(problems[0]["message"])


def import_game(registry, name: str, data: bytes, choice: dict) -> str:
    if not data or choice not in candidates(name):
        raise ValueError("Select a compatible player.")
    suffix = choice["suffix"]
    digest = hashlib.sha256(data).hexdigest()
    build = {"ok": True, "t": time.time(), "sha256": digest, "sizeBytes": len(data)}
    portable = "player" in choice
    if portable:
        extensions.payload(choice["player"]["sha256"])
    else:
        check_cartridge(name, data)
    folder = paths.games_dir(create=True).resolve()
    destination = folder / ("import-" + uuid.uuid4().hex)
    with tempfile.TemporaryDirectory(dir=folder) as work:
        stage = Path(work) / "game"
        relative = ("data/game" if portable else project.ROM_STEM) + suffix
        (stage / relative).parent.mkdir(parents=True)
        (stage / relative).write_bytes(data)
        game_card.scaffold(stage, Path(name).stem)
        game_card.set_fields(stage, {"kind": "playback"})
        record = {"path": relative, "sha256": digest}
        if portable:
            record.update({key: choice[key] for key in ("platform", "type", "player")}, sizeBytes=len(data))
            build["artifacts"] = [record]
            if not portable_build.playback(stage, build):
                raise ValueError("Player verification failed.")
            layout.write_state(stage, "player.json", record)
        else:
            play.keep_rom(stage, record)
        stage.rename(destination)
        try:
            registry.upsert(str(destination), build=build)
        except Exception:
            destination.rename(stage)
            raise
    return project.game_id(destination)
