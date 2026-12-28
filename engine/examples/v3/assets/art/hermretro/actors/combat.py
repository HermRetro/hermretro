"""Opt-in weapons, defenses and encounter rewards. One loadout per prefab."""

from dataclasses import dataclass, fields

from ..compiler.contract import ident, number
from ..compiler.emit import module
from .prefabs import defines, index

ELEMENTS = ("normal", "fire", "ice", "electric", "water")
EFFECTS = ("none", "stun", "poison", "slow", "burn")
BUTTONS = ("a", "b", "start", "select")
DIRECTIONS = ("auto", "up", "down", "left", "right")
ORB = "........ ...33... ..3223.. .321123. .321123. ..3223.. ...33... ........"


@dataclass(frozen=True)
class Weapon:
    style: str = "melee"
    button: str = "a"
    damage: int = 1
    reach: int | None = None
    speed: int = 3
    lifetime: int = 54
    cooldown: int = 16
    telegraph: int = 0
    charge: int = 0
    combo: int = 1
    repeat: bool = False
    sprite: str | None = None
    element: str = "normal"
    status: str = "none"
    duration: int = 60
    hitstop: int = 0
    direction: str = "auto"

    window: int | tuple | None = None

    def timing(self, actor):
        attack = actor.clips.get("attack")
        if self.window is None:
            return self.telegraph, 1, self.cooldown
        if not attack:
            raise ValueError(f"{actor.name} needs an attack animation for a frame window")
        first, last = (self.window, self.window) if isinstance(self.window, int) else self.window
        number(first, 0, len(attack.frames) - 1, "first attack frame")
        number(last, first, len(attack.frames) - 1, "final attack frame")
        delay = sum(attack.delays[:first])
        active = sum(attack.delays[first : last + 1]) if self.style == "melee" else 1
        return delay, active, max(self.cooldown, sum(attack.delays[first:]))

    def record(self, art, actor):
        projectile = index(("melee", "shot"), self.style, "attack")
        pose = 0
        if projectile:
            sprite = self.sprite or "default_orb"
            if not self.sprite and sprite not in art.poses:
                art.sprite(sprite, ORB)
            pose = index(list(art.poses), sprite, "shot sprite")
        index(BUTTONS, self.button, "attack button")
        index(DIRECTIONS, self.direction, "shot direction")
        if not projectile and self.direction != "auto":
            raise ValueError("Only shots can have a fixed direction")
        # Zero selects the individual shooter's distance, including per-spawn overrides.
        if self.reach is None:
            reach = 0 if projectile else 12
        else:
            reach = number(self.reach, 1, 255 if projectile else 128, "reach")
        delay, active, recovery = self.timing(actor)
        values = [
            1 + projectile,
            "J_" + self.button.upper(),
            pose,
            number(self.damage, 1, 255, "damage"),
            reach,
            number(self.speed, 1, 16, "projectile speed"),
            number(self.lifetime, 1, 255, "lifetime"),
            number(recovery, 1, 255, "cooldown"),
            number(delay, 0, 254, "telegraph"),
            number(self.charge, 0, 255, "charge"),
            number(self.combo, 1, 8, "combo"),
            int(self.repeat),
            index(ELEMENTS, self.element, "element"),
            index(EFFECTS, self.status, "status"),
            number(self.duration, 1, 255, "duration"),
            number(self.hitstop, 0, 60, "hitstop"),
            number(active, 1, 255, "active ticks"),
            f"CLIP_{actor.name}_attack" if "attack" in actor.clips else 0,
            "J_" + self.direction.upper() if self.direction != "auto" else 0,
        ]
        return "{" + ", ".join(map(str, values)) + "}"


