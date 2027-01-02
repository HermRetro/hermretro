"""Rank optional C helpers without loading packaged source or returning code."""

import re

from ...system import engines
from .. import source_files, workspace
from . import topics

# Common words in short requests and call examples carry no gameplay intent.
FILLER = "a an and are as at be by can do for from game have i in is it need of on or per the to use want with"
IGNORE = frozenset(FILLER.split())


def singular(word):
    if word in ("always", "atlas"):
        return word
    if word.endswith("ies"):
        return word[:-3] + "y"
    if word.endswith(("xes", "ches", "shes", "sses", "zzes")) or word in ("zeroes", "heroes", "echoes", "atlases"):
        return word[:-2]
    if len(word) > 3 and word.endswith("s") and not word.endswith(("ss", "us", "is")):
        return word[:-1]
    return word


def terms(text):
    return {singular(word) for word in re.findall(r"[^\W_]+", text.casefold()) if word not in IGNORE}


# A long design document mentions the target platform, deliverables and testing
# even when none of those are mechanics. Match code examples only on explicit queries.
BOILERPLATE = frozenset(
    [
        "rom",
        "color",
        "title",
        "play",
        "gameplay",
        "test",
        "check",
        "control",
        "end",
        "restart",
        "start",
        "include",
        "style",
        "full",
        "new",
        "after",
        "before",
    ]
)


def ranked(catalog, query, brief="", suggestions=(), *, preferred=None):
    explicit = terms(query)
    words = explicit | (terms(brief) - BOILERPLATE)
    # In a full sentence, generic verbs and counts match dozens of argument
    # names. Keep them for tie-breaking, and for literal or single-word searches.
    intent = topics.intent(explicit)
    words |= intent
    candidates = []
    wanted = {tip.package for tip in suggestions}
    for name, meta in catalog.summaries():
        direct = terms(name.removeprefix("kit:")) & words
        description = terms(meta.description) & words
        tags = terms(meta.keywords) & words
        matched = direct | description | tags
        # Keep partial lookups such as "invuln" and C function fragments useful.
        if not matched and name != query and name != preferred and name not in wanted:
            text = f"{name} {meta.description} {meta.keywords}"
            if len(query) < 3 or query not in text.casefold():
                continue
        # Multiple declared mechanics beat incidental argument names.
        # A single common keyword should not swamp more specific requests.
        labels = terms(meta.topics) & words
        declared = labels | description
        # A specific match in the maker's own library can be hidden by a
        # one-word shortcut (for instance, a meter drawn on the HUD).
        custom = name not in catalog.stock and not name.startswith(("api:", "kit:"))
        score = (
            name == query,
            name in wanted,
            custom and len(declared & intent) >= 2,
            name == preferred,
            len(declared & intent) >= 2 or bool(direct & declared & intent),
            len(matched & intent),
            len(matched & explicit),
            len(matched),
            len(direct),
            len(declared),
            len(description),
            len(labels),
            len(tags),
        )
        candidates.append((score, matched, name, meta))

    # Cover distinct mechanics before repeating suggestions for the same need.
    # Stable ties preserve catalog order, even across pages.
    alternatives = []
    covered = set()
    for _, matched, name, meta in sorted(candidates, key=lambda item: item[0], reverse=True):
        if name in (query, preferred) or name in wanted or matched - covered:
            covered.update(matched)
            yield name, meta
        else:
            alternatives.append((name, meta))
    yield from alternatives


def search(catalog, query="", offset=0, namesOnly=False, limit=64):
    return _results(catalog, "", query, offset, namesOnly, limit)


def _results(catalog, brief, query="", offset=0, namesOnly=False, limit=64):
    if not isinstance(query, str) or type(offset) is not int or offset < 0:
        raise ValueError("Use text and a non-negative offset.")
    if type(limit) is not int or not 1 <= limit <= 64:
        raise ValueError("Use a result limit from 1 to 64.")
    if type(namesOnly) is not bool:
        raise ValueError("namesOnly must be true or false.")
    query = query.strip().casefold()
    if call := catalog.guidance.exact(query):
        name, signature = call
        if namesOnly:
            return {"names": [] if offset else [name]}
        return {"matches": {}} if offset else {"matches": {name: signature}, "inspect": [name]}
    if event := catalog.guidance.event(query):
        key = "studio:" + event["command"]
        if namesOnly:
            return {"names": [] if offset else [key]}
        if offset:
            return {"matches": {}}
        next_step = "api:studio" if event["route"] == "import" else "api:events"
        label = "Check arguments with p.report()" if event["route"] == "import" else "Port this event"
        return {"matches": {key: label + ". " + event["verify"]}, "inspect": [key, event["inspect"], next_step]}
    suggestions = catalog.suggestions(query or brief)
    focus = None
    action_words = None
    if query and not brief and not suggestions:
        positive = topics.positive(query)
        words = terms(positive)
        focus = topics.focus(words, catalog.guidance)
        if not focus and positive == query and not offset and not namesOnly:
            action_words = words
    if query or brief:
        matches = ranked(catalog, query, brief, suggestions, preferred=focus.topic if focus else None)
    else:
        matches = catalog.summaries()
    size = 6 if query or brief else 16
    if query and not brief:
        size = 3
    end = offset + (limit if namesOnly else min(limit, size))
    page = {}
    result = {}
    for index, (name, meta) in enumerate(matches):
        if not index and not offset and not namesOnly:
            if action_words:
                focus = topics.action(name, action_words, catalog.guidance)
            # A recognized single mechanic can give the call immediately.
            # Compound requests keep breadth. Alternatives remain pageable.
            if focus and focus.topic == name and not re.search(r"\b(and|or|plus|also)\b|[,;/+&]", query):
                end = 1
        if index == end:
            result["next"] = end
            break
        if index >= offset:
            page[name] = meta.description
    if namesOnly:
        return {"names": list(page), **result}
    if not offset:
        inspect = [tip.name for tip in suggestions if tip.package in page]
        if inspect:
            result["inspect"] = inspect[:3]
        elif focus and next(iter(page), None) == focus.topic:
            result.update(focus.hint(catalog.guidance))
    return {"matches": page, **result}


BRIEFS = ("GAME-BRIEF.md", "FIRST-BUILD.md")


def _brief(root, name):
    path = root / "docs/game" / name
    if name in BRIEFS and workspace.allowed(root, engines.HERMRETRO, str(path)):
        return source_files.read(path, 256 << 10)[:16384].decode(errors="replace")
    return None


def from_plan(catalog, *, plan, **options):
    """Use the same ranking as an explicit query. Never send the brief back in the result."""
    if type(plan) is not bool:
        raise ValueError("plan must be boolean.")
    if plan:
        for name in BRIEFS:
            if text := _brief(catalog.root, name):
                return _results(catalog, text, **options)
        else:
            raise ValueError("No game brief yet. Search by mechanic with query.")
    return search(catalog, **options)
