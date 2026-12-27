"""Short lived world effects. The ROM never allocates during play."""

from ..compiler.contract import ident, number

EFFECTS = {
    "sparks": "........ ...3.... ..323... ...3.... ........ ........ ........ ........",
    "explosion": "...2.... .2.32.2. ..3332.. 23333332 .23332.. .2.32.2. ...2.... ........",
    "smoke": "........ ..111... .12221.. .122221. 1222211. .11111.. ........ ........",
}


class Particles:
    def __init__(self, game):
        self.game = game
        self.sprites = set()
        self.burst_size = 0
        self.trails = 0
        self.needs_player = False

    def burst(self, kind, x, y, *, count=5, duration=14, sprite=None, colors="default"):
        if kind not in EFFECTS:
            raise ValueError(f"Choose an effect from {', '.join(EFFECTS)}")
        number(duration, 1, 255, "particle duration")
        number(count, 1, 32, "burst size")
        self.burst_size = max(self.burst_size, count)
        if not sprite:
            sprite = self.game.sprite(f"burst_{len(self.sprites)}", EFFECTS[kind], colors)
        self.sprites.add(ident(sprite))
        self.game.use("particles")
        return f"hr_burst({x},{y},POSE_{sprite},{list(EFFECTS).index(kind)},{count},{duration})"

    def trail(self, *, when="1", interval=3, duration=9, sprite=None, actor="hero"):
        number(interval, 1, 255, "trail interval")
        number(duration, 1, 255, "trail duration")
        self.needs_player |= actor == "hero"
        self.trails += (duration + interval - 1) // interval
        if sprite:
            pose = "POSE_" + ident(sprite)
            self.sprites.add(sprite)
        else:
            pose = f"{actor}.pose"
        self.game.use("particles")
        self.game.on(
            f"({when}) && (ticks % {interval}u == 0)",
            f"hr_echo({actor}.x,{actor}.y,{pose},{actor}.flip,{duration})",
            phase="animate",
        )
        return self.game

    def compile(self, out, plan):
        if "particles" not in plan.packages:
            return
        slots = plan.packages["particles"].values["slots"]
        if self.burst_size > slots or self.trails > slots:
            raise ValueError(
                f"Use g.use('particles', slots={max(self.burst_size, self.trails)}) or shorten bursts and trails"
            )
        if self.needs_player and not self.game.actors.player:
            raise ValueError("A default trail needs a player. Add g.player or specify the trail actor.")
        if not self.game.art.poses:
            raise ValueError("Give particles a sprite, burst or player")
        for sprite in self.sprites:
            if sprite not in self.game.art.poses:
                raise ValueError(f"Unknown effect sprite {sprite}")
        pieces = max([1] + [len(self.game.art.poses[s]) for s in self.sprites])
        plan.charge("particles", "sprites", slots * pieces)
        plan.charge("particles", "wram", slots * 10 + 3)
        out.header += """
extern uint8_t particles, particle_drops;
void hr_burst(int16_t x,int16_t y,uint8_t pose,uint8_t kind,uint8_t count,uint8_t life) BANKED;
void hr_echo(int16_t x,int16_t y,uint8_t pose,uint8_t flip,uint8_t life) BANKED;
"""
