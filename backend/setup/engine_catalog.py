"""Desktop projections and explicit changes to available authoring releases."""

from ..system import engine_check, engines, extensions, flags, host_os, node_discovery, official_engines, paths
from ..toolchain import first_run_store, original_available, prepare_original, recovery


def preflight(ids=None):
    if host_os.unsupported_reason() or host_os.native_arch() not in {"arm64", "x64"}:
        return {"code": "UNSUPPORTED_PLATFORM", "error": "Requires Linux (x64 or arm64) or macOS on Apple Silicon."}
    node = node_discovery.find_node()
    if not node["ok"]:
        return {"code": "NODE_REQUIRED", "error": f"{node_discovery.node_requirement()} required."}
    space = recovery.free_space(paths.setup_root(), ids=ids)
    if not space["enough"]:
        return {
            "code": "NO_SPACE",
            "error": f"{space['needed_bytes'] // 1_000_000} MB required · {space['free_bytes'] // 1_000_000} MB free",
        }
    return None


def official(*, verify=False):
    rows = []
    for item in official_engines.catalog().values():
        row = item.row()
        if item == official_engines.ORIGINAL:
            row["available"] = original_available(verify=verify)
        elif verify and row["available"]:
            row["available"] = engine_check.check_bundled_engine()["verified"]
        rows.append(row)
    return rows


def select(ids, *, check_tools=False):
    catalog = official_engines.catalog()
    if not isinstance(ids, list) or not all(isinstance(i, str) and i in catalog for i in ids):
        raise ValueError("Select a listed engine.")
    if check_tools and ids and (blocker := preflight(ids)):
        raise ValueError(blocker["error"])
    failures = []
    for key in dict.fromkeys(ids):
        item = catalog[key]
        try:
            if item == official_engines.ORIGINAL:
                prepare_original()
            elif not engine_check.check_bundled_engine()["verified"]:
                raise ValueError("Missing engine")
        except (OSError, ValueError):
            failures.append(item.title)
    if failures:
        raise ValueError("Install or repair " + ", ".join(failures) + ".")
    official_engines.choose(ids)


def apply_selection(ids):
    """Keep the Game Boy tool receipt while using just players or SDK engines."""
    with first_run_store.locked():
        record = first_run_store.read()
        if record and not record["completed"]:
            raise ValueError("Finish the engine selection in setup first.")
        select(ids, check_tools=bool(record and record.get("without_gb")))
        if not record:
            return
        if not ids:
            record["without_gb"] = True
        elif record.pop("without_gb", False):
            proof = record.get("verified") or {}
            if proof.get("playOnly") or "portable" in proof:
                record.update(verified=None, completed=False, provider_decision="pending", repair_needed=False)
        else:
            return
        first_run_store.save(record)


def play_only(record):
    return bool(record and record.get("without_gb") and not extensions.installed().engines.portable)


def _portable_releases():
    releases = extensions.installed().engines.portable.values()
    if releases and not node_discovery.find_node()["ok"]:
        raise ValueError(node_discovery.node_requirement())
    digests = set()
    for release in releases:
        digests.add(release.sha256)
        digests.update(t.player.sha256 for t in release.targets if t.player)
    for digest in digests:
        extensions.payload(digest)
    return sorted(digests)


def setup(record, params):
    """The caller holds the setup and profile locks and has checked the live gateway."""
    if params["action"] == "verify":
        if not record.get("portable_setup") or params.get("model_confirmed") is not True:
            raise ValueError("Confirm the model in the studio.")
        if _portable_releases() != record["portable_setup"]:
            raise ValueError("The installed engines changed. Check again.")
        record.update(verified={"portable": record.pop("portable_setup")}, completed=True, provider_decision="selected")
        return
    if not record.get("choose_engines"):
        raise ValueError("The engine choice has already been saved.")
    ids = params.get("ids")
    portable = _portable_releases() if ids == [] else []
    select(ids)
    record["choose_engines"] = False
    if not ids:
        record["without_gb"] = True
        if portable:
            record["portable_setup"] = portable
        else:
            record.update(verified={"playOnly": True}, completed=True, provider_decision="skipped")


def component(item):
    kind, key, version = item.key
    spec = item.metadata["manifest"]
    return {"kind": kind, "id": key, "version": version, "sha256": item.sha, "name": spec["name"]}


def review(raw):
    item = official_engines.identify(raw)
    if item:
        return {"official": True, "components": [{"kind": "engine", "name": item.title, **item.release.pin()}]}
    package = extensions.validate(raw)
    return {
        "official": False,
        "components": [component(item) for item in package.components],
        "dependencies": sorted(package.external_players()),
    }


def inventory():
    index = extensions.installed()
    items = []
    for item in index.components.values():
        active = index.engines.portable.get(item.key[1])
        items.append({**component(item), "active": active is not None and active.sha256 == item.sha})
    chosen = official_engines.selected()
    legacy = chosen is None
    if legacy:
        default = engines.of(flags.read().engine)
        chosen = [item.release.id for item in official_engines.catalog().values() if default.release == item.release]
    return {
        "development": extensions.development(),
        "official": official(verify=True),
        "selected": chosen,
        "installed": items,
        "legacy": legacy,
    }


def _references(value):
    if isinstance(value, dict):
        if isinstance(value.get("sha256"), str):
            yield value["sha256"]
        for child in value.values():
            yield from _references(child)
    elif isinstance(value, list):
        for child in value:
            yield from _references(child)


def change(registry, sha, *, remove):
    with registry.locked():
        data = registry.load()
        # A bare conversation keeps its pin for recovery but has no saved game or creation in progress.
        protected = set(_references([data["games"], data.get("pending", {})]))
        extensions.change(sha, remove=remove, protected=protected)
