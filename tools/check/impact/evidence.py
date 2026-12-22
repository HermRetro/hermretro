"""Aggregate observed module use and audit the proposed mirror/import selection on full runs."""

import json
import subprocess
import sys
from collections import defaultdict
from functools import cache
from pathlib import Path

from check import unit_home
from check.common import ROOT
from .planner import select
from .changes import paths, git
from .ownership import candidates, runtime_edges
from . import dependencies


def aggregate(folder, files):
    observed = defaultdict(set)
    for file in sorted(folder.glob("*-*.json")):
        for test, sources in json.loads(file.read_text()).items():
            if test in files:
                for source in sources:
                    if source in files and not source.startswith("tests/"):
                        observed[source].add(test)
    return {src: sorted(tests) for src, tests in sorted(observed.items())}


def audit(root, files, observed):
    edges = runtime_edges(root, files)
    reverse = dependencies.reverse_imports(
        files, lambda p: (root / p).read_text(encoding="utf-8"), py=True, js=True, edges=edges
    )
    gaps = {}
    for source, tests in observed.items():
        related = dependencies.reachable({source}, reverse)
        _, selected = candidates(related, files)
        missing = sorted(set(tests) - set(selected))
        if missing:
            gaps[source] = missing
    return gaps


def selection_gaps(root, files, observed):
    """Test the active policy separately from the proposed import and mirror rules."""
    modules = unit_home.test_modules(root)

    @cache
    def read(name):
        return (root / name).read_text(encoding="utf-8")

    gaps = {}
    for source, tests in observed.items():
        plan = select(root, {source}, files, read=read, modules=modules)
        for test in tests:
            if test.endswith(".py"):
                selected = plan.modules is None or test[:-3].replace("/", ".") in plan.modules
            else:
                suite = plan.engine if test.startswith("tests/engine/") else plan.page
                selected = suite is None or test in suite
            if not selected:
                gaps.setdefault(source, []).append(test)
    return gaps


def main(folder):
    files = paths(ROOT, "ls-files", "-z")
    observed = aggregate(folder, files)
    if not observed:
        raise ValueError("no module coverage recorded")
    gaps = audit(ROOT, files, observed)
    omitted = selection_gaps(ROOT, files, observed)
    data = dict(revision=git(ROOT, "rev-parse", "HEAD").strip(), sources=observed, gaps=gaps, selection_gaps=omitted)
    print(f"Active plans would miss observed tests for {len(omitted)} single-source changes.")
    for source in sorted(omitted)[:10]:
        print(f"    {source!r}  {len(omitted[source])} missing")
    (folder / "impact.json").write_text(json.dumps(data, sort_keys=True))
    print(f"Observed {len(observed)} sources. {len(gaps)} have consumers beyond direct imports and test folders.")
    print("Bundled scenarios are attributed to desktop/plugin.js. Runtime observations never authorize skips.")


if __name__ == "__main__":
    try:
        main(Path("notes/impact"))
    except (OSError, ValueError, KeyError, TypeError, SyntaxError, subprocess.SubprocessError) as exc:
        sys.exit(f"{exc}\nFIX: run unit, engine and page with CI_IMPACT_DIR=notes/impact in a Git checkout")
