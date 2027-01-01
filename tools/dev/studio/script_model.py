"""The sandbox's model: an OpenAI-compatible endpoint that plays committed scripts instead of thinking.

    python tools/dev/studio/script_model.py <port file> <states dir> [NAME=VALUE ...]

Started by `python tools/dev studio up` on a free loopback port (written to <port file>). A script (one of a state
file's `scripts`, state_files.py; read again for every request, so an edit applies at once) answers the user
message that contains its `match` text:

    {"match": "make comet drift", "steps": [
        {"say": "Setting it up.", "call": [{"tool": "chromatic_project_create", "args": {...}}]},
        {"say": "Building it.", "call": [{"tool": "chromatic_rom_build", "args": {}}]},
        {"say": "Comet Drift is ready to play."}]}

Each completion of one user turn plays the next step: its reasoning (`"think"`, when it has one), its words,
then its tool calls (Hermes runs them and asks again), until a step without calls ends the turn. `{NAME}` in a string is replaced by the NAME=VALUE
given at start (the sandbox passes GAMES, the games folder). A step with `"hold": true` sends its words
and waits until `POST /control/release`, so a turn can be photographed while it works. A step with a `"status"`
answers with that HTTP status and its words as the error, so the turn fails (402 at once; Hermes tries a 500 again
for minutes). A message no script matches gets one plain reply. Tool failures end the turn with a diagnostic.
Only a ROM build marked "expectBuildFailure" may return a failed compiler result and continue to cleanup.
Use "expectGuidance" on a tool step to require a phrase in Guided's advice before the next step runs.
"""

from __future__ import annotations

import json
import re
import socketserver
import sys
import threading
import time
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import state_files

SECOND = "/benchmark"
MODELS = ("script", "script-2")  # two names for one model: a benchmark batch runs each pair once
UNMATCHED = "(The sandbox's scripted model has no script for this message.)"
release = threading.Condition()
released = {"generation": 0}


def fill(value, names: dict[str, str]):
    if isinstance(value, str):
        return re.sub(r"\{([A-Z_]+)\}", lambda match: names.get(match.group(1), match.group(0)), value)
    if isinstance(value, list):
        return [fill(item, names) for item in value]
    if isinstance(value, dict):
        return {key: fill(item, names) for key, item in value.items()}
    return value


def text_of(message: dict) -> str:
    content = message.get("content")
    if isinstance(content, list):
        return " ".join(part.get("text", "") for part in content if isinstance(part, dict))
    return content if isinstance(content, str) else ""


def tool_result(message: dict) -> dict:
    text = text_of(message).strip()
    try:
        result = json.loads(text)
    except ValueError:
        return {"error": text} if text.lower().startswith("error:") else {}
    return result if isinstance(result, dict) else {}


def tool_problem(result: dict, expected_build_failure: bool) -> str | None:
    if result.get("error") or result.get("isError") or result.get("ok") is False or result.get("success") is False:
        return str(result.get("error") or result.get("code") or "tool reported failure")[:300]
    details = result.get("structuredContent")
    if isinstance(details, dict) and details.get("success") is False:
        if expected_build_failure and details.get("builder"):
            return None
        return str(result.get("result") or "operation failed")[:300]
    return "expected the compiler to reject this build" if expected_build_failure else None


def next_step(messages: list[dict], scripts: list[dict]) -> tuple[dict, str]:
    """The step this completion plays, and the script it comes from: the latest user message picks the
    script, and the number of assistant replies since then is the step."""
    last_user = max((index for index, message in enumerate(messages) if message.get("role") == "user"), default=-1)
    if last_user < 0:
        return {"say": UNMATCHED}, ""
    said = text_of(messages[last_user]).lower()
    replies = [index for index in range(last_user + 1, len(messages)) if messages[index].get("role") == "assistant"]
    count = len(replies)
    for script in scripts:
        if script["match"].lower() in said:
            steps = script["steps"]
            step = steps[count] if count < len(steps) else {}
            if 0 < count <= len(steps):
                results = [tool_result(m) for m in messages[replies[-1] + 1 :] if m.get("role") == "tool"]
                step = after_tools(script, count, results, step)
            return step, script["file"]
    return ({"say": UNMATCHED} if not replies else {}), ""


def after_tools(script: dict, count: int, results: list[dict], step: dict) -> dict:
    """Check the last step before advancing. A benchmark allocates its own project folder for each run."""
    previous = script["steps"][count - 1]
    names = [call["tool"] for call in previous.get("call", [])]
    expected = names == ["chromatic_rom_build"] and previous.get("expectBuildFailure") is True
    where = f"{script['file']} step {count} ({', '.join(names)})"
    if len(results) < len(names):
        return {"say": f"Sandbox tool failure in {where}: missing tool result"}
    for result in results:
        if problem := tool_problem(result, expected):
            return {"say": f"Sandbox tool failure in {where}: {problem}"}
    phrase = previous.get("expectGuidance")
    if phrase and not any(phrase in str(result.get(key, "")) for result in results for key in ("guided", "nextStep")):
        return {"say": f"Sandbox tool failure in {where}: missing Guided advice about {phrase}"}
    if names == ["chromatic_project_create"]:
        details = results[0].get("structuredContent")
        root = details.get("projectRoot") if isinstance(details, dict) else None
        if not isinstance(root, str) or not Path(root).is_absolute():
            return {"say": f"Sandbox tool failure in {where}: missing project folder"}
        return fill(step, {"PROJECT": root})
    return step


