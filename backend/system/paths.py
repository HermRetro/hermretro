"""Locations. Hermes is consulted only through hermes_home.py."""

from __future__ import annotations

import json
import os
import re
import stat
import threading
from pathlib import Path

from . import hermes_home, safe_io
from .profiles import STUDIO_PROFILE

PLUGIN_ID = "hermretro"
PROTOCOL = 2

PLUGIN_ROOT = Path(__file__).resolve().parents[2]
# backend/: every Python file in it is part of the code fingerprint (a change retires a running broker).
BACKEND_ROOT = Path(__file__).resolve().parents[1]


# `version: X.Y.Z`, optionally quoted, optionally followed by a comment.
VERSION_LINE = r"^version:[ \t]*[\"']?([0-9]+\.[0-9]+\.[0-9]+)[\"']?[ \t]*(?:#.*)?\r?$"


def _manifest_version(manifest: Path) -> str:
    """Read with a pattern rather than a YAML library: the broker runs on the standard library alone."""
    match = re.search(VERSION_LINE, manifest.read_text(encoding="utf-8"), re.MULTILINE)
    if not match:
        raise RuntimeError(f"{manifest} has no x.y.z version line")
    return match.group(1)


def studio_package_version() -> str:
    """The internal studio manifest has a separate version from the Desktop release."""
    return _manifest_version(PLUGIN_ROOT / "skills" / "plugin.yaml")


PLUGIN_VERSION = _manifest_version(PLUGIN_ROOT / "plugin.yaml")
DEVELOPMENT_ENGINE = PLUGIN_ROOT / "engine"
EXTERNAL_ENGINE = not DEVELOPMENT_ENGINE.exists()


# The engine reads its device art from here too.
SKINS_DIR = PLUGIN_ROOT / "player" / "skins"
# The pictures the page asks for (the page_art RPC) rather than carrying in its bundle.
ART_DIR = PLUGIN_ROOT / "art"
# The record of the engine, not part of it: the manifest and the prepared copy leave it out.
ENGINE_PINS = BACKEND_ROOT / "system/gb-contract" if EXTERNAL_ENGINE else DEVELOPMENT_ENGINE / "contract"
PINNED_TOOLS = ENGINE_PINS / "tools.json"
ENGINE_MANIFEST = ENGINE_PINS / "manifest.json"

# Unix socket paths are capped at 104 bytes on macOS (108 on Linux); stay clear of both.
SOCKET_PATH_LIMIT = 100


def _profile_root(home: Path) -> Path:
    return home.parents[1] if home.parent.name == "profiles" else home


def installed_hermes_root() -> Path | None:
    """Recover the tools location when an older gateway strips HERMES_HOME from the broker environment."""
    if PLUGIN_ROOT.parent.name != "plugins" or PLUGIN_ROOT.name != PLUGIN_ID:
        return None
    # Start from the resolved installation, never a tools directory beside an arbitrary data folder.
    root = _profile_root(PLUGIN_ROOT.parent.parent)
    home = hermretro_home()
    if home.name == PLUGIN_ID and home.parent.resolve() == root:
        return root
    # HERMRETRO_HOME can move independently. The studio still links to the installed plugin.
    studio = root / "profiles" / STUDIO_PROFILE / "plugins" / PLUGIN_ID
    try:
        return root if studio.samefile(PLUGIN_ROOT) or studio.samefile(PLUGIN_ROOT / "skills") else None
    except OSError:
        return None


def _hermes_root() -> Path:
    """The home that holds every profile, even when this process runs in a profile. The fallback (tests, CI, tools
    run outside Hermes) covers the plain cases only; the broker never relies on it: the client hands it
    ``HERMRETRO_HOME``."""
    asked = hermes_home.asked()
    if asked is not None:
        return asked
    configured = os.environ.get("HERMES_HOME", "").strip()
    if not configured:
        return Path.home() / ".hermes"
    return _profile_root(Path(configured).expanduser())


