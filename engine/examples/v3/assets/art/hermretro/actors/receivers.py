"""Bind projectile masks and per-group contact scripts by prefab and room."""

from ..compiler.contract import ident, number
from ..timeline.controls import code
from .slots import room_id


class Receivers:
    def __init__(self, game):
        self.game = game
        self.rows = {}

    def add(self, actor, group, hits, touch, room):
        name = ident(getattr(actor, "name", actor))
        stage = None if room is None else ident(getattr(room, "name", room))
        if (name, stage) in self.rows:
            raise ValueError(f"Duplicate target {name} in {stage or 'all rooms'}")
        if hits is not None and not isinstance(hits, dict):
            raise ValueError("Use hits={group:action} for target responses")
        actions = {number(k, 1, 7, "incoming group"): code(v, "hit action") for k, v in (hits or {}).items()}
        if touch is not None:
            actions[0] = code(touch, "player contact")
        self.rows[name, stage] = (number(group, 0, 7, "target group"), actions)
        self.game.use("projectiles")

    def compile(self, out, plan, defaults):
        actors = self.game.actors
        count = len(actors.types)
        plan.charge("projectiles", "wram", count)
        setup = []
        cases = []
        contacts = False
        if actors.player:
            setup.append(f"hr_groups[KIND_{actors.player.name}]=0;")
        for (name, room), (group, actions) in self.rows.items():
            if name not in actors.types:
                raise ValueError(f"Unknown projectile target {name}")
            if room is not None:
                room_id(self.game, room)
                if (name, None) in self.rows:
                    raise ValueError(f"Choose either per-room or global target actions for {name}")
            player = actors.types[name] is actors.player
            if player != (group == 0):
                raise ValueError("Group 0 is for the player. Use groups 1 through 7 for actors.")
            if 0 in actions and (player or not actors.player):
                raise ValueError("Only an actor with a player to touch can respond to player contact")
            contacts |= (player and bool(actions)) or 0 in actions
            condition = f"if (stage==ROOM_{room}) " if room else ""
            setup.append(f"{condition}hr_groups[KIND_{name}]={group};")
            for key, action in actions.items():
                terms = [f"a->kind==KIND_{name}", f"group=={key}"]
                if room:
                    terms.append(f"stage==ROOM_{room}")
                cases.append(f"if ({' && '.join(terms)}) {{ {action}; return; }}")
        for (room, _), action in defaults.items():
            room_id(self.game, room)
            setup.append(f"if (stage==ROOM_{room}) {action};")
        out.header += f"""
extern uint8_t hr_groups[{count}];
void hr_bind_targets(void) BANKED;
"""
        if contacts:
            plan.charge("projectiles", "wram", 1)
            out.header += "#define HR_GROUP_CONTACTS 1\nextern uint8_t hr_contact_grace;\n"
            out.remember(1, "hr_contact_grace")
        source = f"""
uint8_t hr_groups[{count}];
void hr_bind_targets(void) BANKED {{
    memset(hr_groups,255,sizeof(hr_groups));
    {chr(10).join(setup)}
}}
"""
        if cases:
            out.header += "void hr_impact(hr_actor_t *a,uint8_t group) BANKED;\n"
            source += f"""
void hr_impact(hr_actor_t *a,uint8_t group) BANKED {{
    {chr(10).join(cases)}
}}
"""
        else:
            out.header += "#define hr_impact(a,group) ((void)0)\n"
        out.actions(self.game, "game_receivers.c", source)
