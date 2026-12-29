"""Translate Studio field instructions to actual controller settings or live registers."""

from .catalog import items, string
from .controller_options import configure
from .field_table import DIRECT, MODES, REGISTERS, SETTINGS, VELOCITY, initial, shape
from .project_options import DEFAULTS, option
from .registers import register

COMMANDS = {"EVENT_ENGINE_FIELD_SET", "EVENT_ENGINE_FIELD_STORE"}


class EngineFields:
    def __init__(self, catalog, game):
        self.catalog = catalog
        self.game = game
        self.configured = {**DEFAULTS, **catalog.revision.defaults()}
        self.sources = {}
        self.needed = set()
        self.live = game.motion.tuning

    def prepare(self, scenes):
        self.scenes = {scene.get("type") for scene in scenes if isinstance(scene.get("type"), str)}
        doc = self.catalog.singles.get("engineFieldValues", {})
        seen = set()
        for index, row in enumerate(items(doc.get("engineFieldValues", []), "engine fields")):
            try:
                key = string(row.get("id"), "engine field id")
                if key in seen:
                    raise ValueError(f"Duplicate engine field {key}")
                seen.add(key)
                value = row.get("value")
                if key in REGISTERS:
                    raise ValueError(f"{key} is a runtime register. Write it in a script.")
                if key == "shooter_scroll_speed" and self.catalog.revision.release < 3 and type(value) is int:
                    value *= 2
                if key in SETTINGS:
                    value = initial(key, value)
                    self.setting(key)
                else:
                    value = option(key, value)
                self.configured[key] = value
                self.sources[key] = f"{self.catalog.single_paths['engineFieldValues']}.engineFieldValues[{index}]"
            except ValueError as exc:
                path = self.catalog.single_paths["engineFieldValues"]
                self.catalog.diag.block(f"{path}.engineFieldValues[{index}]", exc)

    def setting(self, key):
        if key not in SETTINGS:
            raise ValueError(f"Unknown writable engine field {key}. Compile-time options need a project setting.")
        self.needed.add(key)
        return "gs_" + key

    def access(self, key, value=None):
        if key not in REGISTERS:
            target = self.setting(key)
            return target if value is None else f"{target}=({shape(key)})({value})"
        # A remaining-jumps register is calculated from the active limit.
        if key == "plat_wall_jump_counter":
            self.setting("plat_wall_jump_max")
        elif key == "plat_extra_jumps_counter":
            self.setting("plat_extra_jumps")
        return register(self.game, key, value)

    def read(self, key, *, store=False):
        key = string(key, "engine field key")
        if not store and key not in SETTINGS and key not in REGISTERS and key not in DEFAULTS:
            self.catalog.diag.note(f"Missing engine field {key} reads as zero in a Studio script value.")
            return "0"
        value = self.access(key)
        # Script-value fetches keep UBYTE unsigned. The separate legacy
        # store event uses VM_GET_INT8 and sign-extends every byte.
        cast = shape(key)
        if store and cast == "uint8_t":
            cast = "int8_t"
        return f"({cast})({value})"

    def action(self, variables, site, cmd, args):
        key = string(args.get("engineFieldKey"), "engine field key")
        raw = args.get("value")
        if cmd == "EVENT_ENGINE_FIELD_SET":
            value = str(SETTINGS.get(key, 0)) if raw is None else variables.value(raw, site)
            expr = self.access(key, value)
        else:
            expr = f"{variables.field(raw, site)}={self.read(key, store=True)}"
        return [("do", expr)]

    def bind(self, key, name):
        if key == "topdown_grid":
            self.live.override("GRID", f"({name}==16 ? 16 : 8)")
        elif key == "shooter_scroll_speed":
            self.live.expressions["SCROLL_SUBPIXELS"] = name
        elif key != "fade_style":
            prefix, _, field = key.partition("_")
            mode = MODES[prefix]
            if field in VELOCITY:
                # The ordinary V3 dials expose the movement component. The
                # imported controller also keeps the full acceleration word.
                self.live.override(VELOCITY[field], self.live.rate(name), mode)
            elif field in DIRECT:
                if field == "coyote_frames" and not self.configured["FEAT_PLATFORM_COYOTE_TIME"]:
                    return
                expr = name
                if field in ("jump_buffer_frames", "coyote_frames", "extra_jumps"):
                    # The controller reserves one count for the current step.
                    expr = f"({name}==255 ? 254 : {name})"
                elif field == "dash_frames":
                    expr = f"({name} ? {name} : 1)"
                elif field == "dash_deadzone":
                    expr = f"({name}<0 ? 0 : {name})"
                self.live.override(DIRECT[field], expr, mode)
            elif field != "dash_dist":
                raise ValueError(f"No V3 setting for {key}")
            if field in ("knockback_frames", "knockback_vel_x", "knockback_vel_y", "blank_grav"):
                self.game.motion.enabled = True

    def finish(self):
        configure(self)
        if self.game.shots.types:
            spread = {"SPREAD_4": "four", "SPREAD_2": "two", "EVERY_FRAME": "every"}
            self.game.use("projectiles", spread=spread[self.configured["PROJECTILES_COLLISION_SPREAD"]])
        for prefix in MODES:
            dash = {prefix + "_dash_frames", prefix + "_dash_dist"}
            if dash & self.needed:
                self.needed.update(dash)
                distance = f"gs_{prefix}_dash_dist"
                speed = f"({distance}<0 ? 0 : ({distance}/HR_DASH_TIME)>>1)"
                self.live.override("DASH", speed, MODES[prefix])
        for key in sorted(self.needed):
            name = "gs_" + key
            start = self.configured.get(key, SETTINGS[key])
            self.live.register(name, start, shape(key))
            self.bind(key, name)
        self.live.expressions["STUDIO_FADE"] = "gs_fade_style" if "fade_style" in self.needed else 0
        if any(key.startswith(("adv_", "plat_")) for key in self.needed):
            self.catalog.diag.note(
                "Platform and adventure keep Studio rates and subpixels. Test contact with the V3 collision box."
            )
