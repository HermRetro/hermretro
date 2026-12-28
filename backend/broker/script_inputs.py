"""Validate studio script inputs without extending the underlying ModRetro protocol."""

from pathlib import Path

from .. import library
from .lane import Denied

_LIMIT = 64 * 1024


def _source(access, value, left):
    path = Path(value[1:])
    if (
        not access.root
        or path.parts[:1] not in (("art",), ("scratch",))
        or path.suffix != ".gbvm"
        or not library.workspace.allowed(access.root, access.engine, str(access.root / path))
    ):
        raise Denied("INVALID_EVENT", "Use @art/name.gbvm or @scratch/name.gbvm inside this game.")
    try:
        data = library.read_source(access.root / path, left)
        return data.decode("utf-8"), len(data)
    except (OSError, ValueError) as error:
        raise Denied("INVALID_EVENT", "Use ordinary UTF-8 GBVM files totaling at most 64 KiB.") from error


def prepare(access, arguments):
    """Handle event trees and revision-checked patches. Leave unrelated plugin arguments intact."""
    remaining = _LIMIT

    def visit(node):
        nonlocal remaining
        if isinstance(node, list):
            for item in node:
                visit(item)
            return
        if not isinstance(node, dict):
            return
        command = node.get("command")
        args = node.get("args")
        if isinstance(args, dict) and not args.get("__comment"):
            if command == "EVENT_SET_VALUE" and "value" in args and not isinstance(args["value"], dict):
                raise Denied("INVALID_EVENT", 'EVENT_SET_VALUE needs a typed value, e.g. {"type":"number","value":1}.')
            script = args.get("script")
            # Updating an existing event can omit the command. A file reference
            # or a GBVM instruction in a single commented line is unambiguous.
            ref = isinstance(script, str) and script.startswith("@") and script.endswith(".gbvm")
            if command == "EVENT_GBVM_SCRIPT" or (
                command is None
                and (ref or (isinstance(script, str) and script.lstrip().startswith(";") and "VM_" in script))
            ):
                if ref:
                    script, size = _source(access, script, remaining)
                    remaining -= size
                    args["script"] = script
                if not isinstance(script, str) or not any(
                    line.split(";", 1)[0].strip() for line in script.splitlines()
                ):
                    raise Denied("INVALID_EVENT", "No executable GBVM. Use real line breaks or @art/name.gbvm.")
                if "\\n" in script and "\n" not in script and "VM_" in script:
                    raise Denied(
                        "INVALID_EVENT", "Literal backslash-n in GBVM. Use real line breaks or @art/name.gbvm."
                    )
        for item in node.values():
            visit(item)

    visit(arguments)
