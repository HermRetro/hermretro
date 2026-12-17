"""New Game checks the selected compiler and local play tools before opening a chat."""

from tempfile import TemporaryDirectory

from ...hermes import host
from ...system import paths


def new_game(kind: str) -> dict | None:
    try:
        with TemporaryDirectory(dir=paths.games_dir(create=True)):
            pass
    except OSError as error:
        return {
            "ok": False,
            "code": "PROJECT_LOCATION",
            "error": f"Cannot create a game in {paths.games_dir()}: {error}",
        }

    with host.ensure_broker() as client:
        answer = client.request({"op": "doctor", "probe": True})
    if not answer.get("ok"):
        denied = answer.get("denied") or {}
        return {
            "ok": False,
            "code": "TOOLS_UNAVAILABLE",
            "error": denied.get("message") or answer.get("error") or "Could not check game tools.",
        }

    report = answer["result"].get("structuredContent") or {}
    task = report.get("tasks", {}).get("cBuild" if kind == "gbdk" else "projectBuild", {})
    if task.get("error"):
        return {"ok": False, "code": task["code"], "error": task["error"]}

    # The doctor's play task includes the GB Studio CLI even for games written in C.
    components = {item["id"]: item for item in report.get("components", [])}
    probes = ["gbdk", "python", "pyboy", "pillow"]
    if kind == "gbstudio":
        probes.append("cli")
    if not task.get("ready") or any(components.get(key, {}).get("probeStatus") != "pass" for key in probes):
        return {"ok": False, "code": "TOOLS_UNAVAILABLE", "error": "Check game tools in Setup before starting a game."}
    return None
