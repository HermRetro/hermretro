"""Opening the plugin needs only the passive status projection."""

from __future__ import annotations

import stat
from pathlib import Path

from ..hermes import api as hermes_api
from ..system import file_identity, flags, host_os, node_discovery, paths
from ..system.profiles import STUDIO_PROFILE
from ..toolchain import check_game, first_run_store as store, progress, recovery

from . import engine_catalog
from .profile import first_run_profile, profile_publication, studio_profile


def _target() -> Path:
    path = studio_profile.studio_dir(inspect_leaf=True)
    return path.parent.resolve() / path.name


def _profile(target: Path) -> dict:
    deletion_path = hermes_api.profile_tombstone(target)
    deletion = store.deletion_stamp(deletion_path)
    identity = store.incarnation(target)
    evidence = {
        "profile": identity,
        "deletion": deletion,
        "deletion_path": str(deletion_path),
    }
    state = "missing"
    if identity is not None:
        state = _existing_profile(target, deletion, identity, evidence)
    return {
        **evidence,
        "state": state,
        "snapshot": store.fingerprint([str(target), identity, deletion, state]),
    }


def _existing_profile(target: Path, deletion, identity, evidence: dict) -> str:
    if not stat.S_ISDIR(target.lstat().st_mode):
        return "conflict"
    if deletion is not None:
        if studio_profile._can_resume(target):
            return "recover"
        # Hermes sometimes leaves an empty directory containing only its gateway lock.
        with profile_publication.profiles_directory(target) as (pinned, profiles):
            try:
                profile_publication.creation_candidate(
                    pinned, profiles, profile_publication.Tombstone(pinned, profiles)
                )
            except FileExistsError:
                return "conflict"
        return "missing"
    if not hermes_api.profile_has_identity(target):
        return "conflict"
    try:
        marker = first_run_profile.marker_at(target)
    except FileNotFoundError:
        return "conflict"
    if not isinstance(marker, dict) or not (
        marker.get("made_by") == paths.PLUGIN_ID
        and isinstance(marker.get("from_profile"), str)
        and marker["from_profile"]
        and isinstance(marker.get("version"), str)
        and type(marker.get("at")) is int
    ):
        return "conflict"
    if "incarnation" in marker:
        evidence["marker"] = {key: marker.get(key) for key in ("incarnation", "setup_session")}
    owned = file_identity.same(marker.get("incarnation"), identity)
    if "incarnation" not in marker:
        # Released markers predate the optional workspace field.
        description = target / "profile.yaml"
        owned = (
            marker.get("workspace", str(target / studio_profile.WORKSPACE)) == str(target / studio_profile.WORKSPACE)
            and not description.is_symlink()
            and description.is_file()
            and studio_profile.DESCRIPTION in description.read_text(encoding="utf-8")
        )
    if not owned:
        return "conflict"
    evidence["setup_session"] = marker.get("setup_session")
    evidence["has_incarnation"] = "incarnation" in marker
    return "owned" if studio_profile.is_finished(target) else "repair_profile"


def _names(record, profile):
    return file_identity.same(record["profile"], profile["profile"]) and file_identity.same(
        record["deletion"], profile["deletion"]
    )


def _state(record, profile):
    if profile["state"] in ("conflict", "repair_profile", "recover"):
        return profile["state"]
    if record and _names(record, profile):
        if store.needs_repair(record):
            return "repair"
        if record["verified"] is not None:
            return "ready"
        return "installing"
    if profile["state"] == "owned" and record:
        if profile.get("setup_session") == record["session"]:
            return "conflict" if record["completed"] else "recover"
        if not profile.get("has_incarnation") or profile.get("setup_session"):
            return "conflict"
    return "verify" if profile["state"] == "owned" else "welcome"


def _served_copy(target):
    return (target / "plugins" / paths.PLUGIN_ID).resolve() in {
        paths.PLUGIN_ROOT.resolve(),
        (paths.PLUGIN_ROOT / "skills").resolve(),
    }


def _studio_route(route, target, profile):
    return route == (str(target), profile["profile"]) and profile["state"] == "owned" and _served_copy(target)


def _preflight(ids=None):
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


def _fresh_destination(profile, record):
    # Only the absent destination the user just approved. Restores and tombstones
    # need publication to establish ownership before starting a download.
    return bool(
        record
        and not record["completed"]
        and profile["state"] == "missing"
        and profile["profile"] is None
        and profile["deletion"] is None
        and record["origin"] == profile["snapshot"]
        and _names(record, profile)
    )


