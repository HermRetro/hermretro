"""Lossless reductions for the model's HermRetro play results. Raw evidence stays in the session."""

TOOLS = frozenset({"chromatic_emulator_trials", "chromatic_emulator_step"})


def _trials(result):
    columns = result.get("columns")
    rows = result.get("rows")
    if (
        not isinstance(columns, list)
        or not all(isinstance(name, str) for name in columns)
        or len(set(columns)) != len(columns)
        or "frame" not in columns
        or "constants" in result
        or "observedStart" in result  # The start rows share the original variable order.
        or "evidence" in result
        or not isinstance(rows, list)
        or len(rows) < 4
        or not all(
            isinstance(row, list) and len(row) == len(columns) and all(type(v) is int for v in row) for row in rows
        )
    ):
        return None
    # Keep the input axes and frame in place. Every case, including failed cases, keeps its index.
    first = columns.index("frame") + 1
    fixed = {i for i in range(first, len(columns)) if all(row[i] == rows[0][i] for row in rows)}
    if not fixed:
        return None
    keep = [i for i in range(len(columns)) if i not in fixed]
    return {
        **result,
        "columns": [columns[i] for i in keep],
        "rows": [[row[i] for i in keep] for row in rows],
        "constants": {name: rows[0][i] for i, name in enumerate(columns) if i in fixed},
    }


def _debug(result):
    debug = result.get("debug")
    if not isinstance(debug, dict) or debug.get("error"):
        return None
    values = debug.get("variables")
    if not isinstance(values, list) or not values:
        return None
    named = {}
    for item in values:
        if not isinstance(item, dict) or set(item) != {"name", "value"}:
            return None
        name = item["name"]
        if not isinstance(name, str) or name in named or type(item["value"]) is not int:
            return None
        named[name] = item["value"]
    return {**result, "debug": {**debug, "variables": named}}


def _step(result):
    short = _debug(result) or dict(result)
    route = result.get("route")
    if isinstance(route, dict) and isinstance(route.get("steps"), list):
        steps = []
        for step in route["steps"]:
            observed = step.get("observed") if isinstance(step, dict) else None
            if isinstance(observed, dict) and (values := _debug({"debug": observed})):
                step = {**step, "observed": values["debug"]}
            steps.append(step)
        short["route"] = {**route, "steps": steps}
    samples = result.get("samples")
    if (
        isinstance(samples, list)
        and len(samples) > 1
        and "sampleFrames" not in result
        and all(isinstance(row, dict) and row.keys() == {"frame", "inputIndex"} for row in samples)
    ):
        short.pop("samples")
        short["sampleFrames"] = {
            "frame": [s["frame"] for s in samples],
            "inputIndex": [s["inputIndex"] for s in samples],
        }
    return short if short != result else None


def recordings(data):
    """Factor repeated recording metadata within one answer. Keep every judgement and evidence path."""
    if data.get("ok") is not True or "recordingsBySession" in data:
        return data
    result = dict(data)
    for key, path in (("bindings", "recording"), ("checks", "recordingPath")):
        rows = data.get(key)
        if not isinstance(rows, list) or len(rows) < 2 or not all(isinstance(r, dict) for r in rows):
            continue
        groups = {}
        for row in rows:
            session = row.get("sessionId")
            if isinstance(session, str) and session:
                groups.setdefault(session, []).append(row)
        shared = {}
        for session, group in groups.items():
            if len(group) < 2:
                continue
            fields = {
                field: group[0][field]
                for field in (path, "branchId", "romSha256")
                if isinstance(group[0].get(field), str) and all(row.get(field) == group[0][field] for row in group)
            }
            if path in fields:
                shared[session] = fields
        if shared:
            result["recordingsBySession"] = shared
            result[key] = [
                {k: v for k, v in row.items() if k not in shared.get(row.get("sessionId"), {})} for row in rows
            ]
            break
    return result


def compact(name, options, data):
    result = data.get("structuredContent")
    if options.get("detail") == "full" or not isinstance(result, dict) or result.get("error"):
        return None
    short = _trials(result) if name == "chromatic_emulator_trials" else _step(result)
    return {**data, "structuredContent": short} if short else None
