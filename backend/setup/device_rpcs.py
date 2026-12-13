"""Desktop software setup only. Hardware access and cartridge writes have their own confirmations."""

from ..hermes import host
from ..hermes.declare import rpc
from ..system.profiles import STUDIO_PROFILE
from ..toolchain import prepared_copies, provision


@rpc("device_software")
def rpc_device_software(ctx):
    def software(params, **_kwargs):
        if ctx.profile_name != STUDIO_PROFILE:
            return {"ok": False, "code": "NOT_STUDIO", "error": "Open the hermretro profile to set up a Chromatic."}
        params = params if isinstance(params, dict) else {}
        try:
            if params.get("action") == "prepare":
                return {
                    "ok": True,
                    "download": prepared_copies.device_setup(),
                    "hardware_enabled": bool(ctx.get_config("hardware_enabled", False)),
                }
            if params.get("action") != "install" or not isinstance(params.get("reviewed"), dict):
                return {"ok": False, "code": "BAD_PARAMS", "error": "Review the Chromatic download first."}
            provision.install_device_cli(params.get("acceptVendorTerms") is True, reviewed=params["reviewed"])
            return {"ok": True, "installed": True}
        except provision.ProvisionError as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except Exception:
            host.logger.exception("Chromatic software setup failed")
            return {"ok": False, "code": "SETUP_FAILED", "error": "Could not set up the Chromatic software."}

    return software
