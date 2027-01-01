"""Index distributed 4.x resources, bind children by their source folder and preserve source IDs."""

import re
from collections import Counter, defaultdict
from hashlib import sha256
from pathlib import PurePosixPath

from .files import document
from .revisions import Revision
from ...compiler.contract import number

KINDS = (
    "actor",
    "scene",
    "trigger",
    "sprite",
    "background",
    "palette",
    "sound",
    "music",
    "script",
    "actorPrefab",
    "triggerPrefab",
    "avatar",
    "emote",
    "tileset",
    "font",
)
SINGLES = ("variables", "settings", "engineFieldValues", "metadata", "notes")
ART = ("tilesetColor",)


def string(value, label, *, empty=False):
    if not isinstance(value, str) or len(value) > 256 or not value and not empty or re.search(r"[\x00-\x1f]", value):
        raise ValueError(f"Expected a short {label}")
    return value


def items(value, label, *, limit=512):
    if not isinstance(value, list) or len(value) > limit or not all(isinstance(row, dict) for row in value):
        raise ValueError(f"{label} needs a list of at most {limit} records")
    return value


def symbol(kind, identifier, hint):
    # The suffix comes from the original ID, independent of import order.
    slug = re.sub(r"[^a-z0-9]+", "_", str(hint).lower()).strip("_")[:14]
    digest = sha256(f"{kind}:{identifier}".encode()).hexdigest()[:10]
    return f"gs_{slug or kind}_{digest}"


class Diagnostics:
    def __init__(self):
        self.blockers = []
        self.changes = []
        self.commands = Counter()
        self.repairs = {}
        self.suggested_repairs = set()
        self.overrides = {}

    def suggestions(self, limit=None):
        """Candidate changes to review alongside the original source."""
        result = {}
        if self.suggested_repairs:
            result["repairs"] = sorted(self.suggested_repairs)
        if self.overrides:
            result["overrides"] = {key: dict(self.overrides[key]) for key in list(self.overrides)[:limit]}
        return result

    def summary(self, limit):
        """Keep the first source location per reason, and count repeated failures."""
        number(limit, 1, 16, "report limit")
        reasons = {}
        for item in self.blockers:
            group = reasons.setdefault(item["reason"], dict(item, count=0))
            group["count"] += 1
        return dict(
            unsupported=list(reasons.values())[:limit],
            remaining=max(0, len(reasons) - limit),
            moreOverrides=max(0, len(self.overrides) - limit),
        )

    def block(self, where, reason):
        self.blockers.append({"at": str(where), "reason": str(reason)[:512]})

    def note(self, explanation):
        if explanation not in self.changes:
            self.changes.append(explanation)


