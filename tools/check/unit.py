from __future__ import annotations

from check import unit_shards
from check.common import ROOT, run, short_tmp


def check_unit(args) -> str:
    choice = vars(args).get("selection")
    row, failure = unit_shards.run_suite(
        ROOT, lambda cmd, **kw: run(cmd, **kw), short_tmp(), selected=choice.modules if choice else None
    )
    if failure:
        raise AssertionError(failure)
    return row
