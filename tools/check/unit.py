from __future__ import annotations

from check import unit_shards
from check.common import ROOT, run, short_tmp


def check_unit(args) -> str:
    choice = getattr(args, "selection", None)
    row, failure = unit_shards.run_suite(
        ROOT, lambda cmd, **kw: run(cmd, **kw), short_tmp(), args.unit_part, selected=choice.modules if choice else None
    )
    if failure:
        raise AssertionError(failure)
    return row
