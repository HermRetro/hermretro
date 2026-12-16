"""Join a successful presentation and report to the assignment that authorized them."""

from pathlib import Path

from ...hermes import host
from ...hermes.tool_args import tool_error
from .. import bindings
from ...build import plan_stages, work


def authorize(tool, root, ids, **options):
    registry = host.registry()
    profile = host.profile_identity()
    find = bindings.plan_in(profile, ids=[value for value in ids if value])
    bound = find(registry.load())
    if not bound or "workflow" not in bound or plan_stages.state(bound)["closed"]:
        return None, None
    if not root or not bound.get("projectRoot") or Path(bound["projectRoot"]).resolve() != Path(root).resolve():
        return None, tool_error("Delivery needs this conversation's project.", "NO_PROJECT")
    try:
        token = work.delivery(bound, tool, **options)
    except plan_stages.StageError as error:
        return None, tool_error(str(error), error.code, "Read chromatic_work_status and follow nextStep.")

    def accept():
        try:
            work.receipt(registry, find, token)
        except plan_stages.StageError as error:
            return tool_error(str(error), error.code, "Read chromatic_work_status and follow nextStep.")
        return None

    return accept, None
