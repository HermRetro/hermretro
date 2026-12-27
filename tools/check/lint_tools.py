from __future__ import annotations

import hashlib
import os
import shutil
from pathlib import Path

from check.common import ROOT

RUFF = ROOT / ".dev" / "py" / "bin" / "ruff"
# --force-exclude: ruff.toml's excludes hold for files named on the command line too.
RUFF_CHECK = [
    str(RUFF),
    "check",
    "--config",
    "tools/py/ruff.toml",
    "--force-exclude",
    "--output-format",
    "concise",
    ".",
]
RUFF_FORMAT = [str(RUFF), "format", "--config", "tools/py/ruff.toml", "--force-exclude", "."]
RUFF_FORMAT_CHECK = [*RUFF_FORMAT, "--check", "--output-format", "concise"]
RUFF_SETUP = "python tools/py/setup.py (once; about 5 s, then a no-op until tools/py/requirements.txt changes)"
LINT_SETUP = "python tools/py/setup.py && npm ci --prefix tools/npm --ignore-scripts"
# Must match tools/bundle/node-modules.mjs, tools/bundle/lint-page.mjs and tools/engine/lint.mjs.
PINNED_MODULES = ROOT / "tools" / "npm" / "node_modules"
PAGE_PACKAGES = ("eslint", "eslint-plugin-react-hooks", "globals")
ENGINE_PACKAGES = ("eslint", "globals", "prettier")


def _candidate_modules() -> list[Path]:
    folders: list[Path] = []
    if direct := os.environ.get("HERMES_DESKTOP_NODE_MODULES"):
        folders.append(Path(direct))
    if desktop := os.environ.get("HERMES_DESKTOP_DIR"):
        folders.append(Path(desktop) / "node_modules")
    folders.append(PINNED_MODULES)
    folders.append(Path.home() / ".hermes" / "hermes-agent" / "apps" / "desktop" / "node_modules")
    return folders


def _has_modules(packages: tuple[str, ...], folders: list[Path]) -> bool:
    return any(all((folder / name / "package.json").exists() for name in packages) for folder in folders)


def ruff_missing() -> str | None:
    stamp = ROOT / ".dev" / "py" / "requirements.sha256"
    if not RUFF.is_file():
        return "ruff is not installed in .dev/py"
    pinned = hashlib.sha256((ROOT / "tools" / "py" / "requirements.txt").read_bytes()).hexdigest()
    if not stamp.is_file() or stamp.read_text().strip() != pinned:
        return "the ruff in .dev/py is not the one tools/py/requirements.txt pins"
    return None


def eslint_missing() -> str | None:
    if not shutil.which("node"):
        return None
    if not _has_modules(PAGE_PACKAGES, _candidate_modules()):
        return "eslint is not installed (tools/npm/node_modules)"
    if not _has_modules(ENGINE_PACKAGES, [PINNED_MODULES]):
        return "the engine's eslint is not installed (tools/npm/node_modules, the pinned versions)"
    return None


def lint_tools_missing() -> list[str]:
    return [why for why in (ruff_missing(), eslint_missing()) if why]


# MISSING_TOOLS in tools/bundle/eslint-run.mjs.
LINT_MISSING_TOOLS = 3


def page_lint(node: str) -> list[str]:
    return [node, "tools/check/lint-runner.mjs", "page"]


def engine_lint(node: str) -> list[str]:
    return [node, "tools/check/lint-runner.mjs", "engine"]
