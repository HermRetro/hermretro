"""Build a local Marketplace packet from an immutable Git revision. No publication operations."""

from __future__ import annotations

import argparse
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REPO = "https://github.com/HermRetro/hermretro"
SCREENS = ("build.png", "playtest.png", "games.png")
CAPABILITIES = ("provides_tools", "provides_hooks", "provides_middleware", "requires_env")


def revision(ref):
    return subprocess.check_output(
        ["git", "rev-parse", "--verify", "--end-of-options", f"{ref}^{{commit}}"], cwd=ROOT, text=True, timeout=15
    ).strip()


def blob(sha, name):
    return subprocess.check_output(["git", "show", f"{sha}:{name}"], cwd=ROOT, timeout=20)


def manifests(sha):
    from ruamel.yaml import YAML

    return [YAML(typ="safe").load(blob(sha, name)) for name in ("plugin.yaml", "skills/plugin.yaml")]


def capabilities(manifest):
    result = {}
    for field in CAPABILITIES:
        names = manifest.get(field, [])
        if not isinstance(names, list) or not all(isinstance(name, str) for name in names):
            raise ValueError(f"review {field} in the pinned manifest before packaging")
        result[field] = names
    return result


def listing(sha, root, studio):
    if root["name"] != "hermretro" or studio["name"] != root["name"]:
        raise ValueError("both manifests must describe HermRetro")
    if root["requires_hermes"] != studio["requires_hermes"]:
        raise ValueError("installer and studio minimum versions disagree")
    return {
        "name": "hermretro",
        "title": "HermRetro",
        "repo": REPO,
        "sha": sha,
        "description": "Build, playtest and share Game Boy and Game Boy Color games in Hermes Desktop.",
        "maintainer": "HermRetro",
        "tier": "community",
        "category": "desktop",
        "version": str(root["version"]),
        "requires_hermes": root["requires_hermes"],
        "docs_url": f"{REPO}/blob/{sha}/README.md",
        "platforms": ["linux", "macos"],
        "known_issues": [
            "Linux x64 or arm64 and Apple Silicon Macs only. For game creation allow Node.js 22+, internet and up to 3 GB for setup.",
            "Setup links a separate hermretro studio profile with game tools, hooks and middleware. Hardware is optional.",
        ],
        "screenshots": [
            f"https://raw.githubusercontent.com/HermRetro/hermretro/{sha}/.github/readme/{s}" for s in SCREENS
        ],
        "capabilities": capabilities(root),
    }


def yaml_bytes(entry):
    from ruamel.yaml import YAML

    output = io.StringIO()
    writer = YAML(typ="safe")
    writer.default_flow_style = False
    writer.sort_base_mapping_type_on_output = False
    writer.width = 150
    writer.dump(entry, output)
    return output.getvalue().encode()


def packet(sha, final):
    root, studio = manifests(sha)
    entry = listing(sha, root, studio)
    inventory = capabilities(studio)
    readme = blob(sha, "README.md").decode()
    opening = "### What HermRetro can access"
    if opening not in readme or "</details>" not in readme.split(opening, 1)[1]:
        raise ValueError("review the README disclosures before packaging")
    disclosures = opening + readme.split(opening, 1)[1].split("</details>", 1)[0]
    disclosures = disclosures.replace("](#", f"]({entry['docs_url']}#")
    heading = "" if final else "**Local rehearsal only. Rebuild for the published SDK and plugin releases.**\n\n"
    body = f"""# Add HermRetro to the community catalog

{heading}{entry['description']} [Review the pinned source]({REPO}/tree/{sha}).

The [installer]({REPO}/blob/{sha}/plugin.yaml) provides the Desktop page and setup.
The listing reflects that package. Setup links a [studio companion]({REPO}/blob/{sha}/skills/plugin.yaml)
from the same checkout into the hermretro profile. It declares {len(inventory['provides_tools'])} tools,
{len(inventory['provides_hooks'])} hooks and {len(inventory['provides_middleware'])} middleware registrations.
Hermes updates both together. Each companion registration is listed in the linked manifest.
The host narrows the available operations for the selected game. Engines cannot add Hermes registrations.
[Reviewed engine downloads and digests]({REPO}/blob/{sha}/backend/system/official_engines.py)
are part of this revision. An engine repository release cannot change those pins.

{entry['known_issues'][0]} Linux device access needs glibc 2.39 or later.
Optional recording requires Apple silicon and macOS 13 or later.

{disclosures.strip()}
"""
    review = f"""# HermRetro review

{heading}Pinned commit [{sha}]({REPO}/commit/{sha}). Version {entry['version']}, Hermes {entry['requires_hermes']}.

Review the [listing](hermretro.yaml), [PR text](PR.md) and [studio inventory](studio-capabilities.json).
Check [Build](build.png), [Playtest](playtest.png) and [Games](games.png) against the pinned release.

Verify strict admission for both packages. Rehearse an install by name, interrupted update, retry,
rollback and reinstall in both isolation modes. Build, play, rebuild and reopen on all three native runners.
Review the disclosures with the owner. Only the catalog YAML belongs in the upstream catalog.
No publication or submission is performed by this tool.
"""
    return {
        "hermretro.yaml": yaml_bytes(entry),
        "studio-capabilities.json": (
            json.dumps(dict(commit=sha, manifest="skills/plugin.yaml", **inventory), indent=2) + "\n"
        ).encode(),
        "PR.md": body.encode(),
        "REVIEW.md": review.encode(),
        **{name: blob(sha, ".github/readme/" + name) for name in SCREENS},
    }


