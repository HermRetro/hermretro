"""Ambient layers use screen coordinates. Never consume a gameplay random number."""

from ..compiler.contract import ident, number
from ..compiler.emit import module

# Horizontal and vertical drift in pixels per tick, then default art.
SKY = {
    "rain": (-1, 4, ".....2.. .....2.. ....3... ....3... ...3.... ........ ........ ........"),
    "snow": (0, 1, "........ ...3.... ..323... ...3.... ........ ........ ........ ........"),
    "dust": (1, 0, "........ ........ ...2.... ........ .....1.. ........ ........ ........"),
    "ash": (-1, -1, "........ ...1.... ..23.... ...3.... ........ ........ ........ ........"),
    "clouds": (1, 0, "........ ........ ...33... ..3333.. .333333. 22222222 ........ ........"),
}


class Weather:
    def __init__(self, game):
        self.game = game
        self.layers = []

    def add(
        self, kind, *, count=6, speed=None, wind=None, interval=1, when="1", sprite=None, colors="default"
    ):
        if kind not in SKY:
            raise ValueError(f"Choose weather from {', '.join(SKY)}")
        dx, dy, pattern = SKY[kind]
        dx = number(dx if wind is None else wind, -8, 8, "wind speed")
        dy = number(dy if speed is None else speed, -8, 8, "vertical weather speed")
        number(count, 1, 32, "weather count")
        number(interval, 1, 255, "weather interval")
        if not sprite:
            sprite = self.game.sprite(f"weather_{len(self.layers)}", pattern, colors)
        self.layers.append((ident(sprite), count, dx, dy, interval, when, kind == "snow"))
        self.game.use("weather")
        return self.game

    def compile(self, out, plan):
        if "weather" not in plan.packages:
            return
        number(len(self.layers), 1, 8, "weather layers")
        total = 0
        layers = []
        rules = []
        for index, (sprite, count, dx, dy, interval, when, sway) in enumerate(self.layers):
            parts = self.game.art.poses.get(sprite, ())
            if len(parts) != 1:
                raise ValueError(f"Weather needs one sprite piece for {sprite}")
            _, _, tile, flags = parts[0]
            layers.append(f"    {{{total},{count},{dx},{dy},{interval},{tile},{flags},{int(sway)}}}")
            rules.append(f"    if({when}) mask|={1 << index};")
            total += count
        plan.charge("weather", "sprites", total)
        plan.charge("weather", "wram", 2 * total + len(layers) + 2)
        out.header += f"""
#define HR_WEATHER_COUNT {total}
#define HR_WEATHER_LAYERS {len(layers)}
#define HR_WEATHER_SEED {self.game.seed}u
extern uint8_t weather_count;
uint8_t hr_weather_mask(void) BANKED;
"""
        out.files["game_weather.h"] = "static const Layer layers[] = {\n" + ",\n".join(layers) + "\n};"
        out.files["game_sky.c"] = module(
            "uint8_t hr_weather_mask(void) BANKED {\n    uint8_t mask=0;\n"
            + "\n".join(rules)
            + "\n    return mask;\n}"
        )
