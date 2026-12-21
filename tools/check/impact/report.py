"""The serializable test selection shared by local checks and CI."""

import json
from dataclasses import asdict, dataclass
from check import unit_home
from check.common import ROOT
from .features import JOBS, PARTS


@dataclass(frozen=True)
class Plan:
    areas: list[str]
    reason: str
    checks: list[str]
    jobs: list[str]
    parts: list[str]
    # None means whole suite, [] means the suite was not requested.
    modules: list[str] | None = None
    engine: list[str] | None = None
    page: list[str] | None = None

    def coverage(self, root=ROOT):
        totals = {
            "unit": len(unit_home.test_modules(root)),
            "engine": len(list(root.glob("tests/engine/**/*.test.mjs"))),
            "page": len(list(root.glob("tests/page/**/*test*.mjs"))),
        }
        suites = {"unit": self.modules, "engine": self.engine, "page": self.page}
        return {
            name: {"selected": total if suites[name] is None else len(suites[name]), "total": total}
            for name, total in totals.items()
        }

    def report(self, machine=False) -> str:
        if machine:
            return json.dumps({**asdict(self), "coverage": self.coverage()}, sort_keys=True)

        counts = ", ".join(f"{name} {row['selected']}/{row['total']}" for name, row in self.coverage().items())

        return "\n".join(
            [
                f"Areas: {', '.join(self.areas)} ({self.reason})",
                "Checks: " + ", ".join(self.checks),
                f"Test files selected: {counts}",
                "Jobs: " + ", ".join(self.jobs),
                "Skip: " + (", ".join(j for j in JOBS if j not in self.jobs) or "none"),
                "Acceptance: " + (", ".join(self.parts) or "none"),
            ]
        )


def full(reason: str) -> Plan:
    return Plan(
        ["full"],
        reason,
        ["unit", "bundle", "engine", "lint", "page", "credentials", "scan", "acceptance"],
        list(JOBS),
        list(PARTS),
    )


def explanation(plan, base, machine=False, *, local=True):
    import subprocess

    from check.paths import PAIRED_GENERATED
    from .changes import changes, paths
    from .features import area
    from .ownership import observe

    info = {}
    try:
        names = changes(ROOT, base, local)
        info["paths"] = {n: "generated" if n in PAIRED_GENERATED else area(n) for n in sorted(names)}
        if plan.areas != ["full"]:
            args = ("--others", "--exclude-standard") if local else ()
            files = paths(ROOT, "ls-files", "-z", "--cached", *args)
            info["observation"] = observe(ROOT, names, files)
    except (OSError, ValueError, KeyError, SyntaxError, subprocess.CalledProcessError) as error:
        info["unavailable"] = str(error)
    if machine:
        return json.dumps({**json.loads(plan.report(True)), **info}, sort_keys=True)
    lines = [plan.report()]
    for path, group in info.get("paths", {}).items():
        lines.append(f"{path!r} -> {group}")
    if "observation" in info:
        observation = info["observation"]
        lines.append("Consumers (advisory): " + (", ".join(observation["features"]) or "none"))
        lines.append(f"Direct and mirrored tests (advisory): {len(observation['tests'])}")
    if "unavailable" in info:
        lines.append(f"Dependency evidence unavailable: {info['unavailable']!r}")
    return "\n".join(lines)
