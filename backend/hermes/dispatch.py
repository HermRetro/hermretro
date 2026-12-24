"""Keep a human approval request and its eventual dispatch in the same plugin activation."""

import json
import threading
from collections import OrderedDict
from contextlib import contextmanager


def changed():
    return json.dumps(
        {
            "error": "HermRetro reloaded before the tool ran.",
            "code": "TOOL_CHANGED",
            "dispatched": False,
            "nextStep": "Stop. A new call requires a fresh check of the tool and its approvals.",
        }
    )


def _arguments(name, args, session):
    return name, session or "", json.dumps(args, sort_keys=True, ensure_ascii=False, allow_nan=False)


def _request(event):
    return event.session_id or "", event.tool_call_id or "", event.tool_name


class Approvals:
    """An intent is never permission. Only Hermes can resume execution after its approval gate.

    The SDK gives the hook and execution middleware a call ID. The handler gets only the
    session and arguments, sometimes on another thread. Let one matching handler run during
    that continuation. A replacement activation has neither the intent nor the continuation.
    """

    def __init__(self):
        self.lock = threading.Lock()
        self.pending = OrderedDict()
        self.running = {}

    def proposed(self, event):
        with self.lock:
            self.pending[_request(event)] = _arguments(event.tool_name, event.args, event.session_id)
            # A cancelled turn can disappear without a finished event. Eviction only refuses.
            if len(self.pending) > 256:
                self.pending.popitem(last=False)

    def finished(self, event):
        with self.lock:
            self.pending.pop(_request(event), None)

    @contextmanager
    def executing(self, event):
        key = _arguments(event.tool_name, event.args, event.session_id)
        with self.lock:
            allowed = self.pending.pop(_request(event), None) == key and key not in self.running
            if allowed:
                self.running[key] = True
        try:
            yield allowed
        finally:
            if allowed:
                with self.lock:
                    self.running.pop(key, None)

    def consume(self, name, args, session):
        key = _arguments(name, args, session)
        with self.lock:
            if not self.running.get(key):
                return False
            self.running[key] = False
            return True
