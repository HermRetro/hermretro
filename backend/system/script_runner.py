"""Run an offline Python helper against a disposable directory. No host-shell fallback."""

from __future__ import annotations

import importlib.util
import subprocess
import sys
import tempfile
from pathlib import Path

from . import host_os

OUTPUT_LIMIT = 16 * 1024
ERROR_TAIL = 2048
# Set hard limits in the child, never preexec_fn in the threaded gateway.
_BOOT = """
import os, resource, runpy, sys
for key, limit in [(resource.RLIMIT_CPU, 20), (resource.RLIMIT_FSIZE, 16 << 20),
                   (resource.RLIMIT_NOFILE, 64), (resource.RLIMIT_CORE, 0)]:
    resource.setrlimit(key, (limit, limit))
if sys.platform == 'linux':
    resource.setrlimit(resource.RLIMIT_AS, (512 << 20, 512 << 20))
    resource.setrlimit(resource.RLIMIT_NPROC, (0, 0))
packages = sys.argv.pop(1)
pillow = sys.argv.pop(1)
if pillow:
    from importlib.util import module_from_spec, spec_from_file_location
    spec = spec_from_file_location("PIL", pillow)
    sys.modules["PIL"] = module_from_spec(spec)
    spec.loader.exec_module(sys.modules["PIL"])
elif packages:
    sys.path.append(packages)
prefer_art = sys.argv.pop(1) == "1"
game_modules = sys.argv.pop(1) == "1"
detail = sys.argv.pop(1)
if detail == "helper":
    import linecache, re, traceback
    workspace = os.getcwd()

    def indexed_length(tb, site):
        # Only a direct name[index] at the actual exception site. Never evaluate
        # the expression, call user-defined methods or format local values.
        if site.colno is None or site.end_colno is None or site.lineno != site.end_lineno:
            return
        line = linecache.getline(site.filename, site.lineno)
        if len(line) > 1024:
            return
        expr = line.encode("utf-8")[site.colno:site.end_colno]
        match = re.fullmatch(rb"([a-zA-Z_]\\w{0,47})\\s*\\[[-+*/%\\w\\s]{1,100}\\]", expr)
        if not match:
            return
        name = match[1].decode("ascii")
        while tb.tb_next:
            tb = tb.tb_next
        frame = tb.tb_frame
        if frame.f_code.co_flags & 0x01:  # CO_OPTIMIZED
            # Python 3.13+ exposes optimized local slots directly via a proxy.
            # Older versions can run dictionary hooks when synchronizing locals.
            if sys.version_info < (3, 13) or name not in frame.f_code.co_varnames:
                return
            namespace = frame.f_locals
        elif frame.f_code.co_name == "<module>" and type(frame.f_locals) is dict:
            namespace = frame.f_locals
        else:
            return
        if len(namespace) > 1024:
            return
        # A missing-key lookup can invoke an arbitrary key's __eq__.
        value = next((v for k, v in namespace.items() if type(k) is str and k == name), None)
        if any(type(value) is cls for cls in (bytes, bytearray, list, tuple, str)):
            return f"len({name}) = {len(value)}"
sys.argv = sys.argv[1:]
sys.path.insert(0, os.getcwd())
if prefer_art:
    import art
sys.path.insert(0, os.path.dirname(os.path.abspath(sys.argv[0])))
if game_modules:
    # Scratch probes can import the game's own runtime without shadowing sibling helpers.
    sys.path.append(os.path.join(os.getcwd(), "assets", "art"))
script = sys.argv[0]
try:
    runpy.run_path(script, run_name="__main__")
except Exception as error:
    sys.stdout.flush()
    if detail == "helper" and error.__cause__ is None and error.__context__ is None:
        # Keep the editable call site and failing expression, including assertions without a message.
        frames = []
        trace = traceback.extract_tb(error.__traceback__)
        for frame in trace:
            if frame.filename.startswith("<"):
                continue
            file = os.path.relpath(frame.filename, workspace)
            if file.startswith("../"):
                continue
            frames.append(f"{file}:{frame.lineno}: {(frame.line or '')[:180]}")
            if file == script and frame is trace[-1] and type(error) is IndexError:
                try:
                    if size := indexed_length(error.__traceback__, frame):
                        frames[-1] += f" ({size})"
                except Exception:
                    pass  # Optional context must never replace the original error.
        if frames:
            diagnosis = "".join(traceback.format_exception_only(type(error), error)).strip()
            raise SystemExit("\\n".join([*frames[-4:], diagnosis])) from None
    if detail != "compact" or not isinstance(error, (TypeError, ValueError)):
        raise
    # Use the innermost call in the editable script, skipping library plumbing.
    frame = error.__traceback__
    line = None
    while frame:
        if frame.tb_frame.f_code.co_filename == script:
            line = frame.tb_lineno
        frame = frame.tb_next
    if line is None:
        raise
    raise SystemExit(f"{script}:{line}: {type(error).__name__}: {error}") from None
"""


