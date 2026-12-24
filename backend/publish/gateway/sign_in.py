"""One GitHub sign-in at a time, run and stored by the CLI. Only its one-time code passes through here, in memory,
to the holder of the sign-in's handle."""

from __future__ import annotations

import os
import re
import secrets
import subprocess
import threading

from ...library.gateway import JobError
from .. import publish_github

URL = "https://github.com/login/device"
# The CLI gives up when its code expires, after 15 minutes.
LIFETIME = 16 * 60
TERMINATE_WAIT = 5
MAX_LINE_BYTES = 4096
CODE = re.compile(rb"[Oo]ne-time code[ :(]+([A-Z0-9]{4}-[A-Z0-9]{4})\b")
PLAIN_TEXT = b"saved in plain text"


def command(gh: str) -> list[str]:
    return [gh, "auth", "login", "--hostname", publish_github.HOST, "--web"]


class SignIn:
    def __init__(self, gh: str):
        self.handle = secrets.token_hex(16)
        self._state = "waiting"
        self._code = None
        self._plain_text = False
        self._child = subprocess.Popen(
            command(gh),
            env=publish_github.environment_for(False, os.environ.copy()),
            stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
        )
        self._timer = threading.Timer(LIFETIME, self.stop)
        self._timer.daemon = True
        self._timer.start()
        threading.Thread(target=self._follow, name="hermretro-github-sign-in", daemon=True).start()

    def _follow(self) -> None:
        with self._child as child:
            while line := child.stdout.readline(MAX_LINE_BYTES):
                if match := CODE.search(line):
                    self._code = match[1].decode()
                self._plain_text = self._plain_text or PLAIN_TEXT in line
        self._timer.cancel()
        self._state = "failed" if child.returncode else "done"
        self._code = None

    def stop(self) -> None:
        self._timer.cancel()
        self._child.terminate()
        try:
            self._child.wait(TERMINATE_WAIT)
        except subprocess.TimeoutExpired:
            self._child.kill()
            self._child.wait()

    def status(self) -> dict:
        code = self._code
        if self._state == "waiting":
            return {"state": "waiting", **({"code": code, "url": URL} if code else {})}
        return {"state": self._state, "plainText": self._plain_text}


_lock = threading.Lock()
_current: SignIn | None = None


def _drop() -> None:
    global _current
    if _current:
        _current.stop()
        _current = None


def _held(handle) -> SignIn | None:
    current = _current
    return current if current and current.handle == handle else None


def start() -> dict:
    global _current
    # Stopped before the account is read: one approved in between would add an account beside the active one.
    with _lock:
        _drop()
    try:
        gh = publish_github.cli()
        publish_github.identity()
        return {"ok": True, "signedIn": True}
    except publish_github.GitHubError as error:
        if error.code != "GH_SIGNED_OUT":
            raise JobError(error.code, error.message) from error
    with _lock:
        _drop()
        _current = SignIn(gh)
        return {"ok": True, "signIn": _current.handle}


def status(handle) -> dict:
    current = _held(handle)
    return {"ok": True, **(current.status() if current else {"state": "gone"})}


def cancel(handle) -> dict:
    with _lock:
        if _held(handle):
            _drop()
    return {"ok": True}
