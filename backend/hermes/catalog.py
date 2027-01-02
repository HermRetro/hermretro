"""Filter the model's tools and the separate deferred discovery catalog per request."""

from __future__ import annotations

import json
import re
import textwrap
from copy import deepcopy
from functools import lru_cache, partial

from ..system import engine_api, engines, modretro
from ..library import Access
from ..build import modes, pipeline, plan_stages
from . import (
    deferred,
    deferred_forms,
    iteration,
    tool_hints,
    api,
    authoring,
    file_feedback,
    guides,
    guided_tools,
    host,
    project_files,
    prompt,
    results,
    scope,
    stage_context,
)


def _policy(session_id, conversation_id=None):
    try:
        return scope.current(session_id, conversation_id)
    except Exception:
        return Access()


def _system_text(text, policy):
    if isinstance(text, str) and policy.release and policy.release.operations:
        from . import workflow

        text = text.replace(workflow.SYSTEM_PROMPT_SECTION, authoring.portable_rules(policy.release))
    if not isinstance(text, str) or "hermretro:" not in text:
        return text
    hidden = [f"hermretro:{name}" for name in prompt.SKILL_DESCRIPTIONS if not policy.guide(f"hermretro:{name}")]
    text = "".join(line for line in text.splitlines(keepends=True) if not any(name in line for name in hidden))
    # The host's skill index is shared. Expand its short registration labels only
    # on lines for this chat's own skills, leaving every other section untouched.
    for name, description in guides.descriptions(policy.engine).items():
        label = prompt.SKILL_DESCRIPTIONS[name]
        if label in text:
            text = "".join(
                line.replace(label, description) if f"hermretro:{name}" in line else line
                for line in text.splitlines(keepends=True)
            )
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
            description = "Reason for a working sample or playable review."
        if engines.of(policy.engine).game_plugins and (limit := fields["unfinished"].get("maxLength")):
            result["description"] = (
                f'Preview with {{"unfinished":"Final boss untested"}} (reason string ≤{limit}). '
                "For delivery omit unfinished. " + result.get("description", "")
            )
        fields["unfinished"]["description"] = description
    return result


def _scoped(policy):
    engine = engines.of(policy.engine)
    return (
        policy.mode == modes.GUIDED
        or engine.native_chat
        or engine.game_plugins
        or bool(engine.release and engine.release.operations)
    )


def _listed(text, policy):
    """Hermes embeds either names or one-line descriptions of deferred tools."""
    native = engines.of(policy.engine).native_chat

    def kept(line):
        if line.startswith("- "):
            name, sep, summary = line[2:].partition(":")
            if not policy.visible(name):
                return None
            if native and sep and name.startswith("chromatic_"):
                # The worker's first sentence can advertise options the studio never offers.
                own = _schema(name, {"description": summary.strip()}, policy)["description"]
                first, stop, _ = own.partition(". ")
                return f"- {name}: " + textwrap.shorten(first + stop.strip(), width=80, placeholder="…")
        if line.startswith("chromatic_"):
            return ", ".join(name for name in line.split(", ") if policy.visible(name)) or None
        return line

    listed = "\n".join(line for line in map(kept, text.split("\n")) if line is not None)
    if (native or engines.of(policy.engine).game_plugins) and listed != text:
        # Counts in these headings describe the unfiltered, shared toolset.
        listed = re.sub(r"^Search \d+ additional tools", "Search additional tools", listed)
        listed = re.sub(r"^chromatic tools \(\d+\):$", "chromatic tools:", listed, flags=re.MULTILINE)
    return listed


def _report_schema(schema, limits):
    result = deepcopy(schema)
    fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
    for key, width in (("title", limits.title), ("summary", limits.summary)):
        if key in fields:
            fields[key]["maxLength"] = width
    for key, width in (("tested", limits.tested), ("untested", limits.untested), ("notes", limits.notes)):
        if "items" in fields.get(key, {}):
            fields[key]["items"]["maxLength"] = width
    if "tested" in fields:
        fields["tested"]["maxItems"] = limits.results
    for key, item, width in (("changes", "text", limits.change), ("questions", "check", limits.untested)):
        entry = fields.get(key, {}).get("items", {}).get("properties", {}).get(item)
        if entry is not None:
            entry["maxLength"] = width
    return result


