"""Advisory Actions history. No output from here is used to qualify a release."""

from __future__ import annotations

import html
import json
import os
import re
import statistics
import subprocess
import sys
from collections import Counter, defaultdict
from datetime import datetime
from pathlib import Path

# Seconds, including runner setup. Keep warnings distinct from timeouts and qualification.
BUDGETS = {"Apple": 600, "Linux": 420}
WORK = (
    "python tools/check.py",
    "CLI, Desktop",
    "Setup, build",
    "hermes plugins validate",
    "python tools/ci/clean_install",
)
AGGREGATES = {
    "All checks pass",
    "Release ready",
    "Report the night",
    "Performance report",
}


def seconds(start, end):
    if not start or not end:
        return None
    elapsed = (datetime.fromisoformat(end) - datetime.fromisoformat(start)).total_seconds()
    return round(elapsed) if elapsed >= 0 else None


def system(name):
    name = name.removeprefix("Rehearsal / ")
    if "macos" in name.lower() or name.startswith("Apple"):
        return "Apple"
    return "Linux"


def canonical(name):
    return re.sub(r"^Update from [a-f0-9]{40}$", "Update from stable", name)


def classify(job):
    if job["conclusion"] != "failure":
        return job["conclusion"]
    failed = [step["name"] for step in job.get("steps", []) if step.get("conclusion") == "failure"]
    if failed == ["Set up job"]:
        return "runner setup"
    if any("acceptance" in name for name in failed):
        return "acceptance"
    return "failure"


def executions(attempts):
    """GitHub reissues successful jobs with fresh IDs and timestamps from the original execution."""
    rows = []
    successes = set()
    failures = set()
    for attempt, jobs in sorted(attempts.items()):
        for job in jobs:
            start, end = job.get("started_at"), job.get("completed_at")
            name = job["name"]
            if name in AGGREGATES or name.endswith("/ Performance report") or job["conclusion"] == "skipped" or not end:
                continue
            key = (name, job["head_sha"])
            identity = (*key, start, end)
            status = classify(job)
            if status == "success":
                if identity in successes:
                    continue
                successes.add(identity)
                if key in failures:
                    status = "recovered"
            else:
                failures.add(key)
            work = next(
                (s["started_at"] for s in job.get("steps", []) if s.get("started_at") and s["name"].startswith(WORK)),
                None,
            )
            rows.append(
                dict(
                    name=canonical(name),
                    system=system(name),
                    attempt=attempt,
                    status=status,
                    queue=seconds(job.get("created_at"), start),
                    setup=seconds(start, work),
                    runtime=seconds(start, end),
                    start=start,
                    end=end,
                    id=job["id"],
                )
            )
    return rows


def api(path):
    repo = os.environ["GITHUB_REPOSITORY"]
    data = subprocess.check_output(["gh", "api", f"repos/{repo}/actions/{path}"], text=True, timeout=8)
    return json.loads(data)


def attempt_jobs(run, attempt):
    jobs = []
    for page in range(1, 11):
        result = api(f"runs/{run}/attempts/{attempt}/jobs?per_page=100&page={page}")
        jobs.extend(result["jobs"])
        if len(jobs) == result["total_count"]:
            return jobs
        if not result["jobs"]:
            break
    raise ValueError("incomplete attempt history")


def repeats_pull_request(jobs):
    """A merge its pull request already proved runs the repository tests alone (selection.py) and is no sample."""
    return any(job["name"] == "Install scan" and job["conclusion"] == "skipped" for job in jobs)


def baseline(workflow, current):
    # Compare like workflows. Rehearsals and real qualification have different critical paths.
    event = os.environ["GITHUB_EVENT_NAME"]
    path = f"workflows/{workflow}.yml/runs?event={event}&per_page=20"
    if workflow != "release" and event != "pull_request":
        path += "&branch=dev"
    runs = api(path)["workflow_runs"]
    samples = defaultdict(list)
    incidents = Counter()
    history = [
        r
        for r in runs
        if r["id"] < current
        and r["conclusion"] in ("success", "failure")
        and (r.get("head_repository") or {}).get("full_name") == os.environ["GITHUB_REPOSITORY"]
    ]
    sampled = 0
    for run in history:
        if sampled == 6:
            break
        jobs = attempt_jobs(run["id"], 1)
        short = repeats_pull_request(jobs)
        sampled += not short
        for row in executions({1: jobs}):
            if row["status"] == "runner setup":
                incidents[row["name"]] += 1
            if (
                not short
                and run["run_attempt"] == 1
                and run["conclusion"] == "success"
                and row["status"] == "success"
                and row["runtime"]
            ):
                samples[row["name"]].append(row["runtime"])
    return samples, incidents


def assess(rows, samples, incidents):
    for row in rows:
        history = samples.get(row["name"], [])
        typical = round(statistics.median(history)) if len(history) >= 3 else None
        row.update(
            median=typical,
            samples=len(history),
            previous_setup_failures=incidents.get(row["name"], 0),
        )
        flags = []
        if row["runtime"] is not None:
            if row["runtime"] > BUDGETS[row["system"]]:
                flags.append("over budget")
            if typical and row["runtime"] > max(typical * 1.3, typical + 60):
                flags.append("regression")
        if row["previous_setup_failures"] and row["status"] == "runner setup":
            flags.append("repeated infrastructure failure")
        if row["status"] == "recovered":
            flags.append("passed on retry")
        row["flags"] = flags


