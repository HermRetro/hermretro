"""Private Original ModRetro experiment. Only stage the reviewed, local 1.0.35 files.

No marketplace installation, CLI, drivers, native capture helper or host registration.
Each staged tree is immutable across launches. A Codex update cannot change a running game.
"""

import hashlib
from pathlib import Path
import tempfile

from ..system import engine_api, paths, safe_io, official_engines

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


def _digest(root: Path, destination: Path | None = None) -> str:
    """Bind names and bytes together. Never follow links or run from the marketplace cache."""
    if root.is_symlink():
        raise ValueError("Unexpected runtime directory")
    digest = hashlib.sha256()
    pending = [root / name for name in sorted(MEMBERS)] if destination else sorted(root.iterdir())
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


def available() -> bool:
    return any(
        (folder / "dist/server.js").is_file()
        for folder in (
            official_engines.ORIGINAL.folder,
            paths.deps_root() / f"original-modretro-{DIGEST}",
            package(),
            _codex(),
        )
    )


def prepare() -> Path:
    offline = official_engines.ORIGINAL.folder
    if offline.exists() or offline.is_symlink():
        if _digest(offline) != OFFLINE_DIGEST:
            raise ValueError("The installed Original ModRetro runtime has changed")
        return offline
    cache = paths.deps_root()
    folder = cache / f"original-modretro-{DIGEST}"
    if not folder.exists():
        source = package()
        if not source.exists() and not source.is_symlink():
            source = _codex()
        cache.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(dir=cache) as work:
            stage = Path(work) / "runtime"
            if _digest(source, stage) != DIGEST:
                raise ValueError("Unrecognized ModRetro installation")
            try:
                stage.rename(folder)
            except OSError:
                if not folder.is_dir():
                    raise
    if _digest(folder) != DIGEST:
        raise ValueError("The local Original ModRetro runtime has changed")
    return folder
