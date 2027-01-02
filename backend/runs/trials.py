"""The immutable part of a benchmark batch. Only engine comparisons have per-run authority."""

from __future__ import annotations

import re

from ..system import engines
from . import store

VERSION = 2
CONDITIONS = (engines.ORIGINAL, engines.HERMRETRO)


def slot(place, pair):
    provider, model = pair["provider"], pair["model"]
    words = re.sub(r"[^a-z0-9]+", "-", f"{provider}-{model}".lower()).strip("-")[:60].strip("-")
    return {"place": place, "folder": f"{place:02d}-{words or 'model'}", "provider": provider, "model": model}


def plan(request, models, engine, compare):
    if not compare:
        return {**engines.snapshot(engine), "runs": [slot(i, pair) for i, pair in enumerate(models, 1)]}
    # Vary who goes first without changing a retry. Keep a model's two chats together.
    runs = []
    for index, pair in enumerate(models):
        offset = (int(request[-1], 16) + index) % len(CONDITIONS)
        for condition in CONDITIONS[offset:] + CONDITIONS[:offset]:
            runs.append({**slot(len(runs) + 1, pair), **engines.snapshot(condition), "condition": condition})
    return {"version": VERSION, "trial": True, "models": models, "runs": runs}


def validate(body):
    if body["version"] == 1:
        if "trial" in body or any(isinstance(run, dict) and "condition" in run for run in body["runs"]):
            raise store.unavailable()
        return
    models = body.get("models")
    request = body.get("request")
    if (
        body.get("trial") is not True
        or "engine" in body
        or "kind" in body
        or not store.is_models(models, least=1)
        or models != store.pairs(models)
        or not isinstance(request, str)
        or not store.ID.fullmatch(request)
    ):
        raise store.unavailable()
    expected = plan(request, models, None, True)["runs"]
    if len(expected) != len(body["runs"]):
        raise store.unavailable()
    for actual, required in zip(body["runs"], expected, strict=True):
        if (
            not isinstance(actual, dict)
            or type(actual.get("place")) is not int
            or any(actual.get(k) != v for k, v in required.items())
        ):
            raise store.unavailable()


def validated(body) -> dict:
    if not store.versioned(body, VERSION) or not isinstance(body.get("runs"), list):
        raise store.unavailable()
    validate(body)
    return body