def _checked(record, profile, tools=None):
    proof = record.get("game_check")
    if (
        not isinstance(proof, dict)
        or not isinstance(proof.get("tools"), dict)
        or proof.get("operation") != record["operation"]
        or proof.get("snapshot") != profile["snapshot"]
    ):
        return False
    # A passive status read only stats the files. Final confirmation verifies the player bytes again.
    return proof["tools"] == (tools or store.tool_identity(checked=proof["tools"]))


def _view(route, target, profile, record):
    state = _state(record, profile)
    studio = _studio_route(route, target, profile)
    choosing = bool(record and record.get("choose_engines"))
    portable = bool(record and record.get("portable_setup"))
    return {
        "ok": True,
        "state": "connect" if state == "ready" and not studio else state,
        "snapshot": profile["snapshot"],
        "installation": store.fingerprint([str(paths.hermretro_home().resolve()), str(target)]),
        "studio_route": studio,
        "player_runtime": True,
        "private_experiments": True,
        "game_checked": bool(studio and state == "installing" and record and _checked(record, profile)),
        "portable_setup": portable,
        "flags": list(flags.read().enabled),
        "build_ready": bool(
            studio
            and state in ("installing", "repair")
            and not record["completed"]
            and record["admitted"]
            and store.provider_decision(record) != "pending"
            and record.get("image_decision") != "pending"
            and store.build_ready(record)
        ),
        "profile_state": profile["state"],
        "admitted": bool(record and record["admitted"]),
        "engine_catalog": engine_catalog.official() if state == "welcome" or choosing else None,
        "choosing_engines": choosing,
        "engine_step": bool(record and record.get("engine_step")),
        "play_only": bool(record and record["verified"] == {"playOnly": True}),
        "prepare_tools": state == "installing" and not choosing and _fresh_destination(profile, record),
        "completed": bool(record and record["completed"]),
        "repair_paused": bool(record and record.get("repair_paused")),
        "session": record["session"] if record else None,
        "operation": record["operation"] if record else None,
        "provider_decision": store.provider_decision(record) if record else None,
        "image_decision": record.get("image_decision") if record else None,
        "adoptable": first_run_profile.proof(record, profile) if state == "conflict" else None,
        "manifest": progress.manifest(),
        "blocker": _preflight() if state == "welcome" else None,
    }


def _new_record(target, profile, *, legacy):
    record = store.new(target, profile["snapshot"], legacy=legacy)
    record.update({key: profile[key] for key in ("profile", "deletion", "deletion_path")})
    return record


def pause_tool_repair():
    """Includes an owned studio that predates first-run records."""
    legacy = None
    if store.read() is None:
        try:
            target = _target()
        except ImportError:  # no Hermes profile registry in a standalone tool cleanup
            return
        if not target.is_dir():
            return
        profile = _profile(target)
        if profile["state"] not in ("owned", "repair_profile"):
            return
        legacy = _new_record(target, profile, legacy=True)
    with store.locked():
        current = store.read() or legacy
        if current is not None:
            current.update(repair_paused=True, repair_needed=True)
            store.save(current)


def _verified(report, tools, *, build_only=False):
    if report.get("code") == "INSTALL_IN_PROGRESS":
        raise store.FirstRunError("INSTALL_IN_PROGRESS", "Wait for the current install to finish.")
    if not report.get("ok") or report.get("setup_root") != str(paths.setup_root().resolve()):
        raise store.FirstRunError("VERIFY_UNAVAILABLE", "The game tools could not be checked.")
    ready = report.get("ready", {})
    components = {row["id"]: row for row in report.get("components", [])}
    probes = ("cli", "gbdk") if build_only else ("cli", "gbdk", "python", "pyboy", "pillow")
    tasks = ("projectBuild",) if build_only else ("projectBuild", "play")
    if not all(i in components for i in ("node", "runtime", *probes)) or not all(task in ready for task in tasks):
        raise store.FirstRunError("VERIFY_UNAVAILABLE", "The game tool check was incomplete.")
    if any(components[i].get("status") == "unknown" for i in ("node", "runtime", *probes)):
        raise store.FirstRunError("VERIFY_UNAVAILABLE", "The game tool check was inconclusive.")
    return (
        all(ready[task] for task in tasks)
        and all(components[i].get("probe") == "pass" for i in probes)
        and tools["player"] is not None
    )


