"""Reverse imports widen the explicit feature groups. Never use a missing edge to remove a test."""

from __future__ import annotations

import ast
import posixpath
import re
from collections import defaultdict
from pathlib import Path
from functools import lru_cache

ALIASES = {
    "#sdk/jsx-runtime": "page/sdk.js",
    "#sdk": "page/sdk.js",
    **{"#" + name: "page/" + name for name in ("app", "core", "areas", "pages", "shared", "frame", "backgrounds")},
}
IMPORT = re.compile(r"""\b(?:from\s*|import\s*(?:\(\s*)?|require\s*\(\s*)['"]([^'"]+)['"]""")
JS = (".js", ".jsx", ".mjs")


def javascript(path: str, source: str):
    for name in IMPORT.findall(source):
        if name.startswith("."):
            yield posixpath.normpath(posixpath.join(posixpath.dirname(path), name))
        elif name.startswith("#"):
            alias, _, rest = name.partition("/")
            yield ALIASES.get(name) or posixpath.join(ALIASES[alias], rest)


def python(path: str, source: str):
    parents = path.split("/")[:-1]
    for node in ast.walk(ast.parse(source)):
        if isinstance(node, ast.Import):
            for item in node.names:
                yield item.name.replace(".", "/")
        if isinstance(node, ast.ImportFrom):
            base = parents[: len(parents) - node.level + 1] if node.level else []
            if node.module:
                base = [*base, *node.module.split(".")]
            yield "/".join(base)
            for item in node.names:
                yield "/".join([*base, item.name])


@lru_cache(maxsize=4096)
def imports(path, text):
    return tuple(python(path, text) if path.endswith(".py") else javascript(path, text))


def consumers(root: Path, changed: set[str], files: set[str], *, edges=None, read=None) -> set[str]:
    """Follow re-exports, relative imports and the page bundler's aliases without executing the change."""
    if read is None:

        def read(path):
            return (root / path).read_text(encoding="utf-8")

    py = any(name.endswith(".py") for name in changed)
    js = bool(edges) or any(name.endswith(JS) for name in changed)
    return reachable(changed, reverse_imports(files, read, py=py, js=js, edges=edges, changed=changed))


# The browser loads the generated player frame, outside the module graph.
FRAME_INPUTS = {"engine/src/web-annotations/input-owner.js", "engine/src/web-annotations/input-protocol.js"}


def reverse_imports(files, read, *, py, js, edges=None, changed=frozenset()):
    reverse = defaultdict(set)
    if js and "tests/page/frame/player-bootstrap.test.mjs" in files:
        for source in FRAME_INPUTS:
            reverse[source].add("tests/page/frame/player-bootstrap.test.mjs")
    if js and "tests/page/harness.mjs" in files:
        # The harness copies this module into the sandbox using readFileSync.
        reverse["tests/page/sdk-stub.mjs"].add("tests/page/harness.mjs")
    for source, targets in (edges or {}).items():
        reverse[source].update(targets)
    # A fallback includes the first offending path in the plan digest.
    for path in sorted(files):
        if (
            path in changed
            and path.endswith(JS)
            and not (path.startswith("tests/page/") and not path.endswith(".test.mjs"))
        ):
            text = read(path)
            if re.search(r"""\b(?:import|require)\s*\(\s*[^\s'")]""", text):
                raise ValueError(f"computed JavaScript import in {path}")
        if py and path.endswith(".py") and path.startswith(("tests/", "backend/", "tools/")):
            text = read(path)
            if path in changed and re.search(r"\b(?:__import__|import_module)\s*\(", text):
                raise ValueError(f"dynamic Python import in {path}")
            roots = (
                ("", "tools/", "tools/dev/") if path.startswith(("tools/dev/", "tests/tools/dev/")) else ("", "tools/")
            )
            for name in imports(path, text):
                for prefix in roots:
                    for suffix in (".py", "/__init__.py"):
                        reverse[prefix + name + suffix].add(path)
        elif (
            js
            and path.endswith(JS)
            and path.startswith(("engine/src/", "engine/scripts/", "page/", "tests/", "tools/ci/"))
        ):
            for name in imports(path, read(path)):
                for suffix in ("", *JS, "/index.js"):
                    reverse[name + suffix].add(path)
    return reverse


def reachable(changed, reverse):
    seen = changed.copy()
    pending = list(changed)
    while pending:
        for path in reverse.get(pending.pop(), ()):
            if path not in seen:
                seen.add(path)
                pending.append(path)
    return seen
