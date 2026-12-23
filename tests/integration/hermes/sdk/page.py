"""RPC shared by both entry points of the disposable SDK package."""

import os

from hermes_sdk import Plugin

page = Plugin()


@page.rpc("status")
def status(ctx, params):
    services = ctx.services
    return {
        "profile": services.profile,
        "pid": os.getpid(),
        "data": str(services.data_dir),
        "enabled": services.settings.get("hardware_enabled", False),
        "dispatches": services.state.get("dispatches", 0),
    }
