"""Rank optional C helpers without loading packaged source or returning code."""

import re

from .shipped import SHIPPED

# Common words in short requests and call examples carry no gameplay intent.
FILLER = "a an and are as at be by can do for from game have i in is it need of on or per the to use want with"
IGNORE = frozenset(FILLER.split())


def singular(word):
    if word.endswith("ies"):
        return word[:-3] + "y"
    if word.endswith(("xes", "ches", "shes")):
        return word[:-2]
    if len(word) > 3 and word.endswith("s") and not word.endswith(("ss", "us", "is")):
        return word[:-1]
    return word


def terms(text):
    return {singular(word) for word in re.findall(r"[^\W_]+", text.casefold()) if word not in IGNORE}


def ranked(catalog, query):
    words = terms(query)
    candidates = []
    for name, meta in catalog.summaries():
        direct = terms(name) & words
        description = terms(meta.description) & words
        tags = terms(meta.keywords) & words
        usage = meta.use if name in SHIPPED else ""
        matched = direct | description | tags | (terms(usage) & words)
        # Keep partial lookups such as "invuln" and C function fragments useful.
        if not matched and name != query:
            text = f"{name} {meta.description} {meta.keywords} {usage}"
            if len(query) < 3 or query not in text.casefold():
                continue
        score = (name == query, len(matched), len(direct), len(description), len(tags))
        candidates.append((score, matched, name, meta))

    # Cover distinct mechanics before repeating suggestions for the same need.
    # Stable ties preserve catalog order, even across pages.
    alternatives = []
    covered = set()
    for _, matched, name, meta in sorted(candidates, key=lambda item: item[0], reverse=True):
        if name == query or matched - covered:
            covered.update(matched)
            yield name, meta
        else:
            alternatives.append((name, meta))
    yield from alternatives


def search(catalog, query="", offset=0):
    if not isinstance(query, str) or type(offset) is not int or offset < 0:
        raise ValueError("Use text and a non-negative offset.")
    query = query.strip().casefold()
    matches = ranked(catalog, query) if query else catalog.summaries()
    end = offset + (6 if query else 16)
    page = {}
    for index, (name, meta) in enumerate(matches):
        if index == end:
            return {"matches": page, "next": end}
        if index >= offset:
            page[name] = meta.description
    return {"matches": page}
