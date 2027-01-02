from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from check.common import ROOT, Skip, shipped_files, short_tmp, tail
from check.credentials import probe_sources, verify_probes
from check.rule9 import check_surfaces, public_candidates, reviewed_imports

SCAN = """
import json, sys
from pathlib import Path
sys.path.insert(0, sys.argv[1])
from tools.plugin_guard import scan_plugin
# Hermes's catalog job uses GNU grep and xargs. Its default arguments apply no repository exceptions.
surfaces = None
if sys.platform == "linux":
    from hermes_cli.plugin_validate_core_override import core_override_findings
    from hermes_cli.plugin_validate_private_imports import private_attribute_findings, private_import_findings
    from hermes_cli.plugin_sdk.admission import sdk_issues
    root = Path(sys.argv[2])
    for package in (root, root / "skills"):
        issues = sdk_issues(package)
        if issues:
            sys.exit("Marketplace Python SDK check failed in " + package.name + ": " + ", ".join(issues))
    surfaces = {"overrides": core_override_findings(root), "imports": private_import_findings(root),
                "attributes": private_attribute_findings(root)}
    # Only the promotion notice is advisory. The upstream private findings above remain mandatory.
    try:
        from hermes_cli.plugin_validate_private_imports import is_public_import
        public = [key for key, args in json.loads(sys.argv[4]).items() if is_public_import(*args)]
        if public:
            surfaces["public"] = public
    except Exception:
        surfaces["public_check_failed"] = True
    # Hermes omits tests from plugin warnings. Check the integration fixtures separately
    # with the same upstream classifier, retaining each original repo-relative path.
    integration = root / "tests/integration"
    if integration.is_dir():
        for kind, find in (("imports", private_import_findings), ("attributes", private_attribute_findings)):
            surfaces[kind].extend("tests/integration/" + site for site in find(integration))
    sys.path.insert(0, str(Path(sys.argv[1]) / "scripts" / "ci"))
    from catalog_validate_pinned_entries import EntryRejected, _check_self_updater
    sys.path.insert(0, str(Path(sys.argv[1]) / "scripts"))
    from scan_plugin_payloads import scan as scan_payloads
    from hermes_cli.plugin_validate_desktop import desktop_surface_hits, desktop_review_findings
    desktop = desktop_surface_hits(sys.argv[2]) + desktop_surface_hits(sys.argv[2], desktop_review_findings)
    if desktop:
        sys.exit("Marketplace Desktop SDK check failed: " + ", ".join(desktop))
    problems = scan_payloads(Path(sys.argv[2]))
    if problems:
        sys.exit("Marketplace payload check failed: " + ", ".join(problems))
    # The upstream checker treats a failed grep like an empty result. Prove it can detect a match.
    (Path(sys.argv[3]) / "updater.mjs").write_text("fetch('releases/latest'); writeFile(path, data)", encoding="utf-8")
    try:
        _check_self_updater(sys.argv[3])
    except EntryRejected:
        pass
    else:
        sys.exit("Marketplace self-updater probe missed the sample. Check GNU grep, xargs and timeout.")
    try:
        _check_self_updater(sys.argv[2])
    except EntryRejected as error:
        sys.exit(f"Marketplace self-updater check failed: {error}")
result = scan_plugin(Path(sys.argv[2]))
bad = [{"severity": f.severity, "id": f.pattern_id, "file": f.file, "line": getattr(f, "line", None)}
       for f in result.findings if f.severity in ("high", "critical")]
probes = scan_plugin(Path(sys.argv[3]))
flagged = [(f.file, f.pattern_id, f.severity) for f in probes.findings if f.severity in ("high", "critical")]
print(json.dumps({"verdict": result.verdict, "findings": len(result.findings), "bad": bad, "probes": flagged, "surfaces": surfaces}))
"""


ENVIRONMENT = """
import os
import sys
from pathlib import Path
sys.path.insert(0, sys.argv[1])
from pm.environments import committed_venv, owning_home_root, venv_python
source = Path(sys.argv[1])
owner = owning_home_root(source)
if owner:
    os.environ["HERMES_HOME"] = str(owner)
environment = committed_venv(source)
print(venv_python(environment) if environment else "")
"""


def scanner_python(source: Path) -> str:
    """The record an installed Hermes keeps is only read: starting Hermes instead could repair or update the install."""
    if not (source / "pm" / "environments.py").is_file():
        return sys.executable
    asked = subprocess.run([sys.executable, "-I", "-c", ENVIRONMENT, str(source)], text=True, capture_output=True)
    if asked.returncode:
        raise AssertionError(
            tail(asked.stderr) + f"\nFIX: the package environment of the Hermes at {source} cannot be read: "
            "`hermes pm repair`, or pass --hermes-source"
        )
    return asked.stdout.strip() or sys.executable