def hermretro_home() -> Path:
    """Shared by every profile; removing or updating the plugin leaves it in place. The client passes
    ``HERMRETRO_HOME`` on to the broker, whose environment is minimal."""
    override = os.environ.get("HERMRETRO_HOME", "").strip()
    # Absolute, so the gateway and the broker (which runs from the plugin folder) agree on a relative value.
    return Path(override).expanduser().absolute() if override else _hermes_root() / PLUGIN_ID


def development_selection() -> Path | None:
    """Only a linked studio managed by the companion has a development workspace."""
    root = _hermes_root()
    state = root / "hermretro-dev"
    link = root / "profiles" / STUDIO_PROFILE / "plugins" / PLUGIN_ID
    if not (root / "plugins/hermretro-dev").is_dir():
        return None
    if not link.is_symlink() or link.resolve() != PLUGIN_ROOT:
        return None
    config = json.loads((state / "config.json").read_text(encoding="utf-8"))
    if config["repository"] == str(PLUGIN_ROOT):
        return state / "dev.json"
    home = hermretro_home()
    if PLUGIN_ROOT.parent.parent == state / "snapshots" and home.is_relative_to(state):
        return home / "dev.json"
    return None


def bench_lock(home: Path | None = None) -> Path:
    """Held by every ``python tools/dev bench run`` for as long as it goes (tools/dev/bench/__init__.py), in the
    ``home`` the gateway's ``status`` names; the studio generates no picture meanwhile
    (backend/hermes/image_generation.py)."""
    return (home or hermretro_home()) / "bench-run.lock"


def deps_root() -> Path:
    """Downloaded per user, under the hermretro home, so plugin updates and removal never touch it."""
    override = globals().get("DEPS_ROOT")
    if override is not None:
        return Path(override)
    return Path(os.environ.get("HERMRETRO_DEPS_ROOT") or hermretro_home() / ".cache").resolve()


_MANIFEST_CACHE_LOCK = threading.Lock()
_MANIFEST_CACHE: tuple[Path, tuple[int, ...], str] | None = None


def engine_identity() -> str:
    """As the files say now, so an edited engine is a new identity. ENGINE_IDENTITY is the one this process loaded."""
    global _MANIFEST_CACHE
    manifest_path = ENGINE_MANIFEST
    try:
        info = os.stat(manifest_path)
    except OSError:
        return "unknown"
    stamp = (info.st_dev, info.st_ino, info.st_mode, info.st_mtime_ns, info.st_ctime_ns, info.st_size)
    with _MANIFEST_CACHE_LOCK:
        cached = _MANIFEST_CACHE
        if cached is not None and cached[0] == manifest_path and cached[1] == stamp:
            return cached[2]
    identity = _identity(_read_manifest())
    if identity != "unknown":
        with _MANIFEST_CACHE_LOCK:
            _MANIFEST_CACHE = (manifest_path, stamp, identity)
    return identity


def _read_manifest():
    try:
        return json.loads(ENGINE_MANIFEST.read_text())
    except (OSError, ValueError):
        return None


def _identity(manifest) -> str:
    """The start of the manifest's digest of every engine file. "unknown" fails the manifest check too, so nothing is
    prepared or started."""
    try:
        return manifest["aggregate_sha256"][:12]
    except (KeyError, TypeError):
        return "unknown"


# Named by the engine it was made from, and never changed once made (backend/toolchain/prepared_copies.py): two plugin copies
# (an installed one and a dev checkout) share this folder, and a running worker keeps reading the copy it started in.
ENGINE_IDENTITY = engine_identity()


def prepared_engine() -> Path:
    """Worker runtime, kept apart from the engine-<digest> copies made by previous releases."""
    return deps_root() / f"engine-runtime-{ENGINE_IDENTITY}"


def cli_installation(target: str, package_digest: str) -> Path:
    """The engine-* prefix lets even older removers respect the worker's lease on this directory."""
    return deps_root() / f"engine-cli-{target}-{package_digest}"


def __getattr__(name: str):
    if name == "ENGINE_ROOT":
        if EXTERNAL_ENGINE:
            return hermretro_home() / "extensions" / "runtimes" / ("v3-" + ENGINE_IDENTITY)
        return DEVELOPMENT_ENGINE
    if name == "DEPS_ROOT":
        return deps_root()
    if name == "PREPARED_ENGINE":
        return prepared_engine()
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")


