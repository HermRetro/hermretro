from __future__ import annotations

import os

from check.common import Skip, need, run, tail


def check_bundle(args) -> str:
    node = need("node")
    env = None
    # Pinned ESLint no-undef covers undeclared identifiers (including JSX) when lint runs alongside bundle.
    if (
        getattr(args, "with_lint", False)
        and not os.environ.get("HERMES_DESKTOP_DIR")
        and not os.environ.get("HERMES_DESKTOP_NODE_MODULES")
    ):
        env = {**os.environ, "HERMRETRO_SKIP_TS_NAMES": "1"}
    result = run([node, "tools/bundle/bundle.mjs", "--check"] + (["--same-esbuild"] if args.strict else []), env=env)
    output = (result.stdout + result.stderr).strip()
    if "not found" in output and not args.strict and result.returncode:
        raise Skip(output.splitlines()[-1])
    if result.returncode:
        raise AssertionError(
            tail(output) + "\nFIX: node tools/bundle/bundle.mjs, then commit desktop/plugin.js, art/page.css, "
            "player/frame-shim.js, page/core/rpc-names.js and page/core/tool-words.js with your sources (never edit them by hand)"
        )
    return output.splitlines()[-1] if output else "ok"