def handler(ctx, doctor, ensure_broker):
    # Bind the answering studio gateway to the directory it served at plugin registration.
    route = None
    if ctx.profile_name == STUDIO_PROFILE:
        try:
            target = _target()
            route = (str(target), store.incarnation(target))
        except (ImportError, ValueError, OSError):
            pass

    def first_run(params, **_kwargs):
        try:
            args = params or {}
            return _handle(route, args, doctor, ensure_broker)
        except (store.FirstRunError, studio_profile.StudioProfileError) as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except Exception:  # the page must distinguish an unavailable gateway from a fresh install
            return {
                "ok": False,
                "code": "STATE_UNAVAILABLE",
                "error": "HermRetro could not read setup status.",
            }

    return first_run


def _begin(route, target, params):
    # A lost begin reply can be retried while the activation subprocess holds the
    # profiles lock. Only replay a durable, unchanged missing destination. All
    # mutations still revalidate under both locks in publication order below.
    if not target.is_symlink() and not target.exists():
        current = store.read()
        if current and current["profile_path"] == str(target) and current["origin"] == params.get("snapshot"):
            profile = _profile(target)
            if _fresh_destination(profile, current) and _state(current, profile) == "installing":
                return _view(route, target, profile, current)
    target.parent.mkdir(parents=True, exist_ok=True)
    with profile_publication.profiles_directory(target) as (target, profiles):
        profile_publication.lock_profiles(profiles)
        with store.locked():
            profile = _profile(target)
            current = store.read()
            if params.get("snapshot") != profile["snapshot"] or (current and current["profile_path"] != str(target)):
                raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
            state = _state(current, profile)
            if current and current["origin"] == profile["snapshot"] and state == "installing":
                return _view(route, target, profile, current)
            if state != "welcome" or params.get("session") != (current or {}).get("session"):
                raise store.FirstRunError("SETUP_CHANGED", "Setup changed. Read its current status.")
            choosing = params.get("choose_engines") is True
            if (blocker := _preflight()) and (not choosing or blocker["code"] == "UNSUPPORTED_PLATFORM"):
                raise store.FirstRunError(blocker["code"], blocker["error"])
            current = _new_record(target, profile, legacy=False)
            current.update(choose_engines=choosing, engine_step=choosing)
            current["guided"] = params.get("guided") is True
            store.save(current)
            return _view(route, target, profile, current)


def _select_engines(route, target, params):
    with profile_publication.profiles_directory(target) as (pinned, profiles):
        profile_publication.lock_profiles(profiles)
        with store.locked():
            current = store.required(params.get("session"))
            profile = _profile(pinned)
            if (
                current["profile_path"] != str(pinned)
                or not _studio_route(route, pinned, profile)
                or not _names(current, profile)
                or current["operation"] != params.get("operation")
                or profile["snapshot"] != params.get("snapshot")
                or _state(current, profile) != "installing"
            ):
                raise store.FirstRunError("SETUP_CHANGED", "The installation changed. Check again.")
            if params.get("ids") and (blocker := _preflight(params["ids"])):
                raise store.FirstRunError(blocker["code"], blocker["error"])
            try:
                engine_catalog.setup(current, params)
            except ValueError as error:
                raise store.FirstRunError("ENGINE_UNAVAILABLE", str(error)) from error
            store.save(current)
            return _view(route, pinned, profile, current)


