"""Small, replayable requests for the real emulator. No simulated verdicts."""

import re

NAME = re.compile(r"[A-Za-z]\w{0,31}", re.ASCII)
SELECTOR = re.compile(r"[A-Za-z_]\w*(?:\[\d+\]|\.[a-zA-Z_]\w*)*(?::[iu](?:8|16))?", re.ASCII)


def expected(fields):
    if not isinstance(fields, dict) or not 1 <= len(fields) <= 8:
        raise ValueError("Check 1 to 8 globals at each step.")
    for key, value in fields.items():
        if (
            len(key) > 80
            or not SELECTOR.fullmatch(key)
            or type(value) is not int
            or not -32768 <= value <= 65535
        ):
            raise ValueError(f"Expect a compiled field and a 16-bit integer, got {key}={value!r}")
    return fields


def recipe(text):
    if not isinstance(text, str) or not text.strip() or len(text) > 1500:
        raise ValueError("Use inputs like 'right:20 right+a:6 -:10'.")
    return text


class Checks:
    def _add(self, name, result):
        if not NAME.fullmatch(name) or name in self.checks or len(self.checks) >= 4:
            raise ValueError(f"{name}: use up to four distinct short check names")
        self.checks[name] = result
        return self

    def check(self, name, inputs, *, screen=False, **fields):
        return self.route(name, (inputs, fields), screen=screen)

    def route(self, name, *steps, screen=False):
        if not 1 <= len(steps) <= 8:
            raise ValueError(f"{name}: use 1 to 8 (inputs, expectations) pairs")
        return self._add(
            name,
            dict(steps=[dict(inputs=recipe(i), expect=expected(e)) for i, e in steps], screen=bool(screen)),
        )

    def goal(self, name, moves, expect, *, setup=None, depth=12, screen=False):
        if not 1 <= len(moves) <= 12 or not 1 <= depth <= 32:
            raise ValueError(f"{name}: use 1 to 12 move choices and a depth of 1 to 32")
        result = dict(
            moves=[recipe(m) for m in moves], expect=expected(expect), depth=depth, screen=bool(screen)
        )
        if setup is not None:
            result["setup"] = recipe(setup)
        return self._add(name, result)
