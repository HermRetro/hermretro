"""Each answers only in the studio profile (``NOT_STUDIO`` elsewhere), so a job, its history and its chat all live in
that profile."""

from __future__ import annotations

from pathlib import Path

from ...hermes import host
from ...hermes.declare import on_studio_start, rpc
from ...system import flags, paths
from ...library.gateway import delete_rpcs, deletion, game_workers, jobs
from .. import discover, install_git, install_github, install_locks, install_source, install_stage, install_updates
from ...publish import publish_github
from ...game import game_card, layout, release, valid_id
from . import (
    import_files,
    install_conflict,
    install_steps,
    install_update,
    installs,
    projects,
)
from .install_conflict import Conflict
from .installs import InstallError
from ...library.gateway import answered, bad, broadcast, game_param, game_root, request_id, started

MAX_LINK_CHARS = 2048


@rpc("game_inspect")
@answered
def rpc_game_inspect(params: dict) -> dict:
    action = params.get("action")
    if action in ("romChunk", "romAttach", "romDiscard"):
        return import_files.receive_rom(request_id(params), params)
    if action in ("chunk", "files", "discard"):
        files = import_files.receive(request_id(params), params)
        if files is None:
            return {"ok": True}
        return installs.inspect_files(files, directory=params.get("directory") is True, registry=host.registry())
    if action == "accounts":
        return {"ok": True, "accounts": publish_github.accounts()}
    if action == "buildPreview":
        return {"ok": True, "approval": projects.review(game_root(game_param(params)))}
    # Older gateways retry a "link" with credentials. New pages omit both legacy fields
    # so those gateways reject preview and confirmation before reading the repository.
    link = params.get("previewLink", params.get("link"))
    if not isinstance(link, str) or not link.strip() or len(link) > MAX_LINK_CHARS:
        return bad("Give the game's link.")
    if "account" in params:
        login = params["account"]
        if not isinstance(login, str) or not login:
            return bad("Choose a GitHub account.")
        source = install_steps.guard(lambda: install_source.resolve(link))
        if not source.url.startswith(install_source.GITHUB):
            return bad("Choose a GitHub HTTPS link.")
        with install_steps.entered(install_github.account(login)) as login:
            return {**installs.inspect(link.strip(), registry=host.registry()), "account": login}
    return installs.inspect(link.strip(), registry=host.registry())


@rpc("game_install")
@answered
def rpc_game_install(params: dict) -> dict:
    with discover.install_access("discover" in flags.read().enabled):
        return _install(params)


