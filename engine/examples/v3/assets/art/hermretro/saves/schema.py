"""Configure the slot directory, tagged payload and upgrade path."""

from ..compiler.contract import ident, number
from .fields import records, tag

DIRECTORY = 12
HEADER = 7
FIELD_HEADER = 6


class Saves:
    def __init__(self, game):
        self.game = game
        self.names = None
        self.slots = None
        self.menu_slots = None
        self.confirmation = False
        self.namespace = "main"
        self.blobs = {}
        self.migrations = {}
        self.autosave = None
        self.autoload = False
        self.layout = {}

    def enable(self, *, slots=3, version=1, fields=None, namespace="main", autosave=None, autoload=False):
        self.slots = number(slots, 1, 8, "save slots")
        self.game.use("save", slots=slots, version=version)
        if fields is not None and not isinstance(fields, (tuple, list)):
            raise ValueError("Pass save fields as a list of game variable names")
        self.names = fields
        self.namespace = ident(namespace)
        self.autosave = autosave
        self.autoload = autoload
        return self

    def menu(
        self, name="files", *, action="restore", button=None, title="", labels=None, confirm=True
    ):
        if not self.slots:
            raise ValueError("Call g.save.enable before creating a slot menu")
        if action not in ("store", "restore", "erase"):
            raise ValueError("Choose store, restore or erase for the slot menu")
        if confirm is True:
            confirm = ("Erase" if action == "erase" else "Save", "Back")
        if action == "erase" and confirm is None:
            raise ValueError("An erase menu needs a confirmation")
        if labels is None:
            labels = [str(i + 1) for i in range(self.slots)]
        if (
            not isinstance(labels, (tuple, list))
            or not all(isinstance(s, str) and s for s in labels)
            or len(labels) != self.slots
            or len(set(labels)) != self.slots
        ):
            raise ValueError("Give each save slot a distinct label")
        self.menu_slots = self.slots
        names = {label: f"hr_{action}({i})" for i, label in enumerate(labels)}
        if action in ("store", "erase") and confirm is not None:
            if (
                not isinstance(confirm, (list, tuple))
                or len(confirm) != 2
                or confirm[0] == confirm[1]
                or not all(isinstance(s, str) and s for s in confirm)
            ):
                raise ValueError("Use two distinct confirmation and return labels, or pass confirm=None")
            self.confirmation = True
            ask = self.game.menu(
                "confirm_" + ident(name),
                {
                    confirm[0]: f"hr_{action}(requested_slot - 1)",
                    confirm[1]: f"hr_show(MSG_{name}); choice=requested_slot - 1",
                },
                title="{requested_slot}",
            )
            names = {label: f"requested_slot={i + 1}; {ask}" for i, label in enumerate(labels)}
        return self.game.menu(name, names, button=button, title=title)

    def blob(self, name, size):
        self.game.use("save")
        if ident(name) in self.blobs or name in self.game.fields:
            raise ValueError(f"Duplicate saved buffer {name}")
        self.blobs[name] = number(size, 1, 4000, "saved bytes")
        return self

    def migrate(self, version, *, rename=None, after=""):
        number(version, 1, 255, "old version")
        self.migrations[version] = (rename or {}, after)
        return self

    def _migration(self, version):
        keys = []
        allowed = ["version == HR_SAVE_VERSION"]
        changes = []
        for old, (aliases, after) in self.migrations.items():
            number(old, 1, version - 1, "earlier version")
            allowed.append(f"version == {old}")
            for before, new in aliases.items():
                if new not in self.game.fields:
                    raise ValueError(f"Save migration refers to missing field {new}")
                a, b = tag("field:" + ident(before)), tag("field:" + new)
                keys.append(f"if (version == {old} && key == {a}ul) return {b}ul;")
            if after:
                changes.append(f"if (version == {old}) {{ {after}; }}")
        return f"""
static uint8_t hr_save_supported(uint8_t version) {{ return {" || ".join(allowed)}; }}
static uint32_t hr_save_migrate_key(uint8_t version, uint32_t key) {{
    (void)version;
    {" ".join(keys)}
    return key;
}}
static void hr_save_migrated(uint8_t version) {{
    (void)version;
    {" ".join(changes)}
}}
"""

    def compile(self, out, plan):
        if "save" not in plan.packages:
            return
        settings = plan.packages["save"].values
        slots, version = settings["slots"], settings["version"]
        if self.menu_slots and self.menu_slots != slots:
            raise ValueError("Set the final slot count before creating a save menu")
        if self.confirmation:
            plan.charge("save", "wram", 1)
            out.header += "\nextern uint8_t requested_slot;\n"
            out.files["game_slot.c"] = '#include "art.h"\nuint8_t requested_slot;\n'
        data = records(self, plan)
        values = [f.symbol for f in data if f.key.startswith("field:")]
        capacity = (8192 - DIRECTORY) // (2 * slots)
        required = HEADER + sum(FIELD_HEADER + f.size for f in data)
        if required > capacity:
            raise ValueError(
                f"A save needs {required} bytes per copy. {slots} slots allow {capacity}. "
                "Select fewer fields or slots."
            )
        plan.charge("save", "sram", 8192)
        self.layout = dict(slots=slots, version=version, recordBytes=required, capacity=capacity)
        for name, size in self.blobs.items():
            plan.charge(name, "wram", size)
            out.header += f"\nextern uint8_t {name}[{size}];"
        out.header += f"""
#define HR_SAVE_VERSION {version}
#define HR_SAVE_SLOTS {slots}
#define HR_SAVE_CAPACITY {capacity}
#define HR_SAVE_RECORD {required}
#define HR_SAVE_FIELDS {len(data)}
#define HR_SAVE_VALUES {len(values)}
#define HR_SAVE_DIRECTORY {DIRECTORY}
#define HR_SAVE_NAMESPACE {tag(self.namespace)}ul
#define SAVE_EMPTY 1
#define SAVE_INVALID 2
#define SAVE_VERSION 3
#define SAVE_LAYOUT 4
#define SAVE_UNAVAILABLE 5
#define SAVE_FIELD 6
extern uint8_t save_ok, save_error, save_slot;
uint8_t hr_store(uint8_t slot) BANKED;
uint8_t hr_restore(uint8_t slot) BANKED;
uint8_t hr_exists(uint8_t slot) BANKED;
uint8_t hr_peek(uint8_t slot, uint8_t field, int16_t *result) BANKED;
uint8_t hr_erase(uint8_t slot) BANKED;
void hr_save(void) BANKED;
void hr_load(void) BANKED;
"""
        for index, name in enumerate(values):
            out.header += f"#define SAVED_{name} {index}\n"
        if self.autosave == "room" and "world" in plan.packages:
            out.header += "\n#define HR_SAVE_ROOM 1"
        elif self.autosave == "checkpoint" and "actors" in plan.packages:
            out.header += "\n#define HR_SAVE_POINT 1"
        elif self.autosave is not None and self.autosave is not False:
            interval = number(
                self.autosave,
                1,
                65535,
                "autosave interval, or choose 'room' or 'checkpoint' with the matching plugin",
            )
            out.header += f"\n#define HR_SAVE_PERIOD {interval}u"
        if self.autoload:
            out.after["init"] = out.after.get("init", "") + "\nhr_restore(0);"
        blobs = "\n".join(f"uint8_t {k}[{n}];" for k, n in self.blobs.items())
        table = ",\n    ".join(field.record() for field in data)
        out.files["game_save.h"] = f"""{blobs}
static const hr_save_field_t hr_save_fields[HR_SAVE_FIELDS] = {{
    {table}
}};
{self._migration(version)}
"""
