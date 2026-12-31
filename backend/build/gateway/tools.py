from ...hermes.declare import Tool
from . import event_examples, stage_tools
from .playtest_schema import PLAYTEST_TOOL
from .report_schema import BUILD_REPORT_TOOL


def _load_playtest():
    from .playtest_tools import playtest_handler

    return playtest_handler


def _load_report():
    from .report_tools import build_report_handler

    return build_report_handler


TOOLS = (
    Tool(PLAYTEST_TOOL, load=_load_playtest, step_words=("Running the test plan", "Ran the test plan")),
    Tool(BUILD_REPORT_TOOL, load=_load_report),  # drawn as the turn's build card instead
    *stage_tools.TOOLS,
    event_examples.TOOL,
)
