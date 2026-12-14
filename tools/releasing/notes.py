"""Compose notes deterministically from the exact range of squash merges and maintainer input."""

from __future__ import annotations

import hashlib
import json
import re

from .remote import Stop, run

CHANGE = re.compile(r"^(feat|fix)(?:\(([^)]*)\))?!?:\s*(.+)$")
REQUIRES = re.compile(r"""^requires_hermes:\s*["']?([^"'#\n]+)""", re.MULTILINE)


def digest(body: str) -> str:
    return hashlib.sha256(body.replace("\r\n", "\n").strip().encode()).hexdigest()


def requirement(manifest: str) -> str:
    match = REQUIRES.search(manifest)
    if not match:
        raise Stop("missing Hermes requirement in plugin.yaml")
    return match[1].strip()


def compose(state: dict, highlights: str, actions: str, limitations: str, testing: str) -> str:
    groups = {"feat": [], "fix": []}
    start = state["baseline"]
    if restore := state.get("restore"):
        start = restore.get("reconciled", restore["sha"])
        groups["fix"].append(
            f"fix(runtime): restore the studio and game tools from {restore['tag']} (#{restore['pr']})"
        )
    titles = run("git", "log", "--first-parent", "--format=%s", f"{start}..{state['sha']}")
    for title in titles.splitlines():
        match = CHANGE.fullmatch(title)
        if match and match[2] not in ("dev", "ci", "test", "tests", "docs", "release"):
            groups[match[1]].append(title)
    if not highlights:
        selected = (groups["feat"] + groups["fix"])[:4]
        highlights = "\n".join("- " + title.split(": ", 1)[-1] for title in selected) or "Maintenance release."
    compat = f"Hermes `{state['requires']}` on Linux (x64 and arm64) and macOS (Apple Silicon)."
    if state["requires"] != state["previous_requires"]:
        actions = f"Update Hermes to meet `{state['requires']}` before installing.\n{actions}".strip()
    if state["rc"]:
        compat += " This prerelease leaves the public default branch unchanged."
    else:
        compat += (
            "\n\nIn Hermes Desktop, choose **Install from Git** and paste `https://github.com/ThePickle31/hermretro`."
        )
    sections = [("Highlights", highlights), ("Compatibility", compat), ("Required actions", actions or "None.")]
    for key, heading in (("feat", "Features"), ("fix", "Fixes")):
        if groups[key]:
            sections.append((heading, "\n".join(f"* {title}" for title in groups[key])))
    url = "https://github.com/ThePickle31/hermretro"
    checks = f"[Release checks]({url}/actions/runs/{state['evidence']['qualification']['id']})"
    checks += f" include an upgrade from {state['previous']} and a scripted studio build and replay."
    sections += [
        ("Known limitations", limitations or "No additional limitations recorded."),
        ("Testing", f"{checks}\n\n{testing or 'Interactive Desktop, live providers and device tests were not run.'}"),
        (
            "Full changelog",
            f"[{state['previous']} to {state['tag']}]({url}/compare/{state['previous']}...{state['tag']})",
        ),
    ]
    return "\n\n".join(f"## {name}\n\n{body}" for name, body in sections)


def inputs(args):
    return {name: getattr(args, name) for name in ("highlights", "actions", "limitations", "testing")}


def input_digest(args):
    return digest(json.dumps(inputs(args), sort_keys=True)) if any(inputs(args).values()) else None


def require_inputs(state: dict, args):
    if state["input_digest"] != input_digest(args):
        raise Stop(
            "resupply the same --highlights, --actions, --limitations and --testing text used for this candidate"
        )