# ModRetro's proprietary CLI, packed for all platforms. A distributable build of the plugin leaves
# these two out; setup then fetches the CLI for one platform from ModRetro (see provision.py).
VENDOR_ARCHIVES = ("third-party/chromatic-cli/executables-v2.br", "third-party/chromatic-cli/notices.br")
# The engine's Linux device capture builds: LGPL from a patched source that is not public, so this plugin does not
# ship them, and Linux device capture says it is unavailable.
CAPTURE_FFMPEG = ("native/capture/linux/x64/ffmpeg", "native/capture/linux/arm64/ffmpeg")


def write_json_atomic(path: Path, data, indent: int = 2) -> None:
    """A reader in another process sees the old file or the new one, never half of it. The folder must exist."""
    safe_io.atomic_write_json(path, data, indent=indent, create_parent=False)


def default_runtime_dir() -> Path:
    """Without creating it. Never ``TMPDIR``: processes see different values of it and would elect two brokers."""
    override = os.environ.get("HERMRETRO_RUNTIME_DIR")
    if override:
        return Path(override)
    folder = hermretro_home() / "run"
    if len(os.fsencode(folder / "broker.sock")) <= SOCKET_PATH_LIMIT:
        return folder
    return Path("/tmp") / f"hermretro-{os.getuid()}"


def runtime_dir() -> Path:
    """Refuses a folder that is a link or another user's: the short fallback lives in the shared ``/tmp``."""
    base = default_runtime_dir()
    base.mkdir(mode=0o700, parents=True, exist_ok=True)
    info = base.lstat()
    if stat.S_ISLNK(info.st_mode) or info.st_uid != os.getuid():
        raise PermissionError(
            f"{base} is a link or belongs to another user (uid {info.st_uid}), so hermretro "
            "will not use it; set HERMRETRO_RUNTIME_DIR to a private folder of your own"
        )
    os.chmod(base, 0o700)
    return base


def library_dir(home: Path | None = None) -> Path:
    override = os.environ.get("HERMRETRO_LIBRARY_DIR")
    return Path(override) if override else (home or hermretro_home()) / "library"


def library_dir_for(state_dir: Path) -> Path:
    """The broker's own state directory for any broker but the real one (tests, acceptance runs), so scratch
    projects never reach the user's shelf."""
    try:
        same = Path(state_dir).resolve() == default_runtime_dir().resolve()
    except OSError:
        same = False
    return library_dir() if same else Path(state_dir)


def device_dir() -> Path:
    return hermretro_home() / "device"


def device_dir_for(state_dir: Path) -> Path:
    """As ``library_dir_for``."""
    return device_dir() if library_dir_for(state_dir) == library_dir() else Path(state_dir) / "device"


def games_dir(create: bool = False) -> Path:
    """Created on demand: the engine only creates a project under an existing parent."""
    override = os.environ.get("HERMRETRO_GAMES_DIR")
    folder = Path(override).expanduser() if override else hermretro_home() / "games"
    if create:
        folder.mkdir(parents=True, exist_ok=True)
    return folder


def benchmark_dir() -> Path:
    return hermretro_home() / "benchmark"


def install_review_dir() -> Path:
    """The private, temporary payloads kept after a game link is inspected."""
    return hermretro_home() / "install-reviews"


def setup_root() -> Path:
    override = os.environ.get("GB_STUDIO_SETUP_ROOT")
    return Path(override) if override else deps_root() / "toolchain"


def toolchain_local() -> Path:
    return setup_root() / "toolchain/.local"


def studio_engine() -> Path:
    """The C that GB Studio builds every game with, in its ``src`` and ``include``. The copy is the one the engine
    picks (``cliCandidates`` in engine/src/platform.js)."""
    copies = [toolchain_local() / name for name in ("vendor/gb-studio", "apps/GB Studio.app/Contents/Resources/app")]
    studio = next((copy for copy in copies if (copy / "out/cli/gb-studio-cli.js").exists()), copies[0])
    return studio / "appData/engine/gbvm"
