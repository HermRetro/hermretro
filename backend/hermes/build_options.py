"""Studio-only ROM build options. Only an explicit HermRetro Engine request may run the converter."""

from __future__ import annotations

import json
from dataclasses import dataclass

from .. import library
from ..library import project_scripts
from ..system import engines


@dataclass
class BuildOptions:
    replay: bool = False
    conversion: dict | None = None

    def failure(self, payload: dict) -> str:
        if self.conversion is not None:
            payload = {
                **payload,
                "conversion": self.conversion,
                "nextStep": "Conversion finished. The following advice concerns only the build. "
                + payload.get("nextStep", ""),
            }
        return json.dumps(payload)


class Refused(Exception):
    def __init__(self, message, hint=None, code="INVALID_ARGUMENTS"):
        super().__init__(message)
        self.payload = {
            "error": message,
            "dispatched": False,
            "code": code,
            "nextStep": hint or "Fix the conversion error before building again.",
        }


def prepare(args, policy, conversation_id, session_id):
    """Validate all options before publishing. Strip host fields before calling the compiler."""
    from . import host

    args = args.copy()
    replay = args.pop("replayChecks", False)
    if type(replay) is not bool or (replay and ("sourcePath" in args or "projectPath" in args)):
        raise Refused(
            "Use boolean replayChecks only for the selected game.",
            "Omit sourcePath and projectPath for replay, or omit replayChecks.",
        )
    options = BuildOptions(replay)
    if "pocket" in args and (
        type(args["pocket"]) is not bool or args.keys() & {"projectPath", "outputPath", "sourcePath", "colorMode"}
    ):
        raise Refused(
            "Use boolean pocket only for the selected HermRetro Engine game.",
            "Omit paths and colorMode to build both targets.",
        )
    if "convert" not in args:
        return args, options
    convert = args.pop("convert")
    unsupported = args.keys() - {"detail", "pocket", "timeoutMs"}
    if type(convert) is not bool or (
        convert and (unsupported or args.get("detail", "compact") not in ("compact", "full"))
    ):
        raise Refused(
            "Use boolean convert only for the selected HermRetro Engine game.",
            "Use convert:true alone or with detail, timeoutMs, replayChecks and pocket. "
            "For other options run chromatic_project_script first.",
        )
    if convert and "timeoutMs" in args:
        timeout = args["timeoutMs"]
        if type(timeout) is not int or not 1_000 <= timeout <= 600_000:
            raise Refused(
                "Invalid build timeout. No conversion ran.",
                "Omit timeoutMs or pass an integer from 1000 to 600000.",
            )
    ids = [value for value in (conversation_id, session_id) if value]
    registry, profile = host.registry(), host.profile_identity()
    access = library.engine_access(registry, profile, ids)
    if host.is_child(session_id) or not engines.of(access.engine).game_plugins or not access.source_identity:
        raise Refused(
            "Only a parent chat with a selected HermRetro Engine game can request conversion.",
            "Select a HermRetro Engine runtime game or omit convert.",
        )
    if not convert:
        return args, options
    if reason := access.refusal("chromatic_rom_build"):
        raise Refused(reason, reason, "REVIEW_REQUIRED")
    detail = args.get("detail", "compact")
    try:
        output, changed = project_scripts.run(
            access, registry, profile, ids, project_scripts.ART_SCRIPT, [], error_detail=detail
        )
    except project_scripts.ScriptError as error:
        hint = error.hint
        if detail == "compact" and not hint and error.code == "SCRIPT_FAILED":
            hint = 'Fix the script, or request detail="full" for the trace.'
        raise Refused(str(error), hint, error.code) from error
    # The broker rechecks the chat and directory identity before using the engine.
    policy["converted_game"] = access.source_identity
    options.conversion = {"changed": len(changed)}
    if output:
        options.conversion["output"] = output
    if detail == "full":
        options.conversion["files"] = changed
    return args, options
