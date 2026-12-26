"""Filter the model's tools and the separate deferred discovery catalog per request."""

from __future__ import annotations

import json
from copy import deepcopy
from functools import lru_cache, partial

from ..system import engines
from ..library import Access
from ..build import modes, pipeline, plan_stages
from . import iteration, tool_hints, api, authoring, file_feedback, guides, host, prompt, scope, stage_context, workflow


def _policy(session_id, conversation_id=None):
    try:
        return scope.current(session_id, conversation_id)
    except Exception:
        return Access()


def _system_text(text, policy):
    if not isinstance(text, str) or "hermretro:" not in text:
        return text
    hidden = [f"hermretro:{name}" for name in prompt.SKILL_DESCRIPTIONS if not policy.guide(f"hermretro:{name}")]
    text = "".join(line for line in text.splitlines(keepends=True) if not any(name in line for name in hidden))
    if policy.mode == modes.GUIDED and authoring.of(policy.engine).batches_steps:
        text = text.replace(workflow.NO_BATCH, workflow.STEP_BATCH)
    return text


def _system(content, policy):
    if isinstance(content, list):
        return [
            {**part, "text": _system_text(part["text"], policy)} if isinstance(part, dict) and "text" in part else part
            for part in content
        ]
    return _system_text(content, policy)


def _present_game(schema, policy):
    result = deepcopy(schema)
    fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
    if policy.native_chat:
        result["description"] = (
            "Show the current playable ROM in the studio player. Use unfinished for an early preview. "
            "Update after meaningful builds without interrupting play, saves or recordings."
        )
    if policy.mode == modes.UNATTENDED:
        fields.pop("unfinished", None)
    elif "unfinished" in fields:
        description = "Short reason for a playable work-in-progress preview. Continue working after preview."
        if policy.mode == modes.GUIDED:
            subject = "working sample" if engines.of(policy.engine).open_design else "first playable level"
            description = f"Reason for the {subject} review."
        fields["unfinished"]["description"] = description
    return result


def _listed(text, engine):
    """Hermes lists every deferred tool for the model. Leave out those this engine never has."""

    def kept(line):
        if line.startswith("- "):
            return line if engines.visible(engine, line[2:].partition(":")[0]) else None
        if line.startswith("chromatic_"):
            return ", ".join(name for name in line.split(", ") if engines.visible(engine, name))
        return line

    return "\n".join(line for line in map(kept, text.split("\n")) if line is not None)


def _schema(name, schema, policy):
    """Scope both an advertised function and a deferred description, without editing Hermes's copy."""
    if name == "tool_search" and policy.mode == modes.GUIDED:
        return {**schema, "description": _listed(schema.get("description", ""), policy.engine)}
    if name == "chromatic_present_game":
        return _present_game(schema, policy)
    if name == "chromatic_plan_review" and not engines.of(policy.engine).open_design:
        schema = deepcopy(schema)
        fields = schema.get("parameters", schema.get("input_schema", {})).get("properties", {})
        controls = fields.get("brief", {}).get("properties", {}).get("controls")
        if controls is not None:
            controls["minItems"] = 1
    if name == "chromatic_project_create" and not engines.of(policy.engine).open_design:
        schema = deepcopy(schema)
        schema.get("parameters", schema.get("input_schema", {})).get("properties", {}).pop("foundation", None)
    if name == "chromatic_emulator_run" and not engines.of(policy.engine).game_checks:
        schema = deepcopy(schema)
        schema.get("parameters", schema.get("input_schema", {})).get("properties", {}).pop("verify", None)
    if name == "chromatic_build_report" and policy.mode == modes.GUIDED and not engines.of(policy.engine).open_design:
        return {**schema, "description": guides.guided_finish(schema.get("description", ""))}
    return authoring.of(policy.engine).schema(name, schema, policy)


def _tools(tools, policy):
    for tool in tools:
        if not isinstance(tool, dict):
            continue
        function = tool.get("function", tool)
        name = function.get("name") if isinstance(function, dict) else None
        if isinstance(name, str) and policy.visible(name):
            item = _schema(name, function, policy)
            if engines.of(policy.engine).authoring_helpers:
                item = tool_hints.brief(name, item)
            yield {**tool, "function": item} if "function" in tool else item


@lru_cache(maxsize=64)
def _turn_limit(home, turn_id):
    """Keep only the configured ceiling for this turn. Missing or unlimited means no reminder."""
    try:
        config = api.read_profile_config(home)
        limit = (config.get("agent") or {}).get("max_turns", config.get("max_turns"))
        return limit if type(limit) is int and limit > 0 else None
    except Exception:
        return None


