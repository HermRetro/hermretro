"""Point a V3 maker at one tested example, using only built-in names in automatic hints."""

import re
from dataclasses import dataclass

from ...system import paths
from .. import source_files


@dataclass(frozen=True)
class Recipe:
    page: str
    calls: tuple[str, ...]
    budget: str


# The executable examples live in the guide. ROM tests run precisely those blocks.
RECIPES = {
    "recipe:platformer": Recipe("platformer", ("g.player", "actor.ability", "g.door"), "1 room, 4 actors"),
    "recipe:shooter": Recipe(
        "shooter", ("g.shooter", "actor.attack", "actor.recovery", "g.combat.shield", "g.wave"), "2 actors, shot pool"
    ),
    "recipe:pointer": Recipe("pointer", ("g.pointer", "g.hotspot"), "1 cursor, 2 hotspots"),
    "recipe:tasks": Recipe("tasks", ("g.task", "g.controls"), "1 actor, 1 task, 1 local"),
    "recipe:bookmark": Recipe("saves", ("g.save.enable", "g.reboot"), "1 slot, cartridge RAM"),
    "recipe:undo": Recipe("turns", ("g.undo", "g.controls"), "7 bytes of history"),
}


@dataclass(frozen=True)
class Suggestion:
    package: str
    name: str
    call: str

    def available(self, guidance):
        if recipe := RECIPES.get(self.name):
            return all("api:" + method in guidance.signatures for method in recipe.calls)
        return self.name in guidance.signatures or bool(guidance.topic(self.name))


# Prefer the requested mechanic over incidental words such as a pause menu
# mentioned while describing a bookmark. A general genre alone never edits a game.
_INTENTS = (
    (
        r"bookmarks?|auto ?save|battery backed|save (?:slots?|progress|data)|power (?:cycle|off)|resume (?:the |my )?(?:game|progress|save)|^resume$",
        Suggestion("save", "recipe:bookmark", "g.save.enable + hr_store + g.reboot"),
    ),
    (
        r"(?:push|crate|box) (?:move )?undo|undo (?:the |a )?(?:last )?(?:push|crate|box)",
        Suggestion("push_history", "api:g.puzzle.undo", "g.puzzle.undo()"),
    ),
    (r"undo|take back (?:the |a )?(?:last )?(?:turn|move)", Suggestion("undo", "recipe:undo", 'mark=g.undo("moves")')),
    (r"shields?|timed guard", Suggestion("combat", "api:g.combat.shield", "g.combat.shield(frames=20,cooldown=60)")),
    (
        r"platformer|double jump|second jump|mid ?air jump|jump (?:once )?again (?:in|while)",
        Suggestion("motion", "recipe:platformer", 'g.player(controller="platformer")'),
    ),
    (
        r"(?:scrolling|rail|horizontal|vertical|side) shooters?|shoot em up|shmup",
        Suggestion("shooter", "recipe:shooter", "g.shooter(at=(16,64))"),
    ),
    (
        r"shooters?|bullet hell|fire rate",
        Suggestion("combat", "recipe:shooter", 'player.attack("shot",cooldown=8,repeat=True)'),
    ),
    (
        r"point (?:and |n )?click|hot ?spots?|clickable (?:objects?|targets?)",
        Suggestion("pointer", "recipe:pointer", "g.pointer(at=(16,40)) + g.hotspot"),
    ),
    (
        r"(?:parallel|concurrent|independent|background) (?:scripts?|tasks?)|coroutines?|script threads?",
        Suggestion("tasks", "recipe:tasks", 'g.task("guard",("wait",30),("do","++turn"),loop=True)'),
    ),
)
_PATTERNS = [(re.compile(r"\b(?:" + words + r")\b"), suggestion) for words, suggestion in _INTENTS]
_EXCLUDE = re.compile(r"\b(?:no|never|without|avoid|not|don t|remove|disable)\b(?: \w+){0,4} $")


def suggestions(text):
    clean = re.sub(r"[^a-z0-9]+", " ", text.casefold()).strip()
    specific_undo = False
    seen = set()
    for pattern, tip in _PATTERNS:
        if tip.name in seen or (specific_undo and tip.package == "undo"):
            continue
        match = pattern.search(clean)
        if match and not _EXCLUDE.search(clean[max(0, match.start() - 64) : match.start()]):
            if tip.package == "push_history":
                specific_undo = True
            seen.add(tip.name)
            yield tip


def mechanic_hint(text):
    """Only constant strings may leave this function. No user text, project files or personal plugins."""
    if tip := next(suggestions(text), None):
        return {"inspect": tip.name, "use": tip.call}
    return None


def describe(name, guidance):
    recipe = RECIPES.get(name)
    if not recipe:
        raise ValueError("Choose " + ", ".join(RECIPES))
    reply = guidance.methods(["api:" + call for call in recipe.calls], required=False)
    if reply.get("not_found"):
        raise ValueError(f"{name} needs a newer conversion. Inspect {', '.join(reply['not_found'])} in this project.")
    page = f"references/{recipe.page}.md"
    text = source_files.read(paths.PLUGIN_ROOT / "skills/engine-v3" / page, 32768).decode()
    examples = [
        block for block in re.findall(r"^```python\n([\s\S]*?)^```", text, re.MULTILINE) if "g.build()" in block
    ]
    if len(examples) != 1:
        raise ValueError(f"Open {page} for the current example.")
    return {**reply, "reference": page, "example": examples[0].strip(), "uses": recipe.budget}