def _install(params: dict) -> dict:
    action = params.get("action")
    if action in ("discoverList", "discoverDetail", "discoverCovers", "discoverAsset", "discoverPreview"):
        install_steps.guard(discover.require_enabled)
    if action == "discoverList":
        return install_steps.guard(lambda: discover.browse(params.get("since"), cards=params.get("cards") is True))
    if action == "discoverDetail":
        return install_steps.guard(lambda: {"ok": True, "game": discover.current(params.get("id"))})
    if action == "discoverCovers":
        return install_steps.guard(lambda: discover.covers(params.get("files")))
    if action == "discoverAsset":
        return install_steps.guard(lambda: discover.image(params.get("id"), params.get("sha256")))
    if action == "discoverPreview":
        return installs.inspect_discover(params.get("id"), params.get("sha256"), registry=host.registry())
    request = request_id(params)
    if action == "cancel":
        return jobs.cancel(request, params.get("game"), ("install", "update"))
    if action in ("build", "remix"):
        game = game_param(params)
        approval = params.get("approval")
        if action == "build" and not isinstance(approval, dict):
            return bad("Review this project before building.")
        intent = {
            "kind": action,
            "game": game,
            "approval": approval,
            "commit": params.get("commit"),
        }

        def change(job):
            job.step(action)
            root = game_root(game)
            workers = game_workers.BrokerWorkers()
            if action == "build":
                return projects.build(root, approval, workers)
            return projects.remix(root, intent["commit"], workers, host.registry())

        return started(request, intent, change, lambda: game_root(game))
    source = params.get("reviewedSource", params.get("source"))
    install_steps.check_source(source)
    commit, mode = params.get("commit"), params.get("mode")
    title, identity, holder = params.get("title"), params.get("identity"), params.get("holder")
    if not isinstance(source, dict) or not isinstance(title, str) or not title.strip():
        return bad("Install the source and title the link was read as.")
    if not install_git.is_commit(commit):
        return bad("Install the exact commit that was read (40 hex digits).", "BAD_COMMIT")
    if mode not in install_steps.MODES:
        return bad(f"Install as one of {', '.join(install_steps.MODES)}.", "BAD_MODE")
    if not (isinstance(identity, str) and layout.ID_PATTERN.match(identity)):
        return bad("Install the game id the link was read as.")
    if holder is not None and not valid_id(holder):
        return bad("holder is the library id of the installed game.")
    choice, expect = _update_choice(params)
    conflict = _conflict(params)
    if conflict is not None and holder is not None:
        return bad("An update has no conflict to choose about.")
    intent = {
        "kind": "install" if holder is None else "update",
        "game": identity if holder is None else holder,
        "title": title.strip(),
        "source": source,
        "commit": commit,
        "mode": mode,
        "holder": holder,
        "reviewedMode": params.get("reviewedMode") is True,
        "choice": choice,
        "expect": expect,
        "conflict": params.get("conflict"),
    }

    def run(job):
        options = {
            "workers": game_workers.BrokerWorkers(),
            "registry": host.registry(),
            "step": job.download_step,
        }
        if holder is None:
            return installs.install(source, commit, mode=mode, identity=identity, conflict=conflict, **options)
        return installs.update(
            _update_root(holder),
            source=source,
            commit=commit,
            mode=mode,
            choice=choice,
            expect=expect,
            reviewed_mode=intent["reviewedMode"],
            **options,
        )

    return started(request, intent, run, (lambda: _admit_update(holder)) if holder is not None else None)


@rpc("game_update")
@answered
def rpc_game_update(params: dict) -> dict:
    with discover.install_access("discover" in flags.read().enabled):
        return _update(params)


def _update(params: dict) -> dict:
    request = request_id(params)
    game = game_param(params, "updateId" if "updateId" in params else "id")
    choice, expect = _update_choice(params)
    repair = params.get("repair") is True
    advertised = params.get("advertised")
    if advertised is not None and (
        repair
        or not isinstance(advertised, dict)
        or advertised.keys() != {"commit", "romSha256"}
        or not install_git.is_commit(advertised.get("commit"))
        or not isinstance(advertised.get("romSha256"), str)
        or not discover.SHA256.fullmatch(advertised["romSha256"])
    ):
        return bad("Choose the update shown in Games.")
    if advertised is not None:
        install_steps.guard(discover.require_enabled)
    intent = {
        "kind": "update",
        "game": game,
        "choice": choice,
        "expect": expect,
        "repair": repair,
        "advertised": advertised,
    }

    def run(job):
        return installs.update(
            _update_root(game),
            choice=choice,
            expect=expect,
            repair=repair,
            advertised=advertised,
            workers=game_workers.BrokerWorkers(),
            registry=host.registry(),
            step=job.download_step,
        )

    return started(request, intent, run, lambda: _admit_update(game))


def _admit_update(game: str) -> None:
    with install_steps.entered(install_locks.root_lock(game, shared=True, create=False)):
        record = release.installed(game_root(game))
        if record:
            install_steps.check_source(record["source"])


def _update_root(game: str) -> Path:
    """A swap can temporarily hide the folder or, for Keep both, the registry entry."""
    try:
        return game_root(game)
    except InstallError as error:
        if error.code != "NO_GAME":
            raise
    with install_steps.entered(install_locks.root_lock(game, shared=True, create=False)):
        return game_root(game)