def run_scan(source: Path, target: Path) -> subprocess.CompletedProcess:
    python = scanner_python(source)
    try:
        with tempfile.TemporaryDirectory(prefix="hermretro-probes-", dir=short_tmp()) as tmp:
            for name, source_bytes in probe_sources().items():
                (Path(tmp) / name).write_bytes(source_bytes)
            return subprocess.run(
                [python, "-I", "-c", SCAN, str(source), str(target), tmp, json.dumps(reviewed_imports())],
                text=True,
                capture_output=True,
            )
    except OSError as error:
        raise AssertionError(
            f"{error}\nFIX: the Python of the Hermes at {source} cannot start: `hermes pm repair`, or pass --hermes-source"
        ) from error


def check_admission(args) -> str:
    """Run the same isolated registration checks as the compatibility workflow."""
    source = Path(args.hermes_source or os.environ.get("HERMES_SOURCE") or Path.home() / ".hermes/hermes-agent")
    python = os.environ.get("HERMES_RUNTIME_PY") or scanner_python(source)
    try:
        result = subprocess.run(
            [python, "-I", "-B", str(ROOT / "tests/integration/hermes/sdk_admission.py")],
            cwd=ROOT,
            capture_output=True,
            text=True,
            timeout=420,
        )
    except (OSError, subprocess.TimeoutExpired) as error:
        raise AssertionError(f"{error}\nFIX: check HERMES_RUNTIME_PY and the Hermes runtime") from error
    if result.returncode:
        raise AssertionError(tail(result.stdout + result.stderr) + "\nFIX: check both manifests and HERMES_RUNTIME_PY")
    return "installer and studio registrations passed strict Hermes validation"


def check_scan(args) -> str:
    source = Path(args.hermes_source or os.environ.get("HERMES_SOURCE") or Path.home() / ".hermes" / "hermes-agent")
    if not (source / "tools" / "plugin_guard.py").is_file():
        raise Skip(f"no hermes-agent checkout at {source} (pass --hermes-source)")
    with tempfile.TemporaryDirectory(prefix="hermretro-scan-", dir=short_tmp()) as tmp:
        target = Path(tmp) / "hermretro"
        for name in shipped_files():
            destination = target / name
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(ROOT / name, destination, follow_symlinks=False)
        result = run_scan(source, target)
    if result.returncode:
        if "Marketplace Python SDK check failed" in result.stderr:
            raise AssertionError(tail(result.stderr) + "\nFIX: use public hermes_sdk APIs and relative local imports")
        if "Marketplace Desktop SDK check failed" in result.stderr:
            raise AssertionError(
                tail(result.stderr) + "\nFIX: use public SDK calls and plugin-owned selectors (catalog rule 8)"
            )
        if "Marketplace payload check failed" in result.stderr:
            raise AssertionError(
                tail(result.stderr)
                + "\nFIX: remove executable payloads and verify setup downloads against catalog rule 17"
            )
        if "Marketplace self-updater check failed" in result.stderr:
            raise AssertionError(
                tail(result.stderr)
                + "\nFIX: review the flagged downloads and file writes against Hermes catalog rule 3"
            )
        raise AssertionError(tail(result.stderr) + "\nFIX: the scanner itself failed; check --hermes-source")
    report = json.loads(result.stdout.strip().splitlines()[-1])
    if report["verdict"] != "safe":
        lines = [f"  {b['severity']}: {b['id']} in {b['file']}:{b['line']}" for b in report["bad"]]
        would = "be refused" if report["verdict"] == "dangerous" else "ask for confirmation"
        raise AssertionError(
            f"verdict {report['verdict']}; installs would {would}:\n"
            + "\n".join(lines)
            + '\nFIX: reword or remove those lines (see rule 3 in AGENTS.md#rules-that-protect-users); medium findings are fine'
        )
    verify_probes(report["probes"])
    catalog = (
        ", Marketplace self-updater check passed, payload check passed, Python and Desktop SDK checks passed, "
        + check_surfaces(report["surfaces"])
        + public_candidates(source, report["surfaces"].get("public", []))
        if sys.platform == "linux"
        else ""
    )
    return f"safe ({report['findings']} minor notes, credential probes passed{catalog})"
