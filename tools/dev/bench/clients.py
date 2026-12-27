"""Start benchmark clients as slots open. Only the main thread writes the record."""

from __future__ import annotations

import queue
import signal
import subprocess
import threading
import time
from pathlib import Path

from bench import chat


def launch(prompts: list[Path], profile: str, folder: Path, record: dict, save) -> None:
    active: dict[str, subprocess.Popen] = {}
    finished = queue.SimpleQueue()
    pending = iter(prompts)
    games = record["games"]
    starting = stopping = False

    def wait(name, child):
        finished.put((name, child.wait(), time.time()))

    def stop(*_):
        nonlocal stopping
        stopping = True
        # Let Popen return its handle before entering cleanup.
        if not starting:
            raise SystemExit(1)

    handlers = {sig: signal.signal(sig, stop) for sig in (signal.SIGTERM, signal.SIGINT)}
    try:
        print(f"running {len(games)} games with {record['jobs']} slots: {folder}", flush=True)
        while True:
            while len(active) < record["jobs"] and (prompt := next(pending, None)) is not None:
                name = prompt.stem
                game = games[name]
                with (folder / game["log"]).open("wb") as out:
                    starting = True
                    game["started"] = time.time()
                    child = active[name] = subprocess.Popen(
                        chat.command(prompt, profile, game["session"]),
                        cwd=record["cwd"],
                        stdin=subprocess.DEVNULL,
                        stdout=out,
                        stderr=subprocess.STDOUT,
                    )
                    starting = False
                    if stopping:
                        raise SystemExit(1)
                game["pid"] = child.pid
                save(folder, record)
                threading.Thread(target=wait, args=(name, child), daemon=True).start()
            if not active:
                break
            name, code, ended = finished.get()
            del active[name]
            games[name].update(exit=code, ended=ended)
            save(folder, record)
            print(f"{name}: exited {code}, session {games[name]['session']}", flush=True)
    finally:
        for sig, handler in handlers.items():
            signal.signal(sig, handler)
        for child in active.values():
            if child.poll() is None:
                child.terminate()
        for child in active.values():
            child.wait(30)