def _turn_reminder(policy, count, turn_id):
    # Use Hermes's per-turn model call count, not the number of tool calls.
    if type(count) is not int or count <= 0:
        return ""
    guided = policy.mode == modes.GUIDED
    limit = policy.turn_limit
    if guided:
        stages = policy.stages
        if not turn_id or not stages or stages["closed"] or plan_stages.open_stage(stages):
            return ""
        limit = _turn_limit(host.profile_home(), turn_id)
    if type(limit) is not int or count > limit or count * 4 < 3 * limit:
        return ""
    # Stable within each band so the prompt prefix remains cacheable.
    if count * 10 >= 9 * limit:
        left = f"About 10% or less of this turn's {limit} configured calls remain." if guided else "Near the run limit."
        return left + " Verify the final ROM, report gaps and deliver the tested work."
    if guided:
        left = f"About 25% or less of this turn's {limit} configured calls remain. "
        if policy.root and pipeline.has_plan(policy.root):
            return left + (
                "Bind observed checks now. Use chromatic_playtest action status for gaps and recorded steps. "
                "Reserve time for replay and delivery."
            )
        return left + (
            "Play once each level you have not tested. "
            "Reserve time for a build from the real start and delivery. Report any gap in untested."
        )
    return "At least three quarters of the run budget used. Reserve time for fixes, a fresh boot and delivery."


def _remind(content, reminder):
    if reminder and isinstance(content, str):
        return content + "\n" + reminder
    if reminder and isinstance(content, list):
        return [*content, {"type": "text", "text": reminder}]
    return content


def request(request, session_id=None, conversation_id=None, api_call_count=None, turn_id=None, **_kwargs):
    policy = _policy(session_id, conversation_id)
    chosen = authoring.of(policy.engine)
    reminder = ""
    tip = None
    if not policy.child and not host.is_child(session_id):
        if engines.of(policy.engine).authoring_helpers:
            limit = _kwargs.get("max_iterations", _kwargs.get("max_turns", policy.turn_limit))
            if limit is None and turn_id and policy.root and type(api_call_count) is int and api_call_count > 0:
                limit = _turn_limit(host.profile_home(), turn_id)
            tip = iteration.notice(policy, session_id, conversation_id, api_call_count, limit)
        else:
            reminder = _turn_reminder(policy, api_call_count, turn_id)
    filtered = dict(request)
    if isinstance(request.get("tools"), list):
        filtered["tools"] = list(_tools(request["tools"], policy))
    for key in ("instructions", "system"):
        if key in request:
            filtered[key] = _remind(_system(request[key], policy), reminder)
            reminder = ""
    for key in ("messages", "input"):
        if isinstance(request.get(key), list):
            filtered[key] = [
                {**msg, "content": _system(msg.get("content"), policy)}
                if isinstance(msg, dict) and msg.get("role") in ("system", "developer")
                else msg
                for msg in request[key]
            ]
            if reminder:
                for msg in filtered[key]:
                    if isinstance(msg, dict) and msg.get("role") in ("system", "developer"):
                        msg["content"] = _remind(msg.get("content"), reminder)
                        reminder = ""
                        break
            shorten = (
                partial(
                    file_feedback.compact,
                    files=chosen.shortens_files,
                    studio=engines.of(policy.engine).game_checks,
                    components=engines.of(policy.engine).suggest_components
                    and policy.components
                    and not policy.child
                    and not host.is_child(session_id)
                    and not host.is_child(conversation_id),
                )
                if chosen.shortens_results
                else None
            )
            if policy.mode == modes.GUIDED and policy.stages:
                played = stage_context.shorten_playtests(filtered[key])
                filtered[key] = stage_context.trim(played, policy.stages, shorten)
            if shorten:
                filtered[key] = iteration.attach(shorten(filtered[key]), tip)
    return {"request": filtered}


def _compact(payload):
    return json.dumps(payload, ensure_ascii=False, separators=(",", ":"))


def _guide(args, next_call, policy):
    refused = json.dumps({"error": engines.REFUSAL})
    try:
        if not guides.allowed(policy.engine, args, policy.components, policy.mode):
            return refused
        return _compact(
            guides.filter_view(json.loads(next_call(args)), args, policy.engine, policy.components, policy.mode)
        )
    except (ValueError, TypeError, AttributeError, OSError, RuntimeError):
        return refused


_PARAMETERS = "Parameters schema: "


def _refused_call(raw, args, session_id, conversation_id):
    """Hermes answers a call that does not fit with the shared schema. Show the one this engine follows."""
    if not isinstance(raw, str) or _PARAMETERS not in raw:
        return raw
    policy = _policy(session_id, conversation_id)
    if policy.mode != modes.GUIDED:
        return raw
    try:
        answer = json.loads(raw)
        said, parameters = answer["error"].split(_PARAMETERS, 1)
        shared, end = json.JSONDecoder().raw_decode(parameters)
        own = _schema(args["calls"][0]["name"], {"parameters": shared}, policy)["parameters"]
        return _compact({**answer, "error": said + _PARAMETERS + _compact(own) + parameters[end:]})
    except (TypeError, KeyError, IndexError, AttributeError, ValueError):
        return raw