def _legacy_schema(name, schema, engine):
    """Keep older chats on their own limits when the shared server also supports V3."""
    if name not in {
        "chromatic_emulator_inspect",
        "chromatic_emulator_observe",
        "chromatic_emulator_step",
        "chromatic_emulator_run",
        "chromatic_rom_build",
        "chromatic_game_info",
        "chromatic_game_publish",
    }:
        return schema
    result = deepcopy(schema)
    fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
    if name == "chromatic_game_info":
        action = fields.get("controls", {}).get("additionalProperties")
        if isinstance(action, dict) and "maxLength" in action:
            action["maxLength"] = 60
    elif name == "chromatic_game_publish":
        if "mode" in fields:
            fields["mode"].update(
                enum=["source", "game", "web"],
                description="source by default. Updates keep the last release’s mode. web is local only, a standalone index.html.",
            )
    elif name == "chromatic_emulator_inspect":
        views = fields.get("view", {}).get("enum", [])
        fields.pop("rect", None)
        for view in ("symbols", "screen"):
            if view in views:
                views.remove(view)
    else:
        if "route" in fields:
            fields["route"]["maxItems"] = engine.route_steps
        if "routeSteps" in fields:
            fields["routeSteps"]["maximum"] = engine.route_steps
        if "scale" in fields:
            fields["scale"].update(
                maximum=4, description="Scale images with square pixels (contact sheets default to 2×)."
            )
        probe = fields.get("tryInput") or fields.get("quickCheck")
        if probe and "within" in probe.get("properties", {}):
            probe["properties"]["within"]["maximum"] = 60
    return result


def _schema(name, schema, policy):
    """Scope both an advertised function and a deferred description, without editing Hermes's copy."""
    if name == "chromatic_engine_call" and policy.release:
        ops = [
            op
            for op in policy.release.operations
            if op.role != "open" and (op.role == "create") == (policy.root is None)
        ]
        key = "input_schema" if "input_schema" in schema else "parameters"
        fields = deepcopy(
            schema.get(
                key, {"type": "object", "properties": {"operation": {"type": "string"}, "inputs": {"type": "object"}}}
            )
        )
        if policy.release.adapter == engine_api.CHROMATIC:
            tool = modretro.extension()
            fields["properties"]["operation"]["enum"] = [tool["name"]]
            fields["properties"]["inputs"] = deepcopy(tool["inputSchema"])
            fields["required"] = ["operation", "inputs"]
            return {**schema, key: fields, "description": tool["description"]}
        fields["properties"]["operation"]["enum"] = [op.name for op in ops]
        if ops and all(op.fields == ops[0].fields for op in ops):
            fields["properties"]["inputs"] = ops[0].schema()["inputSchema"]
            fields["required"] = ["operation", "inputs"] if ops[0].fields else ["operation"]
        description = " ".join(
            f"{op.name} ({op.role}). {op.description} Required inputs {dict(op.fields)}." for op in ops
        )
        return {**schema, key: fields, "description": description}
    schema = deferred_forms.canonical(name, schema)
    if name in ("tool_search", "tool_describe", "tool_call") and engines.of(policy.engine).game_plugins:
        schema = deferred.schema(name, schema, policy)
    if name == "tool_search" and _scoped(policy):
        return {**schema, "description": _listed(schema.get("description", ""), policy)}
    if name == "chromatic_present_game":
        return _present_game(schema, policy)
    if name == "chromatic_build_report":
        schema = _report_schema(schema, engines.of(policy.engine).report)
    engine = engines.of(policy.engine)
    if not engine.game_plugins:
        schema = _legacy_schema(name, schema, engine)
    if name in ("chromatic_plan_ask", "chromatic_plan_review"):
        schema = guided_tools.schema(name, schema, policy)
    if name == "chromatic_project_create" and not engines.of(policy.engine).open_design:
        schema = deepcopy(schema)
        schema.get("parameters", schema.get("input_schema", {})).get("properties", {}).pop("foundation", None)
    if name == "chromatic_rom_build" and (policy.child or not engines.of(policy.engine).game_plugins):
        schema = deepcopy(schema)
        fields = schema.get("parameters", schema.get("input_schema", {})).get("properties", {})
        for key in ("convert", "pocket"):
            fields.pop(key, None)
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
    parent = not policy.child and not host.is_child(session_id) and not host.is_child(conversation_id)
    if parent:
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
            if (
                engines.of(policy.engine).native_chat
                or engines.of(policy.engine).game_plugins
                or (policy.release and policy.release.operations)
            ):
                filtered[key] = [deferred.message(msg, policy, _schema) for msg in filtered[key]]
            if reminder:
                for msg in filtered[key]:
                    if isinstance(msg, dict) and msg.get("role") in ("system", "developer"):
                        msg["content"] = _remind(msg.get("content"), reminder)
                        reminder = ""
                        break
            shorten = None
            if chosen.shortens_results:
                shorten = partial(
                    file_feedback.compact,
                    files=chosen.shortens_files,
                    studio=engines.of(policy.engine).game_checks,
                    composed=engines.of(policy.engine).game_plugins and not policy.child,
                    components=(engines.of(policy.engine).suggest_components or engines.of(policy.engine).game_plugins)
                    and policy.components
                    and parent,
                )
            if policy.mode == modes.GUIDED and policy.stages:
                played = stage_context.shorten_playtests(filtered[key])
                filtered[key] = stage_context.trim(played, policy.stages, shorten)
            if shorten:
                filtered[key] = iteration.attach(shorten(filtered[key]), tip)
            if parent and policy.mode == modes.GUIDED and policy.stages:
                filtered[key] = stage_context.decision_cues(filtered[key], policy.stages)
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


