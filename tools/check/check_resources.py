"""Run local Linux checks in a temporary systemd scope with bounded resources."""

from __future__ import annotations

import fcntl
import os
import re
import shlex
import shutil
import stat
import subprocess
import sys
import uuid
from contextlib import contextmanager
from pathlib import Path

MIB = 1024**2
CGROUP_ROOT = Path("/sys/fs/cgroup")
MAX_CPUS = 6
MAX_MEMORY = 6144 * MIB
MAX_SWAP = 512 * MIB
MIN_SYSTEMD_VERSION = 254  # systemd-run --expand-environment=no


TOPOLOGY = Path("/sys/devices/system/cpu")


def _cpu_selection(allowed: set[int]) -> list[int]:
    """Use one CPU per core before using a second hardware thread on any core."""
    selected, siblings, cores = [], [], set()
    for cpu in sorted(allowed):
        try:
            core = (TOPOLOGY / f"cpu{cpu}/topology/thread_siblings_list").read_text().strip()
        except OSError:
            return sorted(allowed)[:MAX_CPUS]
        (siblings if core in cores else selected).append(cpu)
        cores.add(core)
        if len(selected) == MAX_CPUS:
            break
    return (selected + siblings)[:MAX_CPUS]


@contextmanager
def _budget():
    """Serialize bounded launches across worktrees. Never unlink a lock another caller may hold."""
    directory = Path(os.environ.get("XDG_RUNTIME_DIR") or f"/run/user/{os.getuid()}")
    info = directory.lstat()
    if not stat.S_ISDIR(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o077:
        raise OSError("expected a private user runtime directory")
    path = directory / "hermretro-check.lock"
    if os.environ.get("HERMRETRO_CHECK_LOCK") == str(path):
        raise OSError("cannot nest bounded checks within the same budget")
    fd = os.open(path, os.O_CREAT | os.O_RDWR | os.O_NOFOLLOW | os.O_NONBLOCK, 0o600)
    try:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o077:
            raise OSError("expected a private regular check lock")
        try:
            fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            print("Waiting for another bounded run to finish", file=sys.stderr, flush=True)
            fcntl.flock(fd, fcntl.LOCK_EX)
        yield fd, str(path)
    finally:
        os.close(fd)


def _problem(reason: str, fix: str) -> int:
    print(f"Bounded checks: {reason}\nFIX: {fix}", file=sys.stderr, flush=True)
    return 1


def _control_group(systemctl: str, unit: str) -> Path | None:
    result = subprocess.run(
        [systemctl, "--user", "show", "--property=ControlGroup", "--value", unit],
        text=True,
        capture_output=True,
        timeout=5,
        check=False,
    )
    group = result.stdout.strip()
    if result.returncode == 0 and group.endswith(f"/{unit}"):
        return CGROUP_ROOT / group.lstrip("/")
    return None


def _finish_scope(systemctl: str, unit: str) -> None:
    """A detached child can keep our scope alive after the check process exits."""
    try:
        if _control_group(systemctl, unit) is not None:
            stopped = subprocess.run([systemctl, "--user", "stop", unit], timeout=10, check=False)
            if stopped.returncode:
                raise OSError("systemctl could not stop the scope")
    except (OSError, subprocess.TimeoutExpired) as error:
        print(f"Bounded checks: {error}; the runtime limit is still set for {unit}", file=sys.stderr)
        print(f"FIX: inspect {unit} with systemctl --user status", file=sys.stderr)


def run_bounded(root: Path, check_args: list[str]) -> int:
    return _run(root, [sys.executable, str(root / "tools" / "check.py"), *check_args], MAX_MEMORY, "45min")


def run_command(root: Path, argv: list[str]) -> int:
    """Bound an individual test or build without limiting the address space Node reserves."""
    if not argv or not argv[0]:
        return _problem("a command is required", "run python tools/dev bounded -- COMMAND [ARG ...]")
    return _run(root, argv, 4_000_000 * 1024, "5min")


def _run(root: Path, argv: list[str], max_memory: int, runtime: str) -> int:
    if sys.platform != "linux":
        return _problem("Linux with a systemd user manager is required", "run from a Linux systemd user session")
    runner, systemctl = shutil.which("systemd-run"), shutil.which("systemctl")
    if not runner or not systemctl:
        return _problem("systemd-run and systemctl are required", "run from a Linux systemd user session")
    fix = f"use a Linux systemd {MIN_SYSTEMD_VERSION}+ user session with cgroup v2"
    try:
        version = subprocess.run([runner, "--version"], capture_output=True, text=True, timeout=5, check=True).stdout
    except (OSError, subprocess.SubprocessError) as error:
        return _problem(str(error), fix)
    match = re.match(r"systemd (\d+)", version)
    if not match or int(match[1]) < MIN_SYSTEMD_VERSION:
        return _problem("the systemd version does not support bounded checks", fix)
    if not (CGROUP_ROOT / "cgroup.controllers").is_file():
        return _problem("the cgroup v2 hierarchy is unavailable", fix)

    total = os.sysconf("SC_PHYS_PAGES") * os.sysconf("SC_PAGE_SIZE")
    memory = min(max_memory, total // (4 * MIB) * MIB)
    unit = f"hermretro-check-{uuid.uuid4().hex}.scope"
    log = shlex.join(["journalctl", "--user", "-u", unit])
    print(
        f"Bounded checks in {unit} ({memory // MIB} MiB RAM, {MAX_SWAP // MIB} MiB swap)", file=sys.stderr, flush=True
    )
    command = [
        runner,
        "--user",
        "--scope",
        "--quiet",
        "--collect",
        "--expand-environment=no",
        f"--unit={unit}",
        f"--property=MemoryMax={memory}",
        f"--property=MemorySwapMax={MAX_SWAP}",
        "--property=OOMPolicy=kill",
        f"--property=RuntimeMaxSec={runtime}",
        "--property=TimeoutStopSec=5s",
        sys.executable,
        str(Path(__file__).resolve()),
        systemctl,
        unit,
        str(memory),
        *argv,
    ]
    try:
        with _budget() as (fd, path):
            # Queue outside the runtime limit. The scope process also holds the lock
            # if the parent exits before it can clean up.
            try:
                status = subprocess.run(
                    command,
                    cwd=root,
                    check=False,
                    pass_fds=(fd,),
                    env={**os.environ, "HERMRETRO_CHECK_LOCK": path},
                ).returncode
            finally:
                _finish_scope(systemctl, unit)
    except OSError as error:
        return _problem(str(error), "check the user runtime directory and systemd user session")
    except KeyboardInterrupt:
        status = 130
    if status:
        print(f"FIX: read the check failure above or run {log} for the scope's exit reason", file=sys.stderr)
    return 128 - status if status < 0 else status


def _verify_scope(group: Path, memory: int) -> None:
    for control, expected in (("memory.max", memory), ("memory.swap.max", MAX_SWAP), ("memory.oom.group", 1)):
        if (group / control).read_text().strip() != str(expected):
            raise OSError(f"systemd did not apply the requested {control} limit")
    for parent in group.parents:
        if parent == CGROUP_ROOT:
            break
        limit = (parent / "memory.max").read_text().strip()
        if limit != "max" and int((parent / "memory.current").read_text()) + memory >= int(limit):
            raise OSError("the check's memory budget would reach a shared systemd memory limit")


def _inside_scope(systemctl: str, unit: str, memory: int, command: list[str]) -> int:
    try:
        group = _control_group(systemctl, unit)
        if group is None or str(os.getpid()) not in (group / "cgroup.procs").read_text().split():
            raise OSError("systemd did not put the checker in its own scope")
        _verify_scope(group, memory)
        cpus = _cpu_selection(os.sched_getaffinity(0))
        os.sched_setaffinity(0, cpus)
        # systemd sets this itself. A test-owned broker must stay under the same budget as the test.
        os.environ.pop("INVOCATION_ID", None)
    except (OSError, subprocess.TimeoutExpired, ValueError) as error:
        return _problem(str(error), "check your Linux user systemd and cgroup memory settings")
    try:
        os.execvp(command[0], command)
    except OSError as error:
        return _problem(str(error), "check the command and its executable path")


if __name__ == "__main__":
    manager, unit_name, memory_bytes, *argv = sys.argv[1:]
    sys.exit(_inside_scope(manager, unit_name, int(memory_bytes), argv))
