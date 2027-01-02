"""Stage only the reviewed Original ModRetro 1.0.35 files.

No CLI, drivers, native capture helper or Codex registration.
Each staged tree is immutable across launches. A Codex update cannot change a running game.
"""

import hashlib
from pathlib import Path
import secrets
import tempfile

from ..system import engine_api, locks, paths, safe_io, official_engines

RELEASE = "1.0.35+codex.distribution.a52c8d5e460b7c3ea22feee3"
MEMBERS = (
    "package.json",
    "LICENSE",
    "THIRD_PARTY_NOTICES.md",
    "dist",
    "scripts",
    "examples",
    "assets",
    "licenses",
    "native-game-plugin",
    "skills",
    "docs",
)
DIGEST = engine_api.ORIGINAL.sha256
# Same worker and contracts, omitting device artwork and the compiled demo.
OFFLINE_DIGEST = "5a31b1148c973e4a09ede02f7bbd5203aa8bdaadbeacf85cea86fc1fcb4a08f2"


def _digest(root: Path, destination: Path | None = None, *, subset: bool = False) -> str:
    """Bind names and bytes together. Never follow links or run from the marketplace cache."""
    if root.is_symlink():
        raise ValueError("Unexpected runtime directory")
    digest = hashlib.sha256()
    pending = [root / name for name in sorted(MEMBERS)] if subset else sorted(root.iterdir())
    count = size = 0
    while pending:
        source = pending.pop()
        count += 1
        if count > 1500 or source.is_symlink():
            raise ValueError("Unexpected runtime entry")
        if source.is_dir():
            pending.extend(sorted(source.iterdir()))
            continue
        data, info = safe_io.read_nofollow(source, max_bytes=20 * 1024 * 1024 - size)
        if info.st_nlink != 1:
            raise ValueError("Unexpected linked runtime file")
        size += len(data)
        relative = source.relative_to(root)
        digest.update(relative.as_posix().encode() + b"\0" + hashlib.sha256(data).digest())
        if destination:
            target = destination / relative
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
    return digest.hexdigest()


def package() -> Path:
    """An unpacked local release supplied independently of the optional Codex cache."""
    return paths.deps_root() / "engine-packages" / DIGEST


def _codex() -> Path:
    return Path.home() / ".codex/plugins/cache/openai-curated-remote/modretro-chromatic" / RELEASE


def _source() -> tuple[Path, str, bool]:
    """Pick the same source for discovery and setup, never falling through a damaged copy."""
    offline = official_engines.ORIGINAL.folder
    if offline.exists() or offline.is_symlink():
        return offline, OFFLINE_DIGEST, False
    cached = paths.deps_root() / f"original-modretro-{DIGEST}"
    if cached.exists() or cached.is_symlink():
        return cached, DIGEST, False
    source = package()
    if not source.exists() and not source.is_symlink():
        source = _codex()
    return source, DIGEST, True


def available(*, verify=False) -> bool:
    """Inspect the release without copying files when the engine picker opens."""
    try:
        source, expected, subset = _source()
        return _digest(source, subset=subset) == expected if verify else (source / "dist/server.js").is_file()
    except (OSError, ValueError):
        return False


def prepare() -> Path:
    source, expected, subset = _source()
    if not subset:
        if _digest(source) != expected:
            raise ValueError("The installed Original ModRetro runtime has changed")
        return source
    cache = paths.deps_root()
    folder = cache / f"original-modretro-{DIGEST}"
    cache.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=cache) as work:
        stage = Path(work) / "runtime"
        if _digest(source, stage, subset=True) != DIGEST:
            raise ValueError("Unrecognized ModRetro installation")
        try:
            stage.rename(folder)
        except OSError:
            if not folder.is_dir():
                raise
    if _digest(folder) != DIGEST:
        raise ValueError("The local Original ModRetro runtime has changed")
    return folder


# Only the emulator installer differs. The server, authoring API and game files
# are the upstream bytes. These aggregate pins cover the entire runnable tree.
_STUDIO_DIGESTS = {
    OFFLINE_DIGEST: "3e152753a05a812131a7ef6d05bd9609a86b4b78c26ad9fb9efea16edf815f10",
    DIGEST: "2b692f21c80885187b361ddbabab8d59f59a0f5b774a4c51fadf099dc5d39535",
}


def runtime() -> Path:
    source = prepare()
    original = OFFLINE_DIGEST if source == official_engines.ORIGINAL.folder else DIGEST
    expected = _STUDIO_DIGESTS[original]
    cache = paths.deps_root()
    target = cache / f"chromatic-{expected}"
    with locks.file_lock(cache / "chromatic.lock", dir_mode=0o700):
        if target.is_symlink() or (target.exists() and not target.is_dir()):
            raise ValueError("Invalid Original ModRetro workspace")
        if target.exists():
            try:
                if _digest(target) == expected:
                    return target
            except (ValueError, OSError):
                pass  # Rebuild the derived workspace only from the verified release.
        with tempfile.TemporaryDirectory(dir=cache) as temp:
            stage = Path(temp) / "worker"
            if _digest(source, stage) != original:
                raise ValueError("Original ModRetro changed during setup")
            for name in ("setup-components.mjs", "emulator-wheels.lock"):
                data, _ = safe_io.read_nofollow(Path(__file__).with_name("upstream") / name, max_bytes=65536)
                (stage / "scripts" / name).write_bytes(data)
            if _digest(stage) != expected:
                raise ValueError("Unrecognized Original ModRetro installer")
            if target.exists():
                target.rename(target.with_name(target.name + ".damaged-" + secrets.token_hex(8)))
            stage.rename(target)
    return target