def _described(args, policy):
    """One unavailable name fails the whole request, so ask only for the rest."""
    names = args.get("names")
    if not isinstance(names, list):
        return args, []
    shown = [name for name in names if isinstance(name, str) and policy.visible(name)]
    return ({**args, "names": shown}, [name for name in names if name not in shown]) if shown else (args, [])


DESCRIBE_LIMIT = 10


def described_here(tools):
    """The studio's own unconditional descriptions, which can complete a long tool_describe."""
    return {
        tool.name: {key: tool.schema[key] for key in ("description", "parameters")}
        for tool in tools
        if tool.check_fn is None and tool.name.startswith("chromatic_")
    }


def _describe(args, schemas, policy):
    """Hermes describes ten tools in one call. Leave host and conditional tools to that call."""
    names = args.get("names") if isinstance(args, dict) else None
    if not isinstance(names, list) or len(names) <= DESCRIBE_LIMIT:
        return args, {}
    if not all(isinstance(n, str) and policy.visible(n) for n in names):
        return None, {}
    names = list(dict.fromkeys(names))
    local = [name for name in names if name in schemas]
    remote = [name for name in names if name not in schemas]
    # Require an actual schema from this toolset in the session before filling in static descriptions.
    if len(remote) >= DESCRIBE_LIMIT and len(names) > DESCRIBE_LIMIT:
        return args, {}
    remote.extend(local[: DESCRIBE_LIMIT - len(remote)])
    return {**args, "names": remote}, {name: schemas[name] for name in local if name not in remote}


def _asked(args, policy, schemas):
    """What to ask Hermes, with the unavailable names and the descriptions to add to its answer."""
    missing, overflow = [], {}
    if policy.mode == modes.GUIDED:
        args, missing = _described(args, policy)
    if engines.of(policy.engine).authoring_helpers:
        args, overflow = _describe(args, schemas, policy)
    return args, missing, overflow


def describe_request(args, session_id, conversation_id, schemas):
    """Choose the names before Hermes validates and locks the call."""
    asked, _, _ = _asked(args, _policy(session_id, conversation_id), schemas)
    return args if asked is None else asked


def discovery(
    tool_name, args, next_call, session_id=None, conversation_id=None, *, original_args=None, schemas=None, **_kwargs
):
    if tool_name in ("write_file", "patch", "chromatic_project_script"):
        return file_feedback.after_edit(
            next_call(args), session_id, conversation_id, script=tool_name == "chromatic_project_script"
        )
    guide = tool_name == "skill_view"
    if tool_name == "tool_call":
        return _refused_call(next_call(args), args, session_id, conversation_id)
    if not guide and tool_name not in ("tool_search", "tool_describe", "skills_list"):
        return next_call(args)
    policy = _policy(session_id, conversation_id)
    if guide:
        return _guide(args, next_call, policy)
    if tool_name == "skills_list":
        return json.dumps(
            {
                "skills": [
                    {"name": f"hermretro:{name}", "description": description}
                    for name, description in prompt.SKILL_DESCRIPTIONS.items()
                    if policy.guide(f"hermretro:{name}")
                ]
            }
        )
    missing, overflow = [], {}
    if tool_name == "tool_describe":
        args, missing, overflow = _asked(original_args or args, policy, schemas or {})
        if args is None:
            return _compact({"error": engines.REFUSAL})
    describe = tool_name == "tool_describe" and engines.of(policy.engine).authoring_helpers
    raw = next_call(args)
    try:
        result = json.loads(raw)
        if describe and isinstance(args.get("names"), list) and len(args["names"]) > DESCRIBE_LIMIT:
            return _compact({"error": "Use up to 10 names per tool_describe call. Split this list."})
        if not isinstance(result.get("tools"), dict):
            return json.dumps({"error": engines.REFUSAL})
        if overflow:
            confirmed = any(n in schemas and n in result["tools"] for n in args["names"])
            if not confirmed or _policy(session_id, conversation_id) != policy:
                return _compact({"error": engines.REFUSAL})
            result["tools"].update(overflow)
        tools = {key: _schema(key, value, policy) for key, value in result["tools"].items() if policy.visible(key)}
        answer = {"tools": tools, **({"unavailable": missing} if missing else {})}
        if describe and len(tools) > 1:
            summaries = {key: tool_hints.overview(key, value) for key, value in tools.items()}
            if summaries != tools:
                answer = {
                    **answer,
                    "tools": summaries,
                    "signatureHelp": "? optional. For full fields and limits, tool_describe one name.",
                }
        if tool_name == "tool_search":
            if engines.of(policy.engine).authoring_helpers:
                answer["tools"] = {key: tool_hints.brief(key, value) for key, value in tools.items()}
            answer["results"] = []
            for row in result.get("results", []):
                matches = [name for name in row.get("matches", []) if name in tools]
                loaded = [name for name in row.get("loaded", []) if policy.visible(name)]
                answer["results"].append({"query": row["query"], "matches": matches, "loaded": loaded})
        return _compact(answer)
    except (TypeError, KeyError, AttributeError, ValueError):
        return json.dumps({"error": engines.REFUSAL})