def release_checks(sha, source):
    sys.path.insert(0, str(ROOT / "tools"))
    import release

    try:
        minimum = release.sdk_baseline(sha)
        if release.run("git", "-C", str(source), "rev-parse", "HEAD") != minimum:
            raise ValueError("use the official SDK baseline checkout and its Hermes Python for final validation")
        tag = "v" + release.manifest_version(release.manifest(sha))
        if not release.STABLE_TAG.fullmatch(tag):
            raise ValueError("a stable HermRetro version is required")
        repo = "repos/HermRetro/hermretro"
        info = json.loads(release.run("gh", "api", f"{repo}/releases/tags/{tag}"))
        if info["draft"] or info["prerelease"] or not info["published_at"]:
            raise ValueError(f"{tag} is not a published stable release")
        if json.loads(release.run("gh", "api", f"{repo}/commits/{tag}"))["sha"] != sha:
            raise ValueError(f"{tag} points to another commit")
        print(f"Stable SDK baseline {minimum}, HermRetro {tag} at {sha}")
    except release.Stop as exc:
        raise ValueError(str(exc)) from exc


def validate(files, source, pinned):
    with tempfile.TemporaryDirectory(prefix="hr-catalog-") as folder:
        work = Path(folder).resolve()
        entry = work / "hermretro.yaml"
        entry.write_bytes(files["hermretro.yaml"])
        env = dict(
            HOME=folder,
            TMPDIR=folder,
            HERMES_HOME=str(work / ".hermes"),
            GITHUB_WORKSPACE=str(source),
            PATH=str(Path(sys.executable).parent) + os.pathsep + os.environ["PATH"],
            GIT_TERMINAL_PROMPT="0",
            GIT_CONFIG_GLOBAL=os.devnull,
            GIT_CONFIG_NOSYSTEM="1",
        )
        subprocess.run(
            [sys.executable, "-I", source / "scripts/validate_plugin_catalog.py", entry],
            cwd=work,
            env=env,
            check=True,
            timeout=60,
        )
        if pinned:
            subprocess.run(
                [sys.executable, "-I", Path(__file__).resolve(), "--gate", entry],
                cwd=work,
                env=env,
                check=True,
                timeout=1200,
            )


def gate(entry):
    sys.path.insert(0, str(Path(os.environ["GITHUB_WORKSPACE"]) / "scripts/ci"))
    import catalog_validate_pinned_entries as checks

    skipped = checks.validate_entry(entry, str(Path.cwd()), core_version=checks.core_version(), base_packages=frozenset)
    if skipped:
        raise SystemExit(f"FIX: capability validation skipped: {skipped}")


def archive(files, output):
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w") as bundle:
        for name, content in sorted(files.items()):
            bundle.writestr(zipfile.ZipInfo(name), content, compress_type=zipfile.ZIP_DEFLATED)
    data = buffer.getvalue()
    output.parent.mkdir(exist_ok=True, parents=True)
    if output.exists() and output.read_bytes() == data:
        return
    with output.open("xb") as handle:
        handle.write(data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ref", default="HEAD")
    parser.add_argument("--final", action="store_true", help="require published releases and full catalog validation")
    parser.add_argument("--pinned", action="store_true", help="run the full gate against a public draft commit")
    args = parser.parse_args()
    sha = revision(args.ref)
    if not re.fullmatch("[a-f0-9]{40}", sha):
        raise ValueError("expected a Git commit")
    source = Path(os.environ["HERMES_SOURCE"]).resolve()
    if args.final:
        release_checks(sha, source)
    files = packet(sha, args.final)
    validate(files, source, args.final or args.pinned)
    kind = "review" if args.final else "draft"
    output = ROOT / "notes" / f"marketplace-{kind}-{sha[:12]}.zip"
    archive(files, output)
    print(f"Local {kind} only: {output}")


if __name__ == "__main__":
    if sys.argv[1:2] == ["--gate"]:
        gate(sys.argv[2])
    else:
        try:
            main()
        except (OSError, ValueError, subprocess.SubprocessError, KeyError) as error:
            sys.exit(f"FIX: verify the pinned release, manifests and Hermes runtime: {error}")