class Combat:
    def __init__(self, game):
        self.game = game
        self.weapons = {}
        self.resistances = {}
        self.rewards = {}
        self.block_button = "0"
        self.parry = 0
        self.shield_frames = self.shield_cooldown = 0

    def equip(self, actor, style, **options):
        if unknown := options.keys() - {field.name for field in fields(Weapon) if field.name != "style"}:
            raise ValueError(f"{actor.name}: unknown attack options {sorted(unknown)}. Inspect api:actor.attack.")
        self.game.use("combat")
        if actor.values.get("role") == "enemy":
            options = {"cooldown": 60, "telegraph": 8, **options}
        self.weapons[actor.name] = Weapon(style, **options)

    def block(self, button="b", *, parry=5):
        if self.shield_frames:
            raise ValueError("Choose held block or a timed shield")
        self.game.use("combat")
        index(BUTTONS, button, "block button")
        self.block_button = "J_" + button.upper()
        self.parry = number(parry, 0, 60, "parry window")
        return self

    def shield(self, button="b", *, frames=20, cooldown=60, parry=0):
        """A tap guards for exactly frames updates. A new press is required after cooldown."""
        if self.block_button != "0":
            raise ValueError("Choose held block or a timed shield")
        frames = number(frames, 1, 255, "shield frames")
        cooldown = number(cooldown, 0, 255, "shield cooldown")
        self.block(button, parry=number(parry, 0, min(60, frames), "shield parry"))
        self.shield_frames, self.shield_cooldown = frames, cooldown
        return self

    def resist(self, actor, defenses):
        self.game.use("combat")
        for element, percent in defenses.items():
            index(ELEMENTS, element, "element")
            number(percent, 0, 100, "resistance")
        self.resistances[actor.name] = defenses

    def reward(self, actor, field, amount):
        self.game.use("combat")
        if ident(field) not in self.game.fields:
            self.game.state(**{field: 0})
        self.rewards.setdefault(actor.name, {})[field] = number(amount, 1, 32767, "loot amount")

    def compile(self, out, plan):
        if "combat" not in plan.packages:
            return
        actors = self.game.actors
        if not actors.player:
            raise ValueError("Combat needs a player. Call g.player or use a custom actor rule.")
        records = []
        resistance = []
        rewards = []
        for name in actors.types:
            weapon = self.weapons.get(name)
            records.append(weapon.record(self.game.art, actors.types[name]) if weapon else "{0}")
            defenses = self.resistances.get(name, {})
            resistance.append("{" + ", ".join(str(defenses.get(k, 0)) for k in ELEMENTS) + "}")
            actions = actors.types[name].defeat_actions
            if name in self.rewards or actions:
                lines = [
                    (
                        f"hr_give(ITEM_{k}, {v});"
                        if k in self.game.inventory.items
                        else f"if ({k} <= {32767 - v}) {k} += {v}; else {k} = 32767;"
                    )
                    for k, v in self.rewards.get(name, {}).items()
                ]
                lines.extend(actions)
                rewards.append(f"case KIND_{name}: {' '.join(lines)} break;")
        slots = plan.packages["combat"].values["slots"]
        plan.charge("combat", "wram", slots * 16 + actors.capacity * 5 + 16)
        # Standalone combat routes read combo by its linked RAM symbol. Only a
        # combined game needs a second name for the weapon chain.
        chain = "attack_combo" if "scoring" in plan.packages else "combo"
        out.remember(1, "guarding", "parries", chain, "charging", "shots_active", "hr_combo_time")
        out.remember(16 * slots, "hr_shots")
        if self.shield_frames:
            plan.charge("combat", "wram", 1)
            out.remember(1, "shield_wait")
            out.header += "\nextern uint8_t shield_wait;\n"
        out.header += f"""
{defines("ELEMENT", ELEMENTS)}
{defines("EFFECT", EFFECTS)}
#define HR_BLOCK {self.block_button}
#define HR_PARRY {self.parry}
#define HR_SHIELD_FRAMES {self.shield_frames}
#define HR_SHIELD_COOLDOWN {self.shield_cooldown}
#define HR_ATTACK_COMBO {chain}
#define HR_KINDS {len(records)}
typedef struct {{
    uint8_t style, button, pose, damage, reach, speed, lifetime, cooldown;
    uint8_t telegraph, charge, combo, repeat, element, effect, duration, hitstop, active, clip, direction;
}} hr_weapon_t;
extern const hr_weapon_t hr_weapons[];
extern const uint8_t hr_resist[][{len(ELEMENTS)}];
typedef struct {{
    int16_t x, y, dx, dy;
    uint16_t error;
    uint8_t speed, life, source, target, power, pose;
}} hr_shot_t;
extern hr_shot_t hr_shots[{slots}];
extern uint8_t guarding, parries, {chain}, charging, shots_active, hr_combo_time;
void hr_reward(const hr_actor_t *other) BANKED;
void hr_strike(hr_actor_t *target, uint8_t power, uint8_t element) BANKED;
"""
        # Fixed lookup tables can be read from any bank. Keep larger behavior code banked.
        out.files["game_weapons.c"] = '#include "art.h"\n' + (
            "const hr_weapon_t hr_weapons[] = {\n    "
            + ",\n    ".join(records)
            + "\n};\n"
            + f"const uint8_t hr_resist[][{len(ELEMENTS)}] = {{\n    "
            + ",\n    ".join(resistance)
            + "\n};\n"
        )
        cases = "\n        ".join(rewards)
        out.files["game_rewards.c"] = module(f"""
void hr_reward(const hr_actor_t *other) BANKED {{
    switch (other->kind) {{
        {cases}
        default: break;
    }}
}}
""")
