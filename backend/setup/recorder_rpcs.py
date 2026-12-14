"""Desktop installation only. A reviewed change can never enable hardware."""

import subprocess
import zipfile

from ..hermes.declare import rpc
from ..system.profiles import STUDIO_PROFILE
from ..toolchain import provision, recorder


@rpc("recorder")
def rpc_recorder(ctx):
    def answer(params, **_kwargs):
        if ctx.profile_name != STUDIO_PROFILE:
            return {"ok": False, "code": "NOT_STUDIO", "error": "Open the hermretro profile."}
        params = params if isinstance(params, dict) else {}
        action = params.get("action")
        try:
            if action in ("status", "prepare", "verify"):
                plan = recorder.status(fresh=action != "status")
            elif action in ("install", "remove") and isinstance(params.get("reviewed"), dict):
                plan = recorder.change(action, params["reviewed"])
            else:
                return {"ok": False, "code": "BAD_PARAMS", "error": "Invalid recorder request."}
            return {"ok": True, "plan": plan}
        except provision.ProvisionError as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except (OSError, TypeError, ValueError, KeyError, zipfile.BadZipFile, subprocess.SubprocessError, RuntimeError):
            return {"ok": False, "code": "RECORDER_FAILED", "error": "Recorder verification or download failed."}

    return answer
