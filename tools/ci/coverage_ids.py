"""Retain compact acceptance evidence. Compare the sharded and sequential suites on the same platform."""

from __future__ import annotations

import json
import os
import platform
import subprocess
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from check.impact.partition import PARTS


SYSTEMS = {
    "ubuntu-latest": ["linux", "x86_64"],
    "macos-latest": ["darwin", "arm64"],
}
GROUPS = PARTS


def comparison_manifest():
    """Fork verification runs the base code and reads the tested merge's JSON as data."""
    if os.environ.get("FORK_MERGE") != "true":
        return None
    blob = os.environ["GITHUB_SHA"] + ":tools/ci/acceptance_ids.json"
    manifest = json.loads(subprocess.check_output(["git", "cat-file", "blob", blob]))
    if not isinstance(manifest, dict) or any(
        not isinstance(manifest.get(group), str) for group in ("startup", *GROUPS)
    ):
        raise ValueError("invalid merge acceptance manifest")
    return manifest


def validate(report, system, part, attempt, *, manifest=None):
    expected = (os.environ["GITHUB_RUN_ID"], os.environ["GITHUB_SHA"], SYSTEMS[system], part, attempt)
    if tuple(report[k] for k in ("run", "sha", "platform", "part", "attempt")) != expected:
        raise ValueError("wrong run, revision, platform, part or producing attempt")
    groups = list(GROUPS) if part == "whole" else [part]
    if report["groups"] != groups:
        raise ValueError("unexpected acceptance groups")
    if manifest is None:
        manifest = json.loads(Path(__file__).with_name("acceptance_ids.json").read_text())
    startup = manifest["startup"].split()
    if part == "compiler":
        # Only the standalone compiler job builds no startup ROMs.
        if startup.count("O3") != 1:
            raise ValueError("expected one O3 startup check in the acceptance manifest")
        startup.remove("O3")
    wanted = startup + [name for group in groups for name in manifest[group].split()]
    found = [row["id"] for row in report["checks"]]
    if len(wanted) != len(set(wanted)) or Counter(found) != Counter(wanted):
        raise ValueError(f"missing {Counter(wanted) - Counter(found)}, extra {Counter(found) - Counter(wanted)}")


def record(evidence: dict) -> dict:
    if evidence["passed"] is not True or evidence["skipped"] or not evidence["checks"]:
        raise ValueError("incomplete acceptance run")
    if any(check["passed"] is not True for check in evidence["checks"]):
        raise ValueError("failed acceptance check")
    report = {
        "run": os.environ["GITHUB_RUN_ID"],
        "attempt": int(os.environ["GITHUB_RUN_ATTEMPT"]),
        "part": os.environ["EXPECTED_PART"],
        "groups": evidence["observations"]["parts"],
        "sha": os.environ["GITHUB_SHA"],
        "platform": [sys.platform, platform.machine()],
        "checks": [{"id": check["id"], "seconds": check["seconds"]} for check in evidence["checks"]],
    }

    validate(report, os.environ["EXPECTED_SYSTEM"], report["part"], report["attempt"])
    return report


def producers(history, system, parts, sha):
    # A successful job copied into a later attempt has a new ID but the same execution interval.
    result = {}
    for part in parts:
        prefix = "Sequential comparison" if part == "whole" else "Integration"
        suffix = "" if part == "whole" else f", {part}"
        name = f"{prefix} / Broker acceptance ({system}{suffix})"
        original = {}
        for number, jobs in sorted(history.items()):
            matches = [j for j in jobs if j["name"] == name]
            if len(matches) > 1:
                raise ValueError(f"ambiguous job {name}")
            if not matches:
                continue
            job = matches[0]
            if job["head_sha"] != sha:
                raise ValueError("unexpected job revision")
            if job["conclusion"] != "success":
                result.pop(part, None)
                continue
            interval = (job["started_at"], job["completed_at"])
            if not all(interval):
                raise ValueError("incomplete job times")
            result[part] = original.setdefault(interval, number)
        if part not in result:
            raise ValueError(f"missing successful job {name}")
    return result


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
        if parts == ["--scheduled"]:
            parts = PARTS

        attempt = int(os.environ["GITHUB_RUN_ATTEMPT"])
        sources = dict.fromkeys(["whole", *parts], 1)
        if attempt > 1:
            from performance import attempt_jobs

            history = {n: attempt_jobs(int(os.environ["GITHUB_RUN_ID"]), n) for n in range(1, attempt + 1)}
            sources = producers(
                history,
                system,
                sources,
                os.environ["JOB_SHA"],
            )

        manifest = comparison_manifest()

        def read(part):
            source = sources[part]
            report = json.loads(Path(f"coverage-{system}-{part}-attempt-{source}/coverage.json").read_text())
            validate(report, system, part, source, manifest=manifest)
            return report

        compare(read("whole"), [read(part) for part in parts])


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except subprocess.SubprocessError as exc:
        sys.exit(f"{exc}\nFIX: check Actions access and retry the coverage attempt lookup")
    except (ValueError, KeyError, OSError) as exc:
        sys.exit(f"{exc}\nFIX: every acceptance part must run the same checks as the sequential suite")
