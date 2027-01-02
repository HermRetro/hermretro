"""Bridge the host's early required-field probe and HermRetro Engine request middleware.

Hermes probes a deferred target before the conversation is known. The probe can
accept an alternative spelling. The final SDK model still requires canonical
fields, and only a HermRetro Engine conversation can translate the alternatives.
"""

from copy import deepcopy

PATH_FIELDS = {"chromatic_graphics_analyze": "assetPath", "chromatic_project_script": "script"}
_INSPECT = "chromatic_emulator_inspect"
_STEP = "chromatic_emulator_step"
_COMPONENT = "chromatic_component_add"
_ROM = "chromatic_rom_inspect"
_REQUIRED = {**PATH_FIELDS, _INSPECT: "view", _COMPONENT: "names", _ROM: "romPath"}
_WAIT = {
    "type": "object",
    "minProperties": 1,
    "maxProperties": 1,
    "propertyNames": {"pattern": "^[A-Za-z_][A-Za-z_0-9]{0,255}$"},
    "additionalProperties": {"type": "integer", "minimum": -32768, "maximum": 32767},
}


def _leg(params):
    route = params.get("properties", {}).get("route", {})
    return route.get("items", {}).get("properties", {})


def probe(name, params):
    if name == _STEP and "until" in _leg(params):
        result = deepcopy(params)
        leg = _leg(result)
        leg["until"] = {"anyOf": [leg["until"], deepcopy(_WAIT)]}
        fields = result["properties"]
        fields["expect"] = {"type": "object"}
        if fields.get("feedback", {}).get("const") is True:
            fields["feedback"] = {"anyOf": [fields["feedback"], {"const": False}]}
        return result
    field = _REQUIRED.get(name)
    if not field or params.get("required") != [field] or "oneOf" in params:
        return params
    result = deepcopy(params)
    fields = result["properties"]
    canonical = {"required": result.pop("required")}
    if name == _ROM:
        # Only the empty request may use the selected game's sole standard build.
        result["oneOf"] = [canonical, {"maxProperties": 0}]
    elif name == _COMPONENT:
        # An extra wrapper must repeat the exact target and contain a full canonical call.
        fields["name"] = {"type": "string", "const": name}
        fields["arguments"] = deepcopy(params)
        canonical["not"] = {"anyOf": [{"required": ["name"]}, {"required": ["arguments"]}]}
        result["oneOf"] = [canonical, {"required": ["name", "arguments"], "maxProperties": 2}]
    elif name in PATH_FIELDS:
        fields["path"] = deepcopy(fields[field])
        result["oneOf"] = [canonical, {"required": ["path"]}]
    else:
        fields["sprites"] = {"type": "boolean", "const": True}
        canonical["not"] = {"required": ["sprites"]}
        result["oneOf"] = [
            canonical,
            {"required": ["sprites"], "maxProperties": 1},
            {
                "required": ["symbol"],
                "properties": {"symbol": {}, "length": {}},
                "additionalProperties": False,
            },
        ]
    return result


def canonical(name, schema):
    """Advertise only the engine spelling in direct and deferred catalogs."""
    if name not in _REQUIRED and name != _STEP:
        return schema
    key = "parameters" if "parameters" in schema else "input_schema"
    params = schema.get(key, {})
    if name == _STEP:
        forms = _leg(params).get("until", {}).get("anyOf")
        if not isinstance(forms, list) or len(forms) != 2 or forms[1] != _WAIT:
            return schema
        params = deepcopy(params)
        leg = _leg(params)
        leg["until"] = leg["until"]["anyOf"][0]
        fields = params["properties"]
        fields.pop("expect", None)
        feedback = fields.get("feedback", {}).get("anyOf")
        if isinstance(feedback, list) and len(feedback) == 2 and feedback[1] == {"const": False}:
            fields["feedback"] = feedback[0]
        return {**schema, key: params}
    aliases = {_INSPECT: ("sprites",), _COMPONENT: ("name", "arguments"), _ROM: ()}.get(name, ("path",))
    if "oneOf" not in params or not all(key in params.get("properties", {}) for key in aliases):
        return schema
    params = deepcopy(params)
    for alias in aliases:
        del params["properties"][alias]
    del params["oneOf"]
    params["required"] = [_REQUIRED[name]]
    return {**schema, key: params}
