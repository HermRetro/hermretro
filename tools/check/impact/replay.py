"""Replay the checkout's rules over Git objects. Never import or check out historical code."""

import json
from collections import Counter
from functools import lru_cache
from pathlib import Path
from subprocess import PIPE, Popen

from check import unit_home
from check.common import ROOT
from ci import changes, selection

from .changes import git
from .planner import select
from .report import full


def historical(root, rev, read_blob):
    old = rev + "^"
    tree = {}
    for record in git(root, "ls-tree", "-rz", rev).split("\0"):
        if record:
            meta, path = record.split("\t", 1)
            mode, _, oid = meta.split()
            tree[path] = (mode, oid)
    names = set(git(root, "diff", "--no-ext-diff", "--no-renames", "--name-only", "-z", old, rev, "--").split("\0")) - {
        ""
    }
    for name in sorted(names):
        if name not in tree or tree[name][0] == "120000":
            return full(f"removed, moved or linked {name!r}"), names

    def read(path):
        mode, oid = tree[path]
        if mode not in {"100644", "100755"}:
            raise ValueError("non-regular source")
        return read_blob(oid)

    tests = (Path(p) for p in tree if p.startswith("tests/") and Path(p).match("test*.py"))
    modules = unit_home.discover(tests, lambda p: p.as_posix() in tree)
    return select(root, names, set(tree), read=read, modules=modules), names


def replay(ref, count):
    head = git(ROOT, "rev-parse", "--verify", "--end-of-options", ref + "^{commit}").strip()
    revisions = git(ROOT, "rev-list", "--first-parent", "--min-parents=1", f"--max-count={count}", head).splitlines()
    with Popen(["git", "cat-file", "--batch"], cwd=ROOT, stdin=PIPE, stdout=PIPE) as cat:

        @lru_cache(maxsize=4096)
        def read(oid):
            cat.stdin.write((oid + "\n").encode())
            cat.stdin.flush()
            sha, kind, size = cat.stdout.readline().split()
            if kind != b"blob" or sha.decode() != oid:
                raise ValueError("unexpected Git object")
            data = cat.stdout.read(int(size))
            if cat.stdout.read(1) != b"\n":
                raise ValueError("truncated blob")
            return data.decode()

        for rev in revisions:
            plan, names = historical(ROOT, rev, read)
            if names == {"plugin.yaml"} and not changes.needs_engine(rev + "^", rev):
                plan = selection.version_plan(plan)
            mode = changes.hermes_checks(rev + "^", rev) if plan.areas != ["full"] else "full"
            yield dict(
                revision=rev,
                areas=plan.areas,
                reason=plan.reason,
                unit=plan.modules is None,
                page=plan.page is None,
                engine=plan.engine is None
                or len(plan.engine)
                == sum(
                    p.startswith("tests/engine/") and p.endswith(".test.mjs")
                    for p in git(ROOT, "ls-tree", "-rz", "--name-only", rev, "tests/engine/").split("\0")
                ),
                parts=plan.parts,
                hermes=selection.hermes_mode(plan, mode),
                rehearsal=any(n.startswith(selection.REHEARSE) for n in names),
            )


def report(ref, count, machine):
    rows = list(replay(ref, count))
    if not rows:
        raise ValueError("no first-parent history available")
    totals = Counter()
    for r in rows:
        for key in ("unit", "page", "engine", "rehearsal"):
            totals[key] += int(r[key])
        totals["full"] += int(r["areas"] == ["full"])
        totals["all acceptance"] += int(len(r["parts"]) == len(selection.impact.PARTS))
        totals["full Hermes"] += int(r["hermes"] == "full")
    if machine:
        return json.dumps(dict(totals=totals, changes=rows), sort_keys=True)
    return "\n".join(
        [
            f"Replayed {len(rows)} changes as internal PRs",
            *(f"{k}: {v}" for k, v in totals.items()),
            *(f"{r['revision'][:9]}  {', '.join(r['areas'])}  {r['reason']}" for r in rows),
        ]
    )
