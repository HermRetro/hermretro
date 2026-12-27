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
            if not policy.stages.get("openTopics"):
                fields.pop("topics", None)
            elif "topics" in fields:
                params["required"].append("topics")
            if "brief" not in policy.stages.get("approved", ()) and "description" in result:
                result["description"] = (
                    "Name|effect|candidate, best first. Share 8×8 drafts. Bases: ink:rows → RGBs, "
                    "colors:123,6ac,ffe → rows (0-f, . clear, / separates), lines → exact game text. Wait."
                )
        return result

    if "brief" not in fields:
        return result
    controls = fields["brief"].get("properties", {}).get("controls")
    if controls is not None and not engines.of(policy.engine).open_design:
        controls["minItems"] = 1
    if active:
        fields.pop("plan", None)
        # Only the brief is legal before approval. All kinds of review stay available after.
        if "brief" not in policy.stages.get("approved", ()) and "stage" in fields:
            fields["stage"]["enum"] = ["brief"]
            params["properties"] = {k: fields[k] for k in ("stage", "brief")}
            params["required"] = ["stage", "brief"]
            brief = fields["brief"]
            if "topics" in brief.get("properties", {}) and "topics" not in brief["required"]:
                brief["required"].append("topics")
            if "description" in result:
                result["description"] = (
                    "Concept and scope only. Leave 2–4 big game-specific decisions open in topics. "
                    "[] if fully specified. Wait."
                )
    return result
