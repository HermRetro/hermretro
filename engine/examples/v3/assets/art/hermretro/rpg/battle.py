"""Small turn-based encounters. The existing interface handles selection and input locks."""

from ..compiler.contract import ident, number
from .rewards import payment


class Battle:
    def __init__(self, game):
        self.game = game
        self.abilities = {}
        self.foes = {}
        self.maximum = 0
        self.speed = 0
        self.escape = True
        self.title = "HP{battle_hp:3} MP{battle_mp:3} F{foe_hp:3}"

    def hero(self, *, health=12, mana=0, speed=4, escape=True, title=None):
        self.game.use("battle")
        self.maximum = number(health, 1, 999, "battle HP")
        self.speed = number(speed, 0, 255, "hero speed")
        self.game.state(battle_hp=self.maximum, battle_mp=number(mana, 0, 999, "battle MP"))
        self.escape = escape
        if title is not None:
            self.title = title
        return self

    def ability(
        self,
        label,
        *,
        damage=0,
        heal=0,
        cost=0,
        guard=False,
        poison=0,
        stun=0,
        quick=False,
        when="1",
        effect="",
    ):
        self.game.use("battle")
        if not label or label in self.abilities or (label == "Flee" and self.escape):
            raise ValueError("Choose a distinct non-empty label for each battle ability")
        stats = (
            number(damage, 0, 255, "damage"),
            number(heal, 0, 255, "healing"),
            number(cost, 0, 255, "cost"),
            int(bool(guard)),
            number(poison, 0, 255, "poison duration"),
            number(stun, 0, 255, "stun duration"),
            int(bool(quick)),
        )
        self.abilities[label] = (stats, when, effect)
        return self

    def foe(self, name, *, health, damage=1, speed=2, pattern=None, reward=None, win="", lose=""):
        self.game.use("battle")
        if ident(name) in self.foes:
            raise ValueError(f"Duplicate foe {name}")
        attacks = [number(n, 0, 255, "foe damage") for n in (pattern if pattern is not None else [damage])]
        number(len(attacks), 1, 32, "foe turns")
        self.foes[name] = (
            number(health, 1, 999, "foe HP"),
            number(speed, 0, 255, "foe speed"),
            attacks,
            reward,
            win,
            lose,
        )
        return f"hr_battle(FOE_{name})"

    def compile(self, out, plan):
        if "battle" not in plan.packages:
            return
        if not self.maximum:
            self.hero()
        if not self.abilities:
            self.ability("Strike", damage=2)
        number(len(self.foes), 1, 128, "foes")
        menus = {}
        entries = []
        effects = []
        checks = []
        for i, (label, (values, when, effect)) in enumerate(self.abilities.items()):
            menus[label] = f"hr_turn({i})"
            entries.append("{" + ", ".join(map(str, values)) + "}")
            if effect:
                effects.append(f"if (move == {i}) {{ {effect}; }}")
            if when != "1":
                checks.append(f"if (move == {i}) return !!({when});")
        if self.escape:
            menus["Flee"] = "hr_turn(255)"
        self.game.menu("hrFight", menus, title=self.title, cancel=False)
        foes = []
        patterns = []
        endings = []
        for i, (name, (hp, speed, attacks, reward, win, lose)) in enumerate(self.foes.items()):
            out.header += f"\n#define FOE_{name} {i}"
            foes.append(f"{{{hp},{speed},{len(patterns)},{len(attacks)}}}")
            patterns.extend(attacks)
            ready, give = payment(self.game, reward)
            endings.append(f"""case FOE_{name}:
            if (battle_result == BATTLE_WIN) {{
                if ({ready}) {{ {give} }} else battle_reward_full = 1;
                {win};
            }} else if (battle_result == BATTLE_LOSS) {{ {lose}; }}
            break;""")
        out.header += """
#define BATTLE_WIN 1
#define BATTLE_LOSS 2
#define BATTLE_FLED 3
extern uint8_t battling, battle_result, battle_reward_full, battle_denied, battle_foe;
extern uint16_t foe_hp, battle_round;
uint8_t hr_battle(uint8_t foe) BANKED;
void hr_turn(uint8_t move) BANKED;
"""
        out.files["game_battle.h"] = f"""#include "game_fields.h"
#define HR_FOES {len(foes)}
#define HR_MOVES {len(entries)}
#define HR_ESCAPE {int(bool(self.escape))}
#define HR_SPEED {self.speed}
#define HR_MAX_HP {self.maximum}
static const hr_battle_move_t hr_battle_moves[] = {{{", ".join(entries)}}};
static const hr_battle_foe_t hr_battle_opponents[] = {{{", ".join(foes)}}};
static const uint8_t hr_battle_pattern[] = {{{", ".join(map(str, patterns))}}};
static uint8_t hr_battle_permitted(uint8_t move) {{
    (void)move; {" ".join(checks)}
    return 1;
}}
static void hr_battle_after_move(uint8_t move) {{ (void)move; {" ".join(effects)} }}
static void hr_battle_finish(void) {{
    switch (battle_foe) {{
        {chr(10).join(endings)}
    }}
}}
"""
