"""Read-only runner demand report. Never participates in the merge or release verdict."""

import json
import math
import statistics
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

from ci.performance import api, attempt_jobs, executions, seconds


def percentile(samples, fraction):
    values = sorted(v for v in samples if v is not None)
    return values[math.ceil(fraction * len(values)) - 1] if values else None


def peak(rows):
    # Half-open intervals. Release a slot before starting another at the same second.
    points = []
    for row in rows:
        if row["runtime"]:
            points.extend([(row["start"], 1), (row["end"], -1)])
    current = highest = 0
    for _, delta in sorted(points):
        current += delta
        highest = max(highest, current)
    return highest


def summarize(rows):
    apple = [r for r in rows if r["system"] == "Apple"]
    queue = [r["queue"] for r in rows if r["queue"] is not None]
    return dict(
        runner_minutes=round(sum(r["runtime"] or 0 for r in rows) / 60, 1),
        jobs=len(rows),
        peak=peak(rows),
        apple_peak=peak(apple),
        median_queue=statistics.median(queue) if queue else None,
        p95_queue=percentile(queue, 0.95),
    )


def recent():
    # Bound API use. Retry attempts are already covered by the individual run report.
    runs = api("workflows/ci.yml/runs?per_page=100")["workflow_runs"]
    records = []
    groups = defaultdict(list)
    for r in runs:
        if r["run_attempt"] != 1 or r["conclusion"] not in {"success", "failure", "cancelled"}:
            continue
        if r["event"] == "pull_request":
            group = "PR"
        elif r["event"] == "push" and r["head_branch"] == "dev":
            group = "dev"
        else:
            continue
        jobs = attempt_jobs(r["id"], 1)
        rows = executions({1: jobs})
        groups[group].extend(rows)
        groups["Total"].extend(rows)
        if r["conclusion"] == "cancelled":
            groups["Cancelled runs"].extend(rows)
        gate = next((j for j in jobs if j["name"] == "All checks pass"), {})
        failed = min((row["end"] for row in rows if row["status"] not in ("success", "cancelled")), default=None)
        records.append(
            dict(
                run=r["id"],
                group=group,
                result=r["conclusion"],
                first_failure=seconds(r["created_at"], failed),
                gate=seconds(r["created_at"], gate.get("completed_at")),
                **summarize(rows),
            )
        )
        if len(records) == 30:
            break
    return dict(runs=records, groups={name: summarize(rows) for name, rows in groups.items()})


def main():
    report = recent()
    print(f"### CI demand across {len(report['runs'])} recent single-attempt runs\n")
    print("Upstream jobs only. Queue times include scheduler delays. Peaks exclude other workflows.\n")
    print("| Runs | Runner min | Peak | Peak Mac | Queue median (s) | Queue p95 (s) |")
    print("|---|---:|---:|---:|---:|---:|")
    for name, row in report["groups"].items():
        print(
            f"| {name} | {row['runner_minutes']} | {row['peak']} | {row['apple_peak']} | {row['median_queue']} | {row['p95_queue']} |"
        )
    if (report["groups"].get("PR", {}).get("p95_queue") or 0) > 120:
        print("\nPR queue p95 exceeded two minutes.")
    folder = Path("notes/performance")
    folder.mkdir(parents=True, exist_ok=True)
    (folder / "capacity.json").write_text(json.dumps(report, indent=2))


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as exc:
        sys.exit(f"{exc}\nFIX: check repository Actions read access and retry the demand report")
