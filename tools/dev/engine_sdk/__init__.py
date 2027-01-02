"""Author, verify and install local engine and player packages."""

from __future__ import annotations

import os
from pathlib import Path
import subprocess
import tempfile

from backend.system import extensions, paths, safe_io, official_engines
from .starter import scaffold

WORKSPACE = paths.PLUGIN_ROOT / "engines"


def register(commands):
    parser = commands.add_parser("engine", help="local engine and player development")
    verbs = parser.add_subparsers(dest="verb", required=True)
    create = verbs.add_parser("create")
    create.add_argument("name")
    create.add_argument("--workspace", type=Path, default=WORKSPACE)
    shape = create.add_mutually_exclusive_group()
    shape.add_argument("--player-only", action="store_true")
    shape.add_argument("--use-player", metavar="SHA256", help="reference an installed level player")
    for action in ("validate", "package", "install", "test"):
        command = verbs.add_parser(action)
        command.add_argument("source", type=Path)
        if action == "package":
            command.add_argument("--output", type=Path)
        if action == "test":
            command.add_argument("--browser", action="store_true")
            command.add_argument("--upgrade", type=Path, help="test a second release and reopen the first game")
    verbs.add_parser("list")
    for verb in verbs.choices.values():
        verb.add_argument("--home", type=Path, help="HermRetro data directory for local packages")
    parser.set_defaults(run=run)


def _source(path):
    # A starter named "player" or "sdk" must resolve to the directory create just wrote.
    if path.parent == Path(".") and ((WORKSPACE / path).is_dir() or not path.exists()):
        path = WORKSPACE / path
    if path.is_dir():
        return path, extensions.from_folder(path).encode()
    return path, safe_io.read_nofollow(path, max_bytes=extensions.MAX_BYTES)[0]


def _list(components):
    for item in components:
        kind, name, version = item.key
        print(f"{kind}  {name}  {version}  {item.sha}")


def _test(package, browser, upgrade):
    from .smoke import exercise

    # No selected Desktop workspace or live registry is used for a smoke test.
    next_package = extensions.Package.decode(_source(upgrade)[1]) if upgrade else None
    with tempfile.TemporaryDirectory(prefix="hr-", dir="/tmp") as temp:
        return exercise(package, Path(temp).resolve(), browser=browser, upgrade=next_package)


def run(args):
    try:
        if args.home:
            os.environ["HERMRETRO_HOME"] = str(args.home.expanduser().resolve())
        if args.verb == "create":
            print(scaffold(args.workspace, args.name, player_only=args.player_only, use_player=args.use_player))
            return 0
        if args.verb == "list":
            _list(extensions.installed().components.values())
            return 0
        path, raw = _source(args.source)
        official = official_engines.identify(raw)
        if official:
            if args.verb == "install":
                official_engines.install(raw)
            elif args.verb != "validate":
                raise ValueError("Use validate or install with a reviewed official release.")
            print(official.title, official.release.version, official.archive)
            return 0
        if args.verb == "install":
            package = extensions.install(raw)
            print(f"Installed in {paths.hermretro_home()}")
        elif args.verb == "test":
            # A work in progress can share the installed version. The smoke test validates
            # and installs the package and its exact player dependencies in a fresh home.
            package = extensions.Package.decode(raw)
        else:
            package = extensions.validate(raw)
        _list(package.components)
        if args.verb == "package":
            destination = args.output or path.parent / (path.name + ".hre")
            if destination.exists():
                raise ValueError(f"Choose a new --output file: {destination} already exists")
            safe_io.atomic_write_bytes(destination, package.encode(), replace=False)
            print(destination)
        if args.verb == "test":
            _test(package, args.browser, args.upgrade)
        return 0
    except (OSError, ValueError, RuntimeError, subprocess.SubprocessError) as error:
        print(f"FIX: {error}")
        return 1