@rpc("game_go_back")
@answered
def rpc_game_go_back(params: dict) -> dict:
    request, game = request_id(params), game_param(params)
    choice, expect = _choice(params)
    intent = {"kind": "go_back", "game": game, "choice": choice, "expect": expect}
    registry = host.registry()
    target: install_update.GoBackTarget

    def check():
        nonlocal target
        _update_root(game)  # A missing game should not leave a new path lock file.
        with install_steps.entered(install_locks.root_lock(game, shared=True)):
            target = install_update.go_back_target(registry, game)

    def run(job):
        return installs.go_back(
            target,
            choice=choice,
            expect=expect,
            workers=game_workers.BrokerWorkers(),
            registry=registry,
            step=job.step,
        )

    return started(request, intent, run, check)


@rpc("game_check_updates")
@answered
def rpc_game_check_updates(_params: dict) -> dict:
    """Only gateways that check GitHub anonymously handle this request."""
    with discover.install_access("discover" in flags.read().enabled):
        return install_updates.start(host.registry(), broadcast=broadcast)


@rpc("game_updates")
def rpc_game_updates(ctx):
    """Keep the previous page working after the gateway reloads."""
    return rpc_game_check_updates(ctx)


@rpc("game_jobs")
@answered
def rpc_game_jobs(params: dict) -> dict:
    ids = params.get("ids")
    if ids is not None and not (isinstance(ids, list) and all(isinstance(item, str) for item in ids)):
        return bad("ids is a list of request ids.")
    return {"ok": True, "jobs": jobs.status(set(ids) if ids is not None else None)}


@on_studio_start
def start_install_review_cleanup() -> None:
    install_stage.start_cleanup()


def _update_choice(params: dict) -> tuple[str | None, dict | None]:
    choice, expect = _choice(params)
    if expect is not None:
        install_steps.check_source(expect.get("source"), expect.get("baseline"))
    return choice, expect


def _choice(params: dict) -> tuple[str | None, dict | None]:
    choice, expect = params.get("choice"), params.get("expect")
    if choice is not None and choice not in install_steps.CHOICES:
        raise InstallError("BAD_CHOICE", f"Choose one of {', '.join(install_steps.CHOICES)}.")
    if expect is not None and not isinstance(expect, dict):
        raise InstallError("BAD_PARAMS", "expect is what the choice was asked about.")
    if choice is not None and choice != "keep_mine" and expect is None:
        raise InstallError("BAD_PARAMS", "A choice is sent with the expect it was asked with.")
    return choice, expect


def _conflict(params: dict) -> Conflict | None:
    """The user's choice about the game they already have from another source: ``conflict`` is ``{choice: "rename",
    holder, title?}`` (``title``: the one the user chose) or ``{choice: "overwrite", holder, revision}``
    (``revision``: the Delete plan of ``holder`` the user confirmed, so a game that changed since is refused)."""
    asked = params.get("conflict")
    if asked is None:
        return None
    if not isinstance(asked, dict) or asked.get("choice") not in install_conflict.CHOICES:
        raise InstallError("BAD_PARAMS", f"conflict's choice is one of {', '.join(install_conflict.CHOICES)}.")
    holder = asked.get("holder")
    if not valid_id(holder):
        raise InstallError("BAD_PARAMS", "conflict's holder is the library id of the game you have.")
    if asked["choice"] == "rename":
        return Conflict("rename", holder, title=_rename_title(asked.get("title")))
    revision = asked.get("revision")
    if not isinstance(revision, str) or not revision:
        raise InstallError("BAD_PARAMS", "Overwrite what the plan showed: its revision.")

    def trash(root, step):
        return deletion.delete(
            holder,
            root,
            "everything",
            revision,
            registry=host.registry(),
            workers=game_workers.BrokerWorkers(),
            games=paths.games_dir(),
            home_of=delete_rpcs.home_of,
            step=step,
        )

    return Conflict("overwrite", holder, trash=trash)


def _rename_title(title) -> str | None:
    low, high = game_card.LIMITS["title"]
    if title is None:
        return None
    if not isinstance(title, str) or not low <= len(title.strip()) <= high:
        raise InstallError("BAD_PARAMS", f"Rename's title is {low} to {high} characters.")
    return title.strip()
