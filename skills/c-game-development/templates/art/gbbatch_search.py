"""Resume local, deterministic searches between successful project_script calls."""

import json
import time
from pathlib import Path


def batch(path, key, initial, step, *, seconds=12, limit=None):
    """step(state) returns (next JSON state, done). Use a new key when inputs change."""
    if not 0 < seconds <= 15 or (limit is not None and limit < 1):
        raise ValueError("Use up to 15 seconds and a positive optional step limit.")
    path = Path(path)
    state = initial
    if path.exists():
        saved = json.loads(path.read_text(encoding="utf-8"))
        if saved["key"] != key:
            raise ValueError("Choose a new checkpoint path for changed inputs.")
        if saved["done"]:
            return saved
        state = saved["state"]
    deadline = time.monotonic() + seconds
    count = 0
    while True:
        state, done = step(state)
        count += 1
        if done or time.monotonic() >= deadline or (limit is not None and count >= limit):
            break
    record = {"key": key, "state": state, "done": bool(done)}
    raw = json.dumps(record, allow_nan=False, separators=(",", ":"))
    if json.loads(raw) != record:
        raise ValueError("Use JSON state with string keys and lists.")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(raw, encoding="utf-8")
    return record