def _described(args, policy):
    """One unavailable name fails the whole request, so ask only for the rest."""
    names = args.get("names") if isinstance(args, dict) else None
    if not isinstance(names, list):
        return args, []
    shown, missing = [], []
    for name in names:
        if not isinstance(name, str):
            return None, []
        (shown if policy.visible(name) else missing).append(name)
    alternatives = deferred.file_alternatives(missing, policy)
    if alternatives:
        shown = list(dict.fromkeys([*shown, *alternatives.values()]))
    return ({**args, "names": shown}, missing) if shown and missing else (args, [])


DESCRIBE_LIMIT = deferred.DESCRIBE_LIMIT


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
    missing = []
    if _scoped(policy):
        args, missing = _described(args, policy)
    args, overflow = _describe(args, schemas, policy)
    return args, missing, overflow


def tool_request(name, args, session_id, conversation_id, schemas):
    """Normalize arguments through the catalog bound to this activation."""
    from . import v3_requests

    if name == "tool_describe":
        return describe_request(args, session_id, conversation_id, schemas)
    if name == "tool_search":
        return deferred.search_page(args, scope.current(session_id, conversation_id))[0]
    if name == "skill_view":
        return guides.request(args, scope.current(session_id, conversation_id))
    if name in project_files.TOOLS:
        return project_files.request(name, args, scope.current(session_id, conversation_id))
    return v3_requests.request(name, args, session_id, conversation_id)


def describe_request(args, session_id, conversation_id, schemas):
    """Choose the names before Hermes validates and locks the call."""
    asked, _, _ = _asked(args, _policy(session_id, conversation_id), schemas)
    return args if asked is None else asked


def _images(name, raw, policy):
    # The SDK serializes the envelope. Hermes budgets text and image attachments
    # separately only when the executor receives the original dictionary.
    engine = engines.of(policy.engine)
    if (engine.native_chat or engine.game_plugins) and name.startswith("chromatic_") and policy.visible(name):
        return results.restore_images(name, raw)
    return raw


