"""Bridge the host's early required-field probe and V3 request middleware.

Hermes probes a deferred target before the conversation is known. The probe can
accept an alternative spelling. The final SDK model still requires canonical
fields, and only a V3 conversation can translate the alternatives.
"""

from copy import deepcopy

PATH_FIELDS = {"chromatic_graphics_analyze": "assetPath", "chromatic_project_script": "script"}
_INSPECT = "chromatic_emulator_inspect"
_STEP = "chromatic_emulator_step"
_REQUIRED = {**PATH_FIELDS, _INSPECT: "view"}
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
        return result
    field = _REQUIRED.get(name)
    if not field or params.get("required") != [field] or "oneOf" in params:
        return params
    result = deepcopy(params)
    fields = result["properties"]
    canonical = {"required": result.pop("required")}
    if name in PATH_FIELDS:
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
        return {**schema, key: params}
    alias = "path" if name in PATH_FIELDS else "sprites"
    if "oneOf" not in params or alias not in params.get("properties", {}):
        return schema
    params = deepcopy(params)
    del params["properties"][alias], params["oneOf"]
    params["required"] = [_REQUIRED[name]]
    return {**schema, key: params}
