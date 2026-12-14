"""The backend features, in registration order: one line each.

The plugin's ``__init__.register`` collects what each feature declares (rpcs.py, tools.py, hooks.py,
prompt.py; see backend/hermes/declare.py) in this order, and events (backend/system/events.py) load each
feature's listeners.py in this order. A feature the broker loads keeps them in its ``gateway/``. Adding a
feature: make ``backend/<name>/`` (front door ``__init__.py`` with ``__all__`` and ``EVENTS``, README.md) and
add its line here.
"""

import os
from pathlib import Path

FEATURES = [
    "hermes",  # the engine tools, approval and subagent hooks, skills and the prompt section
    "toolchain",  # stdlib-only toolchain provisioning, prepared copies, install recovery, first-run store
    "setup",  # the Setup page: removal, the studio profile, ModRetro's CLI, factory reset
    "game",  # one game on disk: its project, card, layout, releases, playback and saves
    "library",  # games, the Build binding, the game tools, game workers and Delete
    "install",  # installing a game from a link or a file, updates, going back and Keep both
    "build",  # the Build page's plan, playtests and build reports
    "publish",  # publishing a game to GitHub or a folder
    "contributions",  # contributing to a downloaded game
    "device",  # putting a game on the Chromatic from the Games page
    "assets",  # game images: kept versions, the asset viewer
    "history",  # build snapshots and restoring them
    "runs",  # isolated benchmark storage and chat policy
    "benchmark",  # the Benchmark page (behind its flag): saved prompts, the remembered setup and the batches
    "player",  # the loopback player server, captures and skins
    "broker",  # the broker process (no declarations; used through its front door)
]


FIRST = (("rpcs.py",), ("gateway", "rpcs.py"))


def declarations(feature: Path) -> Path:
    gateway = feature / "gateway"
    return gateway if gateway.is_dir() else feature


def rpc_files(feature: Path) -> list[Path]:
    """The same ordered inputs for gateway registration and page generation."""
    found = []
    for folder, folders, names in os.walk(feature):
        folders[:] = [name for name in folders if name != "__pycache__"]
        found += [Path(folder, name) for name in names if name == "rpcs.py" or name.endswith("_rpcs.py")]
    return sorted(found, key=lambda path: (path.relative_to(feature).parts not in FIRST, path))
