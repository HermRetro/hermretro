"""Publish a reproducible native game in the explicit conversion workspace."""

import json
import re
from hashlib import sha256
from pathlib import Path

from .contract import LOCK
from .ownership import BAKED, Units

INDEX = BAKED / "index.json"
PREVIEW = Path("assets/preview.png")


def digest(path):
    return sha256(path.read_bytes()).hexdigest()


def sources():
    for path in sorted(Path("assets").rglob("*")):
        if path == PREVIEW or any(p.startswith(".") or p == "__pycache__" for p in path.parts):
            continue
        if path.is_file() and not path.name.endswith((".bak", ".new")):
            yield path


def encoded(data):
    return (json.dumps(data, sort_keys=True, indent=2) + "\n").encode()


def write(path, data):
    if path.is_symlink():
        raise ValueError(f"Refusing linked file {path}")
    if not path.exists() or path.read_bytes() != data:
        path.write_bytes(data)


def validate_lock(plan, upgrade, expected):
    current = plan.lock()
    if expected and (not LOCK.is_file() or digest(LOCK) != expected):
        raise ValueError("Restore the plugin lock from the last conversion. It is missing or edited.")
    if not LOCK.exists():
        return current
    old = json.loads(LOCK.read_text())
    if (
        not isinstance(old, dict)
        or type(old.get("api")) is not int
        or old.get("api") != current["api"]
        or not isinstance(old.get("plugins"), dict)
        or not all(
            isinstance(row, dict) and re.fullmatch("[a-f0-9]{64}", str(row.get("sha256", "")))
            for row in old["plugins"].values()
        )
    ):
        raise ValueError("Unsupported plugin lock format. Restore the previous project copy.")
    for name, info in current["plugins"].items():
        prior = old["plugins"].get(name)
        if prior and prior["sha256"] != info["sha256"] and name not in upgrade:
            raise ValueError(
                f"{name} changed since the last conversion. Review the source, then "
                f"accept it once with project_script args ['accept', '{name}']."
            )
    return current


def publish(files, art, plan, game, checks, profile, upgrade, reference, own):
    if BAKED.is_symlink() or INDEX.is_symlink() or LOCK.is_symlink():
        raise ValueError("Keep the conversion index and plugin lock in ordinary files")
    index = json.loads(INDEX.read_text()) if INDEX.is_file() else {"outputs": {}, "inputs": {}}
    if not isinstance(index, dict) or not all(isinstance(index.get(k), dict) for k in ("inputs", "outputs")):
        raise ValueError("Restore the previous conversion index before converting")
    lock = validate_lock(plan, upgrade, index["inputs"].get(str(LOCK)))
    units = Units(index, files, own)
    preview = art.png()
    BAKED.mkdir(parents=True, exist_ok=True)
    for path, data in units.changed.items():
        write(path, data)
    for path in units.retired:
        path.unlink()
    write(LOCK, encoded(lock))
    write(PREVIEW, preview)
    index = dict(
        inputs={str(p): digest(p) for p in sources()},
        outputs=units.outputs,
        preview=digest(PREVIEW),
        spritePoses=art.labels(),
        game=game,
        checks=checks,
        profile=profile,
        version=3,
        **reference,
    )
    if units.baselines:
        index["nativeUnits"] = units.baselines
        game["native"] = True
        game["detached"] = len(units.baselines) == len(files)
    write(INDEX, encoded(index))
    art.cache.publish()