def _linux(work: Path, python: Path, runtime: list[Path]) -> list[str]:
    launcher = Path("/usr/bin/bwrap")
    if not launcher.is_file():
        raise OSError("Install bubblewrap to run isolated project scripts on Linux.")
    command = [str(launcher), "--die-with-parent", "--unshare-all", "--new-session", "--cap-drop", "ALL"]
    for path in (Path("/usr/lib"), Path("/usr/lib64"), Path("/lib"), Path("/lib64"), python, *runtime):
        if path.exists():
            command.extend(["--ro-bind", str(path), str(path)])
    return [*command, "--dev", "/dev", "--bind", str(work), "/work", "--chdir", "/work", "--"]


def _mac_python(python: Path, prefix: Path, runtime: list[Path]) -> Path:
    # Framework builds launch Python.app from a stub in bin/. Run the interpreter
    # directly and expose its shared library without granting the rest of bin/.
    app = prefix / "Resources/Python.app/Contents/MacOS/Python"
    library = prefix / "Python"
    if app.is_file() and library.is_file():
        runtime.extend([library.resolve(), prefix / "Resources/Python.app"])
        return app.resolve()
    return python


def _mac(work: Path, python: Path, runtime: list[Path]) -> list[str]:
    launcher = Path("/usr/bin/sandbox-exec")
    if not launcher.is_file():
        raise OSError("The macOS sandbox is unavailable.")
    # Parameters are literal paths; no user-supplied string becomes profile syntax.
    command = [str(launcher)]
    rules = [
        "(version 1)",
        "(deny default)",
        "(allow sysctl-read)",
        # dyld probes the root directory during startup. A literal rule excludes its descendants.
        '(allow file-read* (literal "/"))',
        '(allow process-exec (literal (param "PYTHON")))',
        '(allow file-read* file-map-executable (subpath "/System") (subpath "/usr/lib") (literal "/dev/urandom") (literal "/dev/null"))',
        '(allow file-read* file-write* (subpath (param "WORK")))',
    ]
    command.extend(["-D", f"WORK={work}", "-D", f"PYTHON={python}"])
    for n, path in enumerate([python, *runtime]):
        command.extend(["-D", f"LIB{n}={path}"])
        rules.append(f'(allow file-read* file-map-executable (subpath (param "LIB{n}")))')
    return [*command, "-p", "\n".join(rules)]


def run(
    work: Path,
    script: str,
    args: list[str],
    prefer_art: bool = False,
    preload_pillow: bool = False,
    error_detail: str | None = None,
    game_modules: bool = False,
) -> tuple[int, str]:
    work = work.resolve(strict=True)
    python = Path(sys.executable).resolve(strict=True)
    runtime = [Path(sys.base_prefix, "lib").resolve()]
    packages = ""
    pillow = ""
    if (spec := importlib.util.find_spec("PIL")) and spec.origin:
        origin = Path(spec.origin).resolve()
        package = origin.parent
        # macOS can read PIL without being allowed to enumerate its parent.
        # Import that package directly before adding any project paths.
        if preload_pillow and host_os.MACOS:
            pillow = str(origin)
        else:
            packages = str(package.parent)
        for path in (package, package.parent / "pillow.libs"):
            if path.exists() and not path.is_relative_to(runtime[0]):
                runtime.append(path)
    if host_os.LINUX:
        command = _linux(work, python, runtime)
    elif host_os.MACOS:
        python = _mac_python(python, Path(sys.base_prefix).resolve(), runtime)
        command = _mac(work, python, runtime)
    else:
        raise OSError("Unsupported script sandbox.")
    flags = [str(int(prefer_art)), str(int(game_modules)), error_detail or ""]
    command.extend([str(python), "-ISB", "-c", _BOOT, packages, pillow, *flags, script, *args])
    with tempfile.TemporaryFile() as output:
        result = subprocess.run(
            command,
            cwd=work,
            env={"LANG": "C.UTF-8", "HOME": ".", "TMPDIR": "."},
            stdin=subprocess.DEVNULL,
            stdout=output,
            stderr=subprocess.STDOUT,
            timeout=30,
            close_fds=True,
        )
        # Retain the final diagnosis even if the converter logged a long progress report.
        limit = ERROR_TAIL if error_detail in ("compact", "helper") else OUTPUT_LIMIT
        if error_detail and result.returncode and output.seek(0, 2) > limit:
            output.seek(-limit, 2)
            return result.returncode, "… " + output.read(limit).decode("utf-8", errors="replace")
        output.seek(0)
        return result.returncode, output.read(OUTPUT_LIMIT).decode("utf-8", errors="replace")