def discovery(
    tool_name, args, next_call, session_id=None, conversation_id=None, *, original_args=None, schemas=None, **_kwargs
):
    if tool_name in (*project_files.TOOLS, "chromatic_project_script"):
        script = tool_name == "chromatic_project_script"
        if not script and original_args is not None and original_args != args:
            raw = project_files.response(
                tool_name, args, original_args, next_call, _policy(session_id, conversation_id)
            )
        else:
            raw = next_call(args)
        if tool_name in project_files.READS:
            return raw
        if isinstance(raw, str) and (
            (script and ".png" in raw.lower()) or (tool_name == "patch" and "matches for old_string" in raw)
        ):
            raw = project_files.feedback(tool_name, args, raw, _policy(session_id, conversation_id))
        return file_feedback.after_edit(raw, session_id, conversation_id, script=script)
    guide = tool_name == "skill_view"
    if tool_name == "tool_call":
        raw = next_call(args)
        policy = _policy(session_id, conversation_id)
        if isinstance(raw, str) and raw.startswith('{"_multimodal"') and (target := scope.wrapped(args)):
            return _images(target[0], raw, policy)
        return deferred.validation(raw, policy, _schema) if _scoped(policy) else raw
    if not guide and tool_name not in ("tool_search", "tool_describe", "skills_list"):
        value = next_call(args)
        if tool_name.startswith("chromatic_") and isinstance(value, str) and value.startswith('{"_multimodal"'):
            return _images(tool_name, value, _policy(session_id, conversation_id))
        return value
    policy = _policy(session_id, conversation_id)
    if guide:
        return _guide(args, next_call, policy)
    if tool_name == "skills_list":
        descriptions = guides.descriptions(policy.engine)
        return json.dumps(
            {
                "skills": [
                    {"name": f"hermretro:{name}", "description": descriptions.get(name, description)}
                    for name, description in prompt.SKILL_DESCRIPTIONS.items()
                    if policy.guide(f"hermretro:{name}")
                ]
            }
        )
    missing, overflow, continuation = [], {}, None
    if tool_name == "tool_search":
        asked, continuation = deferred.search_page(original_args if original_args is not None else args, policy)
        if original_args is not None and asked != args:
            return _compact({"error": engines.REFUSAL})
        args = asked
    if tool_name == "tool_describe":
        asked, missing, overflow = _asked(original_args or args, policy, schemas or {})
        # Hermes has already locked the effective names. A changed policy cannot
        # authorize a different list or add local descriptions to an unrelated call.
        if asked is None or (original_args is not None and asked != args):
            return _compact({"error": engines.REFUSAL})
        args = asked
        names = args.get("names") if isinstance(args, dict) else None
        if isinstance(names, list) and len(names) > DESCRIBE_LIMIT:
            return _compact({"error": f"Use up to {DESCRIBE_LIMIT} names per tool_describe call. Split this list."})
    raw = next_call(args)
    try:
        result = json.loads(raw)
        if not isinstance(result.get("tools"), dict):
            return json.dumps({"error": engines.REFUSAL})
        if overflow:
            confirmed = any(n in schemas and n in result["tools"] for n in args["names"])
            if not confirmed or _policy(session_id, conversation_id) != policy:
                return _compact({"error": engines.REFUSAL})
            result["tools"].update(overflow)
        tools = {key: _schema(key, value, policy) for key, value in result["tools"].items() if policy.visible(key)}
        answer = {"tools": tools, **({"unavailable": missing} if missing else {})}
        if alternatives := deferred.file_alternatives(missing, policy):
            answer["alternatives"] = alternatives
            if any(name in engines.HOST_TOOLS and name not in tools for name in alternatives.values()):
                answer["hint"] = "Call a listed file tool directly if it appears in your tool list."
        if tool_name == "tool_describe" and len(tools) > 1 and engines.of(policy.engine).authoring_helpers:
            summaries = {key: tool_hints.overview(key, value) for key, value in tools.items()}
            if summaries != tools:
                answer = {
                    **answer,
                    "tools": summaries,
                    "signatureHelp": "? optional. For full fields and limits, tool_describe one name.",
                }
        if tool_name == "tool_search":
            if continuation:
                answer["next"], later = deferred.search_page(continuation, policy)
                if later:
                    answer["remainingAfterNext"] = later["queries"]
                answer["more"] = "Only the first page was searched. Pass next to tool_search."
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