def tool_calls(step: dict, offered: set[str]) -> list[dict]:
    """The step's calls in the request's form. Hermes may offer a tool only through its `tool_call` door
    (tools it has not loaded yet): then the call goes through that door."""
    calls = []
    for call in step.get("call", []):
        name, args = call["tool"], call.get("args", {})
        if name not in offered and "tool_call" in offered:
            name, args = "tool_call", {"calls": [{"name": name, "arguments": args}]}
        calls.append(
            {
                "id": f"call_{uuid.uuid4().hex[:12]}",
                "type": "function",
                "function": {"name": name, "arguments": json.dumps(args)},
            }
        )
    return calls


def route(path: str) -> str:
    """The API path asked for, the same under ``SECOND``: a second address of this model, so Hermes can list it as a
    named endpoint beside the unnamed one (it folds two endpoints at one address into one)."""
    return path.removeprefix(SECOND).rstrip("/")


class Handler(BaseHTTPRequestHandler):
    folder: Path = Path()
    names: dict[str, str] = {}
    log: Path | None = None

    def log_message(self, *args) -> None:  # quiet: the sandbox log keeps what matters
        pass

    def reply_json(self, status: int, body: dict) -> None:
        data = json.dumps(body).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self) -> None:
        if route(self.path) == "/v1/models":
            models = [{"id": model, "object": "model", "owned_by": "sandbox"} for model in MODELS]
            self.reply_json(200, {"object": "list", "data": models})
        else:
            self.reply_json(404, {"error": {"message": "not found"}})

    def do_POST(self) -> None:
        length = int(self.headers.get("Content-Length") or 0)
        body = json.loads(self.rfile.read(length) or b"{}")
        if self.path == "/control/release":
            with release:
                released["generation"] += 1
                release.notify_all()
            self.reply_json(200, {"ok": True})
            return
        if route(self.path) != "/v1/chat/completions":
            self.reply_json(404, {"error": {"message": "not found"}})
            return
        offered = {tool.get("function", {}).get("name") for tool in body.get("tools") or []}
        # Other sandbox clients may omit the model. Keep their fallback out of the
        # routing evidence and never record an arbitrary value sent by a client.
        requested = body.get("model") if body.get("model") in MODELS else None
        model = requested or MODELS[0]
        try:
            step, script = next_step(body.get("messages") or [], state_files.scripts(state_files.read(self.folder)))
        except state_files.StateError as error:
            step, script = {"say": f"(The sandbox's state files do not read: {error})"}, ""
        step = fill(step, self.names)
        calls = tool_calls(step, offered)
        if self.log:
            entry = {
                "at": time.time(),
                "script": script,
                "named": self.path.startswith(SECOND + "/"),
                "model": requested,
                "say": step.get("say", ""),
                "calls": calls,
                "offered": sorted(offered),
            }
            with self.log.open("a", encoding="utf-8") as out:
                out.write(json.dumps(entry) + "\n")
        if "status" in step:
            self.reply_json(step["status"], {"error": {"message": step.get("say", ""), "type": "sandbox"}})
        elif body.get("stream"):
            self.stream(step, calls, model)
        else:
            message = {"role": "assistant", "content": step.get("say") or None}
            if step.get("think"):
                message["reasoning_content"] = step["think"]
            if calls:
                message["tool_calls"] = calls
            self.reply_json(200, completion(message, "tool_calls" if calls else "stop", model))

    def stream(self, step: dict, calls: list[dict], model: str) -> None:
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        ident, created = f"chatcmpl-{uuid.uuid4().hex[:12]}", int(time.time())

        def send(delta: dict, finish: str | None = None) -> None:
            chunk = {
                "id": ident,
                "object": "chat.completion.chunk",
                "created": created,
                "model": model,
                "choices": [{"index": 0, "delta": delta, "finish_reason": finish}],
            }
            self.wfile.write(f"data: {json.dumps(chunk)}\n\n".encode())
            self.wfile.flush()

        send({"role": "assistant"})
        for word in re.findall(r"\S+\s*", step.get("think", "")):
            send({"reasoning_content": word})
        for word in re.findall(r"\S+\s*", step.get("say", "")):
            send({"content": word})
        if step.get("hold"):
            with release:
                generation = released["generation"]
                release.wait_for(lambda: released["generation"] != generation)
        for index, call in enumerate(calls):
            send({"tool_calls": [{"index": index, **call}]})
        send({}, "tool_calls" if calls else "stop")
        self.wfile.write(b"data: [DONE]\n\n")
        self.wfile.flush()


def completion(message: dict, finish: str, model: str) -> dict:
    return {
        "id": f"chatcmpl-{uuid.uuid4().hex[:12]}",
        "object": "chat.completion",
        "created": int(time.time()),
        "model": model,
        "choices": [{"index": 0, "message": message, "finish_reason": finish}],
        "usage": {"prompt_tokens": 0, "completion_tokens": 0, "total_tokens": 0},
    }


class Server(ThreadingHTTPServer):
    def server_bind(self):
        socketserver.TCPServer.server_bind(self)
        self.server_name, self.server_port = self.server_address[:2]


def main(argv: list[str]) -> int:
    port_file, folder, *pairs = argv
    Handler.folder = Path(folder)
    Handler.names = dict(pair.split("=", 1) for pair in pairs)
    Handler.log = Path(port_file).with_name("model.jsonl")
    # The port the sandbox's config already names, when there is one, so a restart keeps it.
    known = Path(port_file).read_text(encoding="utf-8").strip() if Path(port_file).is_file() else ""
    server = Server(("127.0.0.1", int(known) if known.isdigit() else 0), Handler)
    server.daemon_threads = True
    Path(port_file).write_text(str(server.server_address[1]), encoding="utf-8")
    server.serve_forever()
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
