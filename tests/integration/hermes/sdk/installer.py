"""First creation only, for a disposable default profile. No live-profile repair."""

import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from hermes_sdk import Plugin

from .page import page
from .safe_io import rename_unoccupied

plugin = Plugin()
plugin.include(page)
PACKAGE = Path(__file__).resolve().parent


def cli(home, *args):
    # Only the test runtime and its empty home. Never inherit gateway or provider settings.
    env = {
        "HOME": str(Path.home()),
        "PATH": os.environ["PATH"],
        "HERMES_HOME": str(home),
        "HERMES_GATEWAY_PROFILE_PIN": "1",
        "HERMES_DISABLE_LAZY_INSTALLS": "1",
    }
    result = subprocess.run(
        [sys.executable, "-I", "-m", "hermes_cli.main", *args],
        env=env,
        cwd=home,
        stdin=subprocess.DEVNULL,
        capture_output=True,
        text=True,
        timeout=30,
        check=True,
    )
    return result.stdout


def prepare(staging, target):
    shutil.copyfile(PACKAGE / "SOUL.md", staging / "SOUL.md")
    (staging / "workspace").mkdir()
    cli(staging, "skills", "opt-out")
    if not (staging / ".no-bundled-skills").is_file() or any((staging / "skills").iterdir()):
        raise RuntimeError("Studio skills were not isolated")
    defaults = json.loads((PACKAGE / "defaults.json").read_text())
    defaults["terminal.cwd"] = str(target / "workspace")
    for key, value in defaults.items():
        cli(staging, "config", "set", key, value if isinstance(value, str) else json.dumps(value))
        saved = json.loads(cli(staging, "config", "get", key, "--json"))
        if isinstance(value, list) and isinstance(saved, str):
            saved = json.loads(saved)
        if saved != value or type(saved) is not type(value):
            raise RuntimeError(f"Studio setting did not persist: {key}")
    (staging / "plugins").mkdir(exist_ok=True)
    (staging / "plugins/hermretro").symlink_to(PACKAGE / "studio", target_is_directory=True)


@plugin.rpc("studio_profile")
def create(ctx, params):
    root = ctx.services.profile_home
    if ctx.services.profile != "default" or root != Path.home() / ".hermes" or not (root / ".sdk-test").is_file():
        raise RuntimeError("Expected a disposable default profile")
    target = root / "profiles/hermretro"
    target.parent.mkdir(exist_ok=True)
    directory = os.open(target.parent, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        if target.exists() or target.is_symlink():
            return {"ok": False, "code": "OCCUPIED"}
        with tempfile.TemporaryDirectory(dir=target.parent, prefix=".sdk-") as tmp:
            staging = Path(tmp)
            try:
                prepare(staging, target)
            except FileNotFoundError as error:
                return {"ok": False, "code": "MISSING", "file": Path(error.filename).name}
            rename_unoccupied(staging.name, target.name, source_dir=directory, target_dir=directory)
    finally:
        os.close(directory)
    return {"ok": True}
