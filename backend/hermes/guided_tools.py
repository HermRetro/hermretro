"""Small, per-request Guided descriptions. The registered handlers keep reading older calls."""

from copy import deepcopy

from ..system import engines


def schema(name, advertised, policy):
    active = policy.stages and policy.stages.get("guided")
    if not active and name != "chromatic_plan_review":
        return advertised
    result = deepcopy(advertised)
    params = result.get("parameters", result.get("input_schema", {}))
    fields = params.get("properties", {})
    if name == "chromatic_plan_ask":
        if "choices" in fields and "questions" in fields:
            fields.pop("plan", None)
            params["required"] = ["questions", "choices"]
            fields["questions"]["maxItems"] = 3
            fields["choices"].update(
                minItems=1,
                maxItems=3,
                items={"type": "array", "minItems": 2, "maxItems": 3, "items": {"type": "string", "maxLength": 4320}},
            )
            if "brief" not in policy.stages.get("approved", ()) and "description" in result:
                result["description"] = (
                    "Name|effect|candidate, best first. One base per question. Prefer shared 8×8 drafts. "
                    "ink:rows → RGBs, colors:123,6ac,ffe → rows (0-f, . clear, / separates), "
                    "lines → exact game text. Wait for picks."
                )
        return result

    if "brief" not in fields:
        return result
    controls = fields["brief"].get("properties", {}).get("controls")
    if controls is not None and not engines.of(policy.engine).open_design:
        controls["minItems"] = 1
    if active:
        fields.pop("plan", None)
        # The only legal review before approval is the brief. Keep one stable schema
        # from approval onward, regardless of build order, held cards or later edits.
        if "brief" not in policy.stages.get("approved", ()) and "stage" in fields:
            fields["stage"]["enum"] = ["brief"]
            params["properties"] = {k: fields[k] for k in ("stage", "brief")}
            params["required"] = ["stage", "brief"]
            if "description" in result:
                result["description"] = "Show a short brief. Leave open decisions for the user. Wait for approval."
    return result
