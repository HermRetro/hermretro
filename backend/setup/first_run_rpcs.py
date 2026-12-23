"""Welcome and installation do not need the rest of the Setup page or the game tools."""

from ..broker import ensure_broker
from ..hermes.declare import rpc
from . import first_run


@rpc("first_run")
def rpc_first_run(ctx):
    def doctor(params):
        from .rpcs import rpc_doctor

        return rpc_doctor(ctx, first_run=True)(params)

    return first_run.handler(ctx, doctor, ensure_broker)
