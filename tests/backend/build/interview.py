"""Exercise saved interview sessions from before project-first Guided."""

import json

from backend.build.gateway import build_rpcs, stage_tools


def saved_stages(profile):
    return {
        "profile": profile,
        "guided": True,
        "approved": [],
        "openTopics": [],
        "required": ["playtest"],
        "interview": [],
    }


def saved_chat(registry, chat):
    """Load the stored shape that older Desktop sessions actually used."""
    with registry.locked():
        data = registry.load()
        record = data["pending"][chat]
        record["stages"] = saved_stages(record["profile"])
        registry.save(data)


def interview(call, build, chat, *, title, play):
    def pick(topics, questions, bases, choices, answers):
        asked = call("chromatic_plan_ask", dict(topics=topics, questions=questions, bases=bases, choices=choices))
        if not asked.get("ok"):
            raise AssertionError(asked)
        current = build({"action": "plan", "stored": chat})["plan"]
        if current["subjects"] != topics:
            raise AssertionError(current["subjects"])
        result = build({"action": "answer", "stored": chat, "review": current["review"], "answers": answers})
        if not result.get("ok"):
            raise AssertionError(result)
        return result["stages"]

    pick(
        ["play", "look", "name"],
        ["What should happen?", "How should the light look?", "What do we call it?"],
        ["given", "ink:.11./1221/1221/.11.", "given"],
        [[play], ["Gold|Sunrise|123,c73,fea", "Blue|Moonlight|124,58a,bff"], [title]],
        [0, 0, 0],
    )
    return pick(
        ["cover", "start"],
        ["Which cover?", "How should it open?"],
        ["scene:123,c73,fea t 80 30 16 2 @name", "scene:123,c73,fea o 80 72 19 1"],
        [
            ["Sky|Full sun|p 56 50 12 @look", "Horizon|Sunset|p 56 90 12 @look;b 0 112 160 32 0"],
            ["Direct|Start immediately|b 0 80 160 64 2", "Title|Open on the name|t 80 26 15 2 @name"],
        ],
        [1, 0],
    )


def complete_interview(chat, title="Reef", play="Watch the light change."):
    def call(_name, args):
        return json.loads(stage_tools.plan_ask_handler(args, session_id=chat))

    return interview(call, build_rpcs.rpc_build(None), chat, title=title, play=play)
