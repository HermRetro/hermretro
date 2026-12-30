"""Private Original Modretro experiment. Only stage the reviewed, local 1.0.35 files.

No marketplace installation, CLI, drivers, native capture helper or host registration.
Each staged tree is immutable across launches. A Codex update cannot change a running game.
"""

import hashlib
from pathlib import Path
import tempfile

from ..system import paths, safe_io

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
DIGEST = "5f05fb8eba92353238cf47c764961d11933b9146df02250b2053239dd51025b9"


def _digest(root: Path, destination: Path | None = None) -> str:
    """Bind names and bytes together. Never follow links or run from the marketplace cache."""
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
        data, _ = safe_io.read_nofollow(source, max_bytes=20 * 1024 * 1024 - size)
        size += len(data)
        relative = source.relative_to(root)
        digest.update(relative.as_posix().encode() + b"\0" + hashlib.sha256(data).digest())
        if destination:
            target = destination / relative
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
    return digest.hexdigest()


def prepare() -> Path:
    cache = paths.deps_root()
    folder = cache / f"original-modretro-{DIGEST}"
    if not folder.exists():
        source = Path.home() / ".codex/plugins/cache/openai-curated-remote/modretro-chromatic" / RELEASE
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
    if folder.is_symlink() or _digest(folder) != DIGEST:
        raise ValueError("The local Original Modretro runtime has changed")
    return folder