def timeline(rows, created):
    """Critical path through observed dependencies, including delays between jobs."""
    path = []
    for attempt in sorted({r["attempt"] for r in rows}):
        batch = [r for r in rows if r["attempt"] == attempt]
        last = max(batch, key=lambda r: r["end"])
        # The final comparison depends on all Linux acceptance jobs, including the sequential run.
        if last["name"] == "Compare Linux acceptance IDs":
            preceding = [r for r in batch if "Broker acceptance" in r["name"]]
            if preceding:
                path.append(max(preceding, key=lambda r: r["end"]))
        target = path[-1] if path and path[-1]["attempt"] == attempt else last
        if target["name"].startswith(("Compatibility /", "Installed studio", "Apple unit", "latest-hermes /")):
            prefix = ("Candidate revisions", "Pin newest Hermes")
        elif target["name"].startswith(
            (
                "Integration / Broker acceptance (ubuntu",
                "Sequential comparison / Broker acceptance (ubuntu",
                "Update from ",
            )
        ):
            prefix = ("What the change needs", "Finish a fork")
        else:
            prefix = ("Finish a fork",)
        parents = [r for r in batch if r["name"].startswith(prefix) and r["end"] <= (target["start"] or "")]
        if parents:
            index = len(path) - int(target is not last)
            path.insert(index, max(parents, key=lambda r: r["end"]))
        path.append(last)
    for row in rows:
        row["critical"] = row in path
        row["offset"] = seconds(created, row["start"])
    return path


def display(value):
    return "—" if value is None else str(value)


def render(rows, created):
    queues = sorted(r["queue"] for r in rows if r["queue"] is not None)
    if queues:
        print(
            f"Runner minutes {sum(r['runtime'] or 0 for r in rows) / 60:.1f} · queue median {statistics.median(queues):g}s · p95 {queues[(95 * len(queues) - 1) // 100]}s\n"
        )
    path = timeline(rows, created)
    elapsed = seconds(created, path[-1]["end"]) if path else None
    heading = f"Last upstream completion at {display(elapsed)} s · " + " → ".join(
        f"A{r['attempt']} {r['name']}" for r in path
    )
    print("## CI performance\n")
    print(heading.replace("|", "\\|"))
    print("\nTimes in seconds. Setup is included in runtime. Median uses successful first runs only.\n")
    columns = [
        "Attempt",
        "Job",
        "Result",
        "Queue",
        "Setup",
        "Runtime",
        "Median",
        "Samples",
        "Prior setup failures",
        "Advisories",
    ]
    print("|" + "|".join(columns) + "|\n|" + "---|" * len(columns))
    body = []
    for row in sorted(rows, key=lambda r: (r["attempt"], r["start"] or "")):
        cells = [
            row[k]
            for k in (
                "attempt",
                "name",
                "status",
                "queue",
                "setup",
                "runtime",
                "median",
                "samples",
                "previous_setup_failures",
            )
        ]
        cells.append(", ".join(row["flags"]))
        print("|" + "|".join(display(x).replace("|", "\\|") for x in cells) + "|")
        bar = ""
        if elapsed and row["offset"] is not None and row["runtime"] is not None:
            bar = f'<i style="margin-left:{100 * row["offset"] / elapsed:.2f}%;width:{100 * row["runtime"] / elapsed:.2f}%"></i>'
        body.append(
            f'<tr data-system="{row["system"]}" class="{"critical" if row["critical"] else ""}">'
            + "".join(f"<td>{html.escape(display(x))}</td>" for x in cells)
            + f"<td>{bar}</td></tr>"
        )
    return (
        """<!doctype html><meta charset="utf-8"><title>CI performance</title>
<style>body{font:15px system-ui;background:#101923;color:#ecf6fa;margin:3vw}td,th{padding:9px;border-bottom:1px solid #375064;text-align:left}
table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}th{color:#95b7d1}td:last-child{min-width:180px}
i{display:block;background:#62dbc8;height:14px;min-width:1px}.critical{background:#203649}.critical i{background:#ffc67a}
select{padding:.5em}p{max-width:90ch;line-height:1.5}</style><h1>CI performance</h1>
<p>"""
        + html.escape(heading)
        + """</p><p>Seconds from workflow creation. Gold marks the last dependency chain per attempt.
Runtime includes setup. Dashes indicate unavailable measurements.</p>
<select aria-label="Platform" onchange="for(const r of document.querySelectorAll('tbody tr')) r.hidden=!!this.value &amp;&amp; r.dataset.system!==this.value">
<option value="">All platforms</option><option>Apple</option><option>Linux</option></select>
<table><thead><tr>"""
        + "".join(f"<th>{c}</th>" for c in columns + ["Timeline"])
        + "</tr></thead><tbody>"
        + "".join(body)
        + "</tbody></table>"
    )


def main():
    run = int(os.environ["GITHUB_RUN_ID"])
    attempt = int(os.environ["GITHUB_RUN_ATTEMPT"])
    meta = api(f"runs/{run}")
    rows = executions({i: attempt_jobs(run, i) for i in range(1, attempt + 1)})
    samples, incidents = {}, {}
    try:
        samples, incidents = baseline(os.environ["PERFORMANCE_WORKFLOW"], run)
    except (ValueError, KeyError, OSError, subprocess.SubprocessError):
        print("Historical timings unavailable.")
    assess(rows, samples, incidents)
    folder = Path("notes/performance")
    folder.mkdir(parents=True, exist_ok=True)
    (folder / "index.html").write_text(render(rows, meta["created_at"]))
    (folder / "jobs.json").write_text(json.dumps(rows, indent=2))


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        sys.exit(f"{error}\nFIX: check read access to the run and its job attempts")