class Catalog:
    def __init__(self, header, files, diagnostics):
        self.files = files
        self.pictures = {}
        self.palettes = None
        self.pixel_budget = 8_388_608
        self.diag = diagnostics
        self.title = string(header.get("name", ""), "title", empty=True)
        self.version = string(header.get("_version"), "format version")
        if header.get("_resourceType") != "project" or not self.version.startswith("4.") or "scenes" in header:
            raise ValueError("Use a distributed GB Studio 4.x project with .gbsres resources")
        self.revision = Revision.read(self.version, header.get("_release"))
        self.by_type = defaultdict(dict)
        self.paths = {}
        self.names = {}
        self.singles = {}
        self.single_paths = {}
        self.children = defaultdict(list)
        self.counts = Counter()
        for path, data in sorted(files.items()):
            if path.endswith(".gbsres"):
                try:
                    self._index(path, document(data, path))
                except ValueError as exc:
                    diagnostics.block(path, exc)
        self.options = self.singles.get("settings", {})
        self._children()

    def _index(self, path, row):
        kind = string(row.get("_resourceType"), "resource type")
        self.counts[kind] += 1
        if kind in SINGLES:
            # Older Studio projects split settings between these two files.
            # Files are indexed in path order, so the user fragment comes last.
            if (
                kind == "settings"
                and path == "project/user_settings.gbsres"
                and self.single_paths.get(kind) == "project/settings.gbsres"
            ):
                self.singles[kind].update(row)
                self.diag.note("Combined project and user settings in file order.")
                return
            if kind in self.singles:
                raise ValueError(f"Duplicate {kind} resource")
            self.singles[kind] = row
            self.single_paths[kind] = path
        elif kind in KINDS:
            self.add(kind, row, path)
        elif kind not in ART:
            raise ValueError(f"Unsupported {kind} resource")

    def add(self, kind, row, path):
        uid = string(row.get("id"), f"{kind} id")
        if row.get("name") is not None:
            string(row["name"], f"{kind} name", empty=True)
        if uid in self.by_type[kind]:
            raise ValueError(f"Duplicate {kind} id {uid!r}")
        if "_index" in row:
            number(row["_index"], 0, 65535, "resource index")
        self.by_type[kind][uid] = row
        self.paths[kind, uid] = path
        self.names[kind, uid] = symbol(kind, uid, row.get("name") or row.get("symbol") or kind)

    def _children(self):
        folders = {}
        for uid in self.by_type["scene"]:
            path = PurePosixPath(self.paths["scene", uid])
            if path.name != "scene.gbsres" or path.parent in folders:
                self.diag.block(path, "Expected one scene.gbsres per scene folder")
            folders[path.parent] = uid
        for kind in ("actor", "trigger"):
            for uid, row in self.by_type[kind].items():
                path = PurePosixPath(self.paths[kind, uid])
                parent = folders.get(path.parent.parent)
                if not parent or path.parent.name != kind + "s":
                    self.diag.block(path, "No parent scene for this placement")
                    continue
                self.children[parent].append((kind, row))
        for children in self.children.values():
            children.sort(key=lambda item: (item[0], item[1].get("_index", 0), item[1]["id"]))

    def select_start(self):
        scenes = self.by_type["scene"]
        if not scenes:
            raise ValueError("Add a scene to the empty Studio project before importing it")
        if len(scenes) > 255:
            raise ValueError("Use at most 255 scenes per cartridge")
        start = string(self.options.get("startSceneId", ""), "start scene id", empty=True)
        if start not in scenes:
            # The Studio compiler falls back to the first scene in project order.
            first = min(scenes.values(), key=lambda scene: scene.get("_index", 0))
            self.options["startSceneId"] = first["id"]
            self.diag.note(f"Start scene {start!r} was unavailable. Using the first scene {first['id']!r}.")

    def scenes(self):
        start = self.options["startSceneId"]
        return sorted(self.by_type["scene"].values(), key=lambda s: (s["id"] != start, s.get("_index", 0)))

    def apply(self, changes):
        """Replace named fields on the in-memory copy, preserving resource identity."""
        from .source_events import patch_events

        if changes is None:
            return
        if not isinstance(changes, dict) or len(changes) > 512:
            raise ValueError("Use a map of at most 512 resource overrides")
        events = {}
        for target, patch in changes.items():
            kind, sep, uid = string(target, "override target").partition(":")
            if (
                not isinstance(patch, dict)
                or not patch
                or any(not isinstance(k, str) or k.startswith("_") or k == "id" for k in patch)
            ):
                raise ValueError(f"{target}: override data fields only, keeping the original ID and type")
            if kind == "event":
                events[string(uid, "event id")] = patch
                continue
            if not sep and kind in self.singles:
                row = self.singles[kind]
            else:
                row = self.get(kind, uid)
            row.update(patch)
            self.diag.note(f"Overrode {target} fields: {', '.join(sorted(patch))}.")
        patch_events(self, events)

    def name(self, kind, identifier):
        if not isinstance(identifier, str) or (kind, identifier) not in self.names:
            raise ValueError(f"Missing {kind} reference {identifier!r}")
        return self.names[kind, identifier]

    def get(self, kind, identifier):
        self.name(kind, identifier)
        return self.by_type[kind][identifier]

    def asset(self, kind, identifier):
        path = self.paths[kind, identifier].removesuffix(".gbsres")
        if not path.endswith(".png") or not self.files.get(path):
            raise ValueError(f"Missing PNG beside {self.paths[kind, identifier]}")
        return self.files[path]