def _handle(route, params, doctor, ensure_broker):
    action = params.get("action", "status")
    target = _target()
    if action == "begin":
        # Re-read the destination and record together under the publication lock.
        return _begin(route, target, params)
    profile = _profile(target)
    record = store.read()
    if record and record["profile_path"] != str(target):
        raise store.FirstRunError("SETUP_CHANGED", "This setup belongs to another Hermes installation.")
    if action == "status":
        return _view(route, target, profile, record)
    if action == "engines" or (action == "verify" and record and record.get("portable_setup")):
        return _select_engines(route, target, params)
    if action == "repair_profile":
        from ..hermes import host
        from ..system import fingerprint
        from .rpcs import LOADED_FINGERPRINT

        with profile_publication.profiles_directory(target) as (pinned, profiles):
            profile_publication.lock_profiles(profiles)
            current = _profile(pinned)
            record = store.read()
            if (
                current["state"] not in ("owned", "repair_profile")
                or params.get("snapshot") != current["snapshot"]
                or params.get("session") != (record or {}).get("session")
                or _state(record, current) == "conflict"
            ):
                raise store.FirstRunError("SETUP_CHANGED", "The studio profile changed.")
            return studio_profile._finish_locked(
                host.profile_home(),
                pinned,
                studio_profile.commands_in_profile(
                    studio_profile.studio_dir().parent, profiles, studio_profile.run_hermes
                ),
                False,
                profiles,
                serving=_studio_route(route, pinned, current)
                and fingerprint.activation_fingerprint() == LOADED_FINGERPRINT,
            )
    if action == "adopt":
        with profile_publication.profiles_directory(target) as (pinned, profiles):
            profile_publication.lock_profiles(profiles)
            with store.locked():
                first_run_profile.adopt(pinned, profiles, _profile(pinned), store.read(), params)
        return _view(route, target, _profile(target), store.read())
    if action == "profile":
        first_run_profile.create(studio_profile.studio_dir(), params.get("session"))
        return _view(route, target, _profile(target), store.read())
    if action in ("install", "retry_install"):
        record = store.required(params.get("session"))
        if record.get("choose_engines") or record.get("without_gb"):
            raise store.FirstRunError("SETUP_CHANGED", "Select engines before installing tools.")
        allowed = ("installing", "repair") if action == "retry_install" else ("installing",)
        if profile["state"] == "missing" and (
            action != "install" or not _fresh_destination(profile, record) or params.get("snapshot") != record["origin"]
        ):
            raise store.FirstRunError("SETUP_CHANGED", "Setup changed. Read its current status.")
        if params.get("operation") != record["operation"] or _state(record, profile) not in allowed:
            raise store.FirstRunError("SETUP_CHANGED", "Setup changed. Read its current status.")
        with ensure_broker() as client:
            reply = client.request(
                {
                    "op": "first_run_install",
                    "session": record["session"],
                    "operation": record["operation"],
                    "retry": action == "retry_install",
                    "automatic": action == "retry_install" and params.get("automatic") is True,
                }
            )
        if reply.get("ok") is True:
            return reply
        denied = reply.get("denied") or {}
        raise store.FirstRunError(
            denied.get("code") or "INSTALL_UNAVAILABLE",
            denied.get("message") or "Check the current install before retrying.",
        )
    if action == "finish_models":
        # Older pages acknowledged the model step before the install finished. Guided visits
        # confirm the live model and verified installation together on the studio route.
        with profile_publication.profiles_directory(target) as (pinned, profiles):
            profile_publication.lock_profiles(profiles)
            with store.locked():
                current = store.required(params.get("session"))
                live = _profile(pinned)
                if (
                    current["profile_path"] != str(pinned)
                    or live["state"] != "owned"
                    or live["snapshot"] != params.get("snapshot")
                    or live.get("setup_session") != current["session"]
                    or not _names(current, live)
                    or current["completed"]
                    or current["operation"] != params.get("operation")
                    or current.get("guided")
                    or current["provider_decision"] != "pending"
                ):
                    raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
                current["provider_decision"] = "skipped"
                store.save(current)
        return _view(route, target, _profile(target), current)
    if action not in ("verify", "verify_build", "check_game"):
        raise store.FirstRunError("UNKNOWN_ACTION", "Unknown first-run action.")
    if params.get("snapshot") != profile["snapshot"]:
        raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
    if not _studio_route(route, target, profile):
        raise store.FirstRunError("STUDIO_REQUIRED", "Reconnect to the HermRetro studio to verify setup.")
    if record and "operation" in params and params["operation"] != record["operation"]:
        raise store.FirstRunError("SETUP_CHANGED", "The install changed before verification.")
    preview = action == "check_game"
    confirm = action == "verify" and params.get("model_confirmed") is True
    if (preview or confirm) and (
        not record
        or record["session"] != params.get("session")
        or record["operation"] != params.get("operation")
        or not record["admitted"]
        or record["completed"]
        or record["provider_decision"] == "legacy"
        or not _names(record, profile)
        or _state(record, profile) != "installing"
    ):
        raise store.FirstRunError("SETUP_CHANGED", "Setup changed. Check again.")
    build_only = action == "verify_build"
    check = {"probe": True}
    if build_only:
        if (
            not record
            or record["completed"]
            or not record["admitted"]
            or not _names(record, profile)
            or record["session"] != params.get("session")
            or record["operation"] != params.get("operation")
            or store.provider_decision(record) == "pending"
            or record.get("image_decision") == "pending"
        ):
            raise store.FirstRunError("SETUP_CHANGED", "Finish setup choices before checking the compiler.")
        check["build_operation"] = record["operation"]
    tools = store.tool_identity(build_only=build_only)
    # Only an incomplete installation can keep a working compiler after a failed play probe.
    compiler = (
        store.tool_identity(build_only=True)
        if not build_only and not confirm and record and record["admitted"] and not record["completed"]
        else None
    )
    if paths.engine_identity() != paths.ENGINE_IDENTITY:
        raise store.FirstRunError("RESTART_REQUIRED", "Reconnect to the updated HermRetro plugin.")
    if confirm:
        if not _checked(record, profile, tools):
            raise store.FirstRunError("SETUP_CHANGED", "The game tools changed. Check again.")
        verified = True
    else:
        report = doctor(check)
        verified = _verified(report, tools, build_only=build_only)
        if preview and verified and not _checked(record, profile, tools):
            check_game()
    with store.locked():
        profile = _profile(target)
        if params.get("snapshot") != profile["snapshot"]:
            raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
        current = store.read()
        if current and current["profile_path"] != str(target):
            raise store.FirstRunError("SETUP_CHANGED", "This setup belongs to another Hermes installation.")
        if (
            tools != store.tool_identity(build_only=build_only)
            or not _studio_route(route, target, profile)
            or paths.engine_identity() != paths.ENGINE_IDENTITY
        ):
            raise store.FirstRunError("SETUP_CHANGED", "The installation changed during verification.")
        if (
            record
            and current
            and (record["operation"], record["admitted"]) != (current["operation"], current["admitted"])
        ):
            raise store.FirstRunError("SETUP_CHANGED", "The install changed during verification.")
        if params.get("session") != (current or {}).get("session"):
            raise store.FirstRunError("SETUP_CHANGED", "Setup changed during verification.")
        if current is None or _state(current, profile) == "verify":
            current = _new_record(target, profile, legacy=True)
        if not _names(current, profile):
            raise store.FirstRunError("SETUP_CHANGED", "The studio profile changed.")
        if (preview or confirm) and current != record:
            raise store.FirstRunError("SETUP_CHANGED", "Setup changed during verification.")
        if build_only:
            if current["completed"] or current != record:
                raise store.FirstRunError("SETUP_CHANGED", "The install changed during verification.")
            if verified and tools["directory"] is not None:
                current["build_verified"] = tools
            else:
                current.pop("build_verified", None)
            store.save(current)
            return _view(route, target, profile, current)
        if not verified:
            # Setup can finish before the last choice. A failed play probe must
            # not force a second compiler install in that completion order.
            if (
                current["admitted"]
                and not current["completed"]
                and compiler is not None
                and _verified(report, compiler, build_only=True)
                and compiler["directory"] is not None
                and compiler == store.tool_identity(build_only=True)
            ):
                current["build_verified"] = compiler
            else:
                current.pop("build_verified", None)
            current.pop("game_check", None)
            current.update(verified=None, repair_needed=True)
            store.save(current)
            return _view(route, target, profile, current)
        if tools["directory"] is None:
            raise store.FirstRunError("VERIFY_UNAVAILABLE", "The verified tool directory could not be found.")
        if preview:
            current["game_check"] = {"tools": tools, "operation": current["operation"], "snapshot": profile["snapshot"]}
            store.save(current)
            return _view(route, target, profile, current)
        if confirm:
            current["provider_decision"] = "selected"
        if store.provider_decision(current) == "pending" or (
            current.get("guided") and not current["completed"] and not confirm
        ):
            raise store.FirstRunError("PROVIDERS_PENDING", "Finish the provider step before continuing.")
        if current.get("image_decision") == "pending":
            raise store.FirstRunError("IMAGE_PENDING", "Finish the image generation step before continuing.")
        current.pop("build_verified", None)
        current.pop("game_check", None)
        current.update(verified=tools, completed=True, repair_needed=False, repair_paused=False)
        store.save(current)
        return _view(route, target, profile, current)
