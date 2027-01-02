"""Start a portable worker offline with one writable project and a private scratch directory."""

from pathlib import Path
import shutil

from ..system import host_os

_MAC_PROFILE = """
(version 1)
(deny default)
(allow sysctl-read)
(allow process-exec (literal (param "NODE")))
(allow file-read* file-map-executable
    (literal (param "NODE")) (subpath "/System") (subpath "/usr/lib")
    (subpath "/opt/homebrew/Cellar") (subpath "/opt/homebrew/opt"))
(allow file-read* (literal "/") (literal "/dev/urandom") (literal "/dev/null")
    (subpath (param "ENGINE")))
(allow file-read* file-write* (subpath (param "PROJECT")) (subpath (param "TEMP")))
"""


def command(node: str, launcher: Path, project: Path, temp: Path) -> tuple[list[str], dict]:
    executable = shutil.which(node)
    if not executable:
        raise OSError("Node is unavailable.")
    binary = str(Path(executable).resolve(strict=True))
    if project.resolve(strict=True) != project or not project.is_dir():
        raise OSError("Invalid project data directory.")
    temp = temp.resolve(strict=True)
    if host_os.LINUX and Path("/usr/bin/bwrap").is_file():
        argv = [
            "/usr/bin/bwrap",
            "--die-with-parent",
            "--unshare-all",
            "--cap-drop",
            "ALL",
            "--dev",
            "/dev",
            "--proc",
            "/proc",
            "--tmpfs",
            "/tmp",
        ]
        for folder in ("/usr/lib", "/usr/lib64", "/lib", "/lib64", "/etc/ld.so.cache"):
            if Path(folder).exists():
                argv.extend(["--ro-bind", folder, folder])
        argv.extend(
            [
                "--ro-bind",
                binary,
                "/bin/node",
                "--ro-bind",
                str(launcher.parent),
                "/engine",
                "--bind",
                str(project),
                "/game",
                "--chdir",
                "/engine",
                "--",
                "/bin/node",
                "/engine/start-mcp.mjs",
            ]
        )
        home, data = "/tmp", "/game"
    elif host_os.MACOS and Path("/usr/bin/sandbox-exec").is_file():
        argv = [
            "/usr/bin/sandbox-exec",
            "-D",
            f"NODE={binary}",
            "-D",
            f"PROJECT={project}",
            "-D",
            f"ENGINE={launcher.parent}",
            "-D",
            f"TEMP={temp}",
        ]
        # Node resolves its executable, entry point and game folder with lstat on every parent. Allow only those
        # literal directories, without granting a directory listing or reading siblings.
        rules = [_MAC_PROFILE]
        parents = dict.fromkeys(parent for path in (launcher, project, Path(binary)) for parent in path.parents)
        for index, parent in enumerate(parents):
            argv.extend(["-D", f"P{index}={parent}"])
            rules.append(f'(allow file-read-metadata (literal (param "P{index}")))')
        argv.extend(["-p", "\n".join(rules), binary, str(launcher)])
        home, data = str(temp), str(project)
    else:
        raise OSError("The required engine sandbox is unavailable.")
    return argv, {"HOME": home, "TMPDIR": home, "HERMRETRO_PROJECT": data, "LANG": "C.UTF-8"}
