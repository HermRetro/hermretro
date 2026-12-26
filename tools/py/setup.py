"""Set up the pinned Python development tools (ruff) in .dev/py. Stdlib only; development only.

    python tools/py/setup.py           create .dev/py (a venv of this Python) and install tools/py/requirements.txt
    python tools/py/setup.py --force   start again from an empty .dev/py

pip installs with --require-hashes --only-binary=:all:, so only the exact published wheels whose SHA-256 is
listed in requirements.txt can land. New local worktrees can unpack just the CLI from a cached wheel after
checking the same hashes. Use --force for a full pip installation. Running it again is quick:
it does nothing while requirements.txt is unchanged and the tools still start. .dev/ is git-ignored.
"""

from __future__ import annotations

import argparse
import errno
import hashlib
import io
import os
import re
import shutil
import stat
import subprocess
import sys
import sysconfig
import tempfile
import venv
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REQUIREMENTS = ROOT / "tools" / "py" / "requirements.txt"
VENV = ROOT / ".dev" / "py"
STAMP = VENV / "requirements.sha256"
RUFF = VENV / "bin" / "ruff"
MAX_WHEEL = 32 * 1024 * 1024


def wanted() -> str:
    return hashlib.sha256(REQUIREMENTS.read_bytes()).hexdigest()


def ready() -> bool:
    if not STAMP.is_file() or STAMP.read_text().strip() != wanted() or not RUFF.is_file():
        return False
    try:
        return subprocess.run([str(RUFF), "--version"], capture_output=True, timeout=30).returncode == 0
    except (OSError, subprocess.SubprocessError):
        return False


def wheel_pin(requirements: bytes) -> tuple[str, set[str]] | None:
    """Only handle the single, fully hashed Ruff pin. Leave any other requirements to pip."""
    lines = [line for line in requirements.decode().splitlines() if not line.lstrip().startswith("#")]
    text = "\n".join(lines).replace("\\\n", " ").strip()
    match = re.fullmatch(r"ruff==(\d+\.\d+\.\d+)(?:[ \t]+--hash=sha256:[a-f0-9]{64})+", text)
    if match:
        return match[1], set(re.findall(r"--hash=sha256:([a-f0-9]{64})", text))
    return None


def cache_path(digest: str) -> Path:
    base = Path(os.environ.get("XDG_CACHE_HOME") or Path.home() / ".cache")
    platform = sysconfig.get_platform()
    return base / "hermretro-dev" / "ruff" / f"{platform}-{sys.implementation.cache_tag}-{digest}.whl"


