"""Map changes to feature tests. Suite reductions across dynamic boundaries stay advisory."""

import ast
import re
from collections import defaultdict
from pathlib import PurePosixPath

from . import dependencies
from check.paths import PAIRED_GENERATED


def declarations(path, text):
    """Use literal declarations, as enforced by the boundary and RPC checks."""
    for node in ast.walk(ast.parse(text, path)):
        if not isinstance(node, ast.Call) or not node.args:
            continue
        name = getattr(node.func, "id", None) or getattr(node.func, "attr", None)
        arg = node.args[0]
        if name in {"rpc", "on", "emit"} and isinstance(arg, ast.Constant) and isinstance(arg.value, str):
            yield name, arg.value


def runtime_edges(root, files):
    """Each producer can affect every subscriber, even when neither imports the other."""
    consumers = defaultdict(set)
    emitters = defaultdict(set)
    callers = defaultdict(set)
    handlers = defaultdict(set)
    for path in files:
        if path.startswith("backend/") and path.endswith(".py"):
            for kind, name in declarations(path, (root / path).read_text(encoding="utf-8")):
                if kind == "rpc":
                    handlers["RPC_" + name.upper()].add(path)
                elif kind == "on":
                    consumers[name].add(path)
                else:
                    emitters[name].add(path)
        if path.startswith("page/") and path.endswith(dependencies.JS) and path != "page/core/rpc-names.js":
            for word in re.findall(r"\bRPC_[A-Z0-9_]+\b", (root / path).read_text(encoding="utf-8")):
                callers[word].add(path)
    edges = defaultdict(set)
    for sources, targets in [(emitters, consumers), (handlers, callers)]:
        for key, paths in sources.items():
            for path in paths:
                edges[path].update(targets[key])
    return edges


def owner(path):
    parts = PurePosixPath(path).parts
    if path.startswith(("page/pages/", "page/areas/", "engine/src/")) and len(parts) > 3:
        return "/".join(parts[:3])
    if path.startswith("tools/dev/") and len(parts) > 3:
        return "/".join(parts[:3])
    if path.startswith("backend/") and len(parts) > 2:
        return "/".join(parts[:2])
    return None


def candidates(related, files):
    """Include direct test imports and whole mirrored feature folders."""
    owners = sorted({name for path in related if (name := owner(path))})
    prefixes = tuple("tests/" + name.replace("engine/src/", "engine/") + "/" for name in owners)
    tests = sorted(
        p
        for p in files
        if (p in related or p.startswith(prefixes))
        and p.startswith("tests/")
        and (p.endswith(".test.mjs") or p.endswith(".py") and PurePosixPath(p).name.startswith("test"))
    )
    return owners, tests


def isolated_test(path, text, prefix):
    """Only omit direct module tests. Keep scenarios, file readers, fixtures and server clients."""
    if re.search(r"""\b(?:require|import)\s*\(\s*[^\s'"\)]|\b(?:process|fetch|eval|Function)\b""", text):
        return False
    refs = dependencies.IMPORT.findall(text)
    if any(not ref.startswith((".", "#", "node:assert", "node:test")) for ref in refs):
        return False
    imports = set(dependencies.javascript(path, text)) - {"tests/page/aliases.mjs"}
    return bool(imports) and "engine/src/entry.js" not in imports and all(ref.startswith(prefix) for ref in imports)


def direct_suite(suite, sources, related, files, read):
    """A missing mirror or a shared input keeps the whole suite."""
    prefix = "page/pages/" if suite == "page" else "engine/src/"
    if not sources or not all(p.startswith(prefix) and p.endswith(dependencies.JS) and owner(p) for p in sources):
        return None
    tests = {p for p in files if p.startswith("tests/" + suite + "/") and p.endswith(".test.mjs")}
    for feature in {owner(p) for p in sources}:
        folder = "tests/" + feature.replace("engine/src/", "engine/") + "/"
        if not any(p.startswith(folder) for p in tests):
            return None
    _, affected = candidates(related, files)
    keep = set(affected)
    selected = sorted(p for p in tests if p in keep or not isolated_test(p, read(p), prefix))
    return selected if selected and len(selected) < len(tests) else None


def observe(root, names, files):
    source = names - PAIRED_GENERATED.keys()
    edges = runtime_edges(root, files) if any(p.startswith("backend/") for p in source) else {}
    related = dependencies.consumers(root, source, files, edges=edges)
    owners, tests = candidates(related, files)
    return {"features": owners, "tests": tests, "consumers": sorted(related - source)}
