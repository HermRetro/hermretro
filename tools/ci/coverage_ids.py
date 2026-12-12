"""Retain compact acceptance evidence. Compare the sharded and sequential suites on the same platform."""

from __future__ import annotations

import json
import os
import platform
import sys
from pathlib import Path


def record(evidence: dict) -> dict:
    if evidence["passed"] is not True or evidence["skipped"] or not evidence["checks"]:
        raise ValueError("incomplete acceptance run")
    if any(check["passed"] is not True for check in evidence["checks"]):
        raise ValueError("failed acceptance check")
    return {
        "sha": os.environ["GITHUB_SHA"],
        "platform": [sys.platform, platform.machine()],
        "checks": [{"id": check["id"], "seconds": check["seconds"]} for check in evidence["checks"]],
    }


def compare(whole: dict, parts: list[dict]) -> None:
    expected = {item["id"] for item in whole["checks"]}
    seen = set()
    for part in parts:
        if (whole["sha"], whole["platform"]) != (part["sha"], part["platform"]):
            raise ValueError("the acceptance revision or platform changed")
        if not part["checks"]:
            raise ValueError("empty acceptance part")
        seen.update(item["id"] for item in part["checks"])
    if not expected or expected != seen:
        raise ValueError(f"missing {sorted(expected - seen)}, unexpected {sorted(seen - expected)}")
    print(f"{whole['platform']} at {whole['sha']}: all {len(expected)} acceptance IDs match")


def main(args: list[str]) -> None:
    if args == ["record"]:
        folder = Path("notes/evidence")
        report = record(json.loads((folder / "broker-acceptance.json").read_text()))
        (folder / "coverage.json").write_text(json.dumps(report))
    else:
        system, *parts = args

        def read(part):
            return json.loads(Path(f"coverage-{system}-{part}/coverage.json").read_text())

        compare(read("whole"), [read(part) for part in parts])


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except (ValueError, KeyError, OSError) as exc:
        sys.exit(f"{exc}\nFIX: every acceptance part must run the same checks as the sequential suite")