def restore(wheel: Path, version: str, hashes: set[str]) -> bool:
    """Never open the wheel a second time between checking its bytes and installing the CLI."""
    try:
        fd = os.open(wheel, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
        with os.fdopen(fd, "rb") as source:
            if not stat.S_ISREG(os.fstat(fd).st_mode):
                return False
            data = source.read(MAX_WHEEL + 1)
        if len(data) > MAX_WHEEL or hashlib.sha256(data).hexdigest() not in hashes:
            return False
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            binary = archive.read(f"ruff-{version}.data/scripts/ruff")
        venv.EnvBuilder(with_pip=False).create(VENV)
        RUFF.write_bytes(binary)
        RUFF.chmod(0o755)
        probe = subprocess.run([str(RUFF), "--version"], capture_output=True, timeout=30)
        return probe.returncode == 0 and probe.stdout.strip() == f"ruff {version}".encode()
    except (OSError, KeyError, zipfile.BadZipFile, subprocess.SubprocessError):
        return False


def install(wheel: Path | None, requirements: bytes) -> int:
    pip = [str(VENV / "bin" / "python"), "-m", "pip"]
    options = ["--disable-pip-version-check", "--no-input", "--require-hashes", "--only-binary=:all:"]
    with tempfile.TemporaryDirectory(dir=VENV) as tmp:
        folder = Path(tmp)
        pins = folder / "requirements.txt"
        pins.write_bytes(requirements)
        options.extend(["-r", str(pins)])
        if wheel:
            # Let pip select the platform wheel. Even if caching fails, use the verified download locally.
            download = subprocess.run([*pip, "download", "--dest", tmp, *options])
            files = list(folder.glob("ruff-*.whl"))
            if not download.returncode and len(files) == 1:
                options.extend(["--no-index", "--find-links", tmp])
                try:
                    wheel.parent.mkdir(parents=True, exist_ok=True)
                    with tempfile.TemporaryDirectory(dir=wheel.parent) as staging:
                        copy = Path(staging) / "ruff.whl"
                        shutil.copyfile(files[0], copy)
                        copy.replace(wheel)
                except OSError:
                    pass
        return subprocess.run([*pip, "install", *options]).returncode


MISSING_VENV = ("no module named ensurepip", "ensurepip is not available", "no module named venv")
DISK_FULL = ("no space left on device", "enospc", "disk quota exceeded")
NO_PERMISSION = ("permission denied", "operation not permitted", "read-only file system")


def said(error: BaseException) -> str:
    """venv captures ensurepip's output into ``output``."""
    if not isinstance(error, subprocess.CalledProcessError):
        return ""
    parts = []
    for stream in (error.output, error.stderr):
        if isinstance(stream, bytes):
            stream = stream.decode(errors="replace")
        if stream and stream not in parts:
            parts.append(stream)
    return "\n".join(part.strip() for part in parts)


def venv_fix(error: BaseException) -> str:
    again = "then run python tools/py/setup.py again"
    code = getattr(error, "errno", None)
    text = said(error).lower()
    if code in (errno.ENOSPC, errno.EDQUOT) or any(words in text for words in DISK_FULL):
        return (
            f"the disk holding {VENV.parent} (or the temporary folder) is full: free space on that filesystem "
            f"(or put the checkout on another one), {again}"
        )
    if code in (errno.EACCES, errno.EPERM, errno.EROFS) or any(words in text for words in NO_PERMISSION):
        where = getattr(error, "filename", None) or VENV.parent
        return f"this user cannot write {where}: check the permissions on that path (ls -ld {where}), {again}"
    if any(words in text or words in str(error).lower() for words in MISSING_VENV):
        return f"install your Python's venv module (on Debian and Ubuntu: the python3-venv package), {again}"
    return f"read the error above (it names the path and the cause), fix that, {again}"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=(__doc__ or "").strip().splitlines()[0])
    parser.add_argument("--force", action="store_true", help="remove .dev/py and install again")
    args = parser.parse_args(argv)
    if sys.version_info < (3, 11):  # noqa: UP036 — an older python3 may start this script
        print("hermretro needs Python 3.11 or newer for development\nFIX: run this with python3.11 or newer")
        return 1
    if not args.force and ready():
        print(f"ok: {VENV.relative_to(ROOT)} is up to date")
        return 0
    requirements = REQUIREMENTS.read_bytes()
    digest = hashlib.sha256(requirements).hexdigest()
    pin = None if args.force or "CI" in os.environ or "GITHUB_ACTIONS" in os.environ else wheel_pin(requirements)
    wheel = cache_path(digest) if pin else None
    if VENV.exists():
        shutil.rmtree(VENV)
    print(f"creating {VENV.relative_to(ROOT)} with {sys.executable}", flush=True)
    reused = wheel and pin and restore(wheel, *pin)
    if not reused:
        try:
            venv.EnvBuilder(with_pip=True, clear=True).create(VENV)
        except (OSError, subprocess.CalledProcessError) as error:
            output = said(error)
            shown = f"\n{output}" if output else ""
            print(f"could not create the venv: {error}{shown}\nFIX: {venv_fix(error)}")
            return 1
        try:
            failed = install(wheel, requirements)
        except OSError as error:
            print(f"could not install the pinned tools: {error}\nFIX: {venv_fix(error)}")
            return 1
        if failed:
            print(
                "pip could not install the pinned tools\nFIX: read pip's message above (network, or no wheel for "
                "this system); then run python tools/py/setup.py --force"
            )
            return 1
    if digest != wanted():
        print("requirements.txt changed during setup\nFIX: run python tools/py/setup.py again")
        return 1
    STAMP.write_text(digest + "\n")
    if not ready():
        print(f"{RUFF.relative_to(ROOT)} does not start\nFIX: python tools/py/setup.py --force")
        return 1
    version = subprocess.run([str(RUFF), "--version"], capture_output=True, text=True).stdout.strip()
    origin = " from a verified wheel" if reused else ""
    print(f"ok: {version}{origin} in {VENV.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
