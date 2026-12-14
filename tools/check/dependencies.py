"""Reverse imports widen the explicit feature groups. Never use a missing edge to remove a test."""

from __future__ import annotations

import ast
import posixpath
import re
from collections import defaultdict
from pathlib import Path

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


def consumers(root: Path, changed: set[str], files: set[str]) -> set[str]:
    """Follow re-exports, relative imports and the page bundler's aliases without executing the change."""
    reverse = defaultdict(set)
    py = any(name.endswith(".py") for name in changed)
    js = any(name.endswith(JS) for name in changed)
    for path in files:
        if path in changed and path.endswith(JS):
            text = (root / path).read_text(encoding="utf-8")
            if re.search(r"""\b(?:import|require)\s*\(\s*[^\s'")]""", text):
                raise ValueError("computed JavaScript import")
        if py and path.endswith(".py") and path.startswith(("tests/", "backend/", "tools/")):
            text = (root / path).read_text(encoding="utf-8")
            if path in changed and re.search(r"\b(?:__import__|import_module)\s*\(", text):
                raise ValueError("dynamic Python import")
            for name in python(path, text):
                for prefix in ("", "tools/"):
                    for suffix in (".py", "/__init__.py"):
                        reverse[prefix + name + suffix].add(path)
        elif js and path.endswith(JS) and path.startswith(("engine/src/", "page/", "tests/")):
            for name in javascript(path, (root / path).read_text(encoding="utf-8")):
                for suffix in ("", *JS, "/index.js"):
                    reverse[name + suffix].add(path)
    seen = changed.copy()
    pending = list(changed)
    while pending:
        for path in reverse.get(pending.pop(), ()):
            if path not in seen:
                seen.add(path)
                pending.append(path)
    return seen
