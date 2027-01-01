import importlib.util
import json
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path
from unittest import mock

TOP = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(TOP / "tools" / "dev" / "studio"))
_spec = importlib.util.spec_from_file_location("script_model", TOP / "tools" / "dev" / "studio" / "script_model.py")
script_model = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(script_model)

SCRIPT = {
    "match": "make the robot brighter",
    "file": "t.json",
    "steps": [
        {"say": "Repainting.", "call": [{"tool": "chromatic_rom_build", "args": {"outputPath": "{GAMES}/x.gbc"}}]},
        {"say": "Here it is."},
    ],
}


def turn(*replies: str) -> list[dict]:
    messages = [
        {"role": "system", "content": "you are"},
        {"role": "user", "content": "Please MAKE THE ROBOT BRIGHTER."},
    ]
    for reply in replies:
        messages += [{"role": "assistant", "content": reply}, {"role": "tool", "content": "{}"}]
    return messages


class ScriptModelTest(unittest.TestCase):
    def test_a_guided_demo_needs_the_actual_advice_before_offering_its_choices(self):
        question = {"call": [{"tool": "chromatic_plan_ask"}]}
        script = {**SCRIPT, "steps": [{**SCRIPT["steps"][0], "expectGuidance": "Course design"}, question]}
        for key in ("guided", "nextStep", "unrelated"):
            messages = turn("Drawing.")
            messages[-1]["content"] = json.dumps({key: "Ask now about Course design"})
            step, _ = script_model.next_step(messages, [script])
            if key == "unrelated":
                self.assertIn("missing Guided advice", step["say"])
            else:
                self.assertEqual(step, question)

    def test_steps_follow_the_replies_since_the_user_spoke(self):
        self.assertEqual(script_model.next_step(turn(), [SCRIPT]), (SCRIPT["steps"][0], "t.json"))
        self.assertEqual(script_model.next_step(turn("Repainting."), [SCRIPT]), (SCRIPT["steps"][1], "t.json"))
        self.assertEqual(script_model.next_step(turn("a", "b"), [SCRIPT]), ({}, "t.json"))

    def test_refusals_and_failed_operations_stop_before_the_success_message(self):
        for result in (
            {"error": "blocked"},
            {"ok": False},
            {"isError": True},
            {"structuredContent": {"success": False}},
        ):
            messages = turn("Repainting.")
            messages[-1]["content"] = [{"type": "text", "text": json.dumps(result)}]
            failure, _ = script_model.next_step(messages, [SCRIPT])
            self.assertIn("Sandbox tool failure in t.json step 1 (chromatic_rom_build)", failure["say"])
            self.assertNotIn("call", failure)
            self.assertEqual(script_model.next_step(messages + turn(), [SCRIPT])[0], SCRIPT["steps"][0])

    def test_every_call_in_a_step_must_return_without_error(self):
        pair = {"call": [{"tool": "chromatic_build_report"}, {"tool": "chromatic_present_game"}]}
        script = {**SCRIPT, "steps": [pair, {"say": "Ready."}]}
        messages = turn("Finishing.")
        self.assertIn("missing tool result", script_model.next_step(messages, [script])[0]["say"])
        messages.append({"role": "tool", "content": "Error: no game"})
        self.assertIn("no game", script_model.next_step(messages, [script])[0]["say"])
        messages[-1]["content"] = '{"ok":true}'
        self.assertEqual(script_model.next_step(messages, [script])[0], {"say": "Ready."})

    def test_expected_compiler_failure_allows_cleanup_but_a_refusal_does_not(self):
        cleanup = {"call": [{"tool": "chromatic_script_edit"}]}
        script = {**SCRIPT, "steps": [{**SCRIPT["steps"][0], "expectBuildFailure": True}, cleanup]}
        messages = turn("Building.")
        messages[-1]["content"] = json.dumps({"structuredContent": {"builder": "gb-studio-cli", "success": False}})
        self.assertEqual(script_model.next_step(messages, [script])[0], cleanup)
        for result in ({"error": "blocked"}, {"structuredContent": {"success": True}}):
            messages[-1]["content"] = json.dumps(result)
            self.assertIn("Sandbox tool failure", script_model.next_step(messages, [script])[0]["say"])

    def test_artwork_uses_the_created_project_even_for_concurrent_benchmark_runs(self):
        scripts = script_model.state_files.scripts(script_model.state_files.read())
        for folder in ("/batch/first/game", "/batch/second/game", None):
            messages = turn("Starting.")
            messages[1]["content"] = "Make a tiny game where a paper plane glides."
            messages[-1]["content"] = json.dumps({"structuredContent": {"projectRoot": folder}})
            step, _ = script_model.next_step(messages, scripts)
            if folder:
                self.assertEqual(step["call"][0]["args"]["path"], folder + "/art/demo.py")
            else:
                self.assertIn("missing project folder", step["say"])

    def test_unmatched_words_get_one_plain_reply(self):
        messages = [{"role": "user", "content": [{"type": "text", "text": "hello"}]}]
        self.assertEqual(script_model.next_step(messages, [SCRIPT])[0], {"say": script_model.UNMATCHED})
        self.assertEqual(script_model.next_step([*messages, {"role": "assistant", "content": "x"}], [SCRIPT])[0], {})

    def test_names_fill_strings_at_any_depth(self):
        filled = script_model.fill(SCRIPT["steps"][0], {"GAMES": "/g"})
        self.assertEqual(filled["call"][0]["args"]["outputPath"], "/g/x.gbc")
        self.assertEqual(script_model.fill("{UNKNOWN}", {}), "{UNKNOWN}")

    def test_tools_hermes_has_not_loaded_go_through_its_tool_call_door(self):
        step = {"call": [{"tool": "chromatic_rom_build", "args": {"a": 1}}, {"tool": "clarify", "args": {}}]}
        calls = script_model.tool_calls(step, {"tool_call", "clarify"})
        self.assertEqual(calls[0]["function"]["name"], "tool_call")
        self.assertEqual(
            json.loads(calls[0]["function"]["arguments"]),
            {"calls": [{"name": "chromatic_rom_build", "arguments": {"a": 1}}]},
        )
        self.assertEqual(calls[1]["function"]["name"], "clarify")

    def test_the_server_streams_words_then_tool_calls(self):
        words, calls, finish = self.streamed({"shows": "a state", "saved": True, "scripts": [SCRIPT]})
        self.assertEqual(words, "Repainting.")
        self.assertEqual(calls[0]["function"]["name"], "tool_call")
        self.assertEqual(finish, "tool_calls")

    def test_route_evidence_identifies_the_requested_model_before_the_response_fallback(self):
        state = {"shows": "a state", "saved": True, "scripts": [SCRIPT]}
        with tempfile.TemporaryDirectory() as folder:
            log = Path(folder) / "model.jsonl"
            for model, endpoint in (("script-2", "/benchmark"), ("unlisted-value", "/benchmark"), ("script-2", "")):
                status, body = self.completion(state, model=model, endpoint=endpoint, log=log)
                self.assertEqual(status, 200)
                chunk = json.loads(body.splitlines()[0].removeprefix("data: "))
                self.assertEqual(chunk["model"], "script-2" if model == "script-2" else "script")
            evidence = log.read_text(encoding="utf-8")
            self.assertNotIn("unlisted-value", evidence)
            routes = [json.loads(line) for line in evidence.splitlines()]
            self.assertEqual(
                [(row["named"], row["model"]) for row in routes],
                [(True, "script-2"), (True, None), (False, "script-2")],
            )

    def test_state_files_that_do_not_read_are_the_answer(self):
        words, calls, finish = self.streamed({"saved": True})
        self.assertIn("(The sandbox's state files do not read: ", words)
        self.assertIn("t.json", words)
        self.assertEqual((calls, finish), ([], "stop"))

    def test_a_step_with_a_status_fails_the_completion_with_its_words(self):
        refusal = {"match": SCRIPT["match"], "steps": [{"status": 402, "say": "Out of credits."}]}
        status, body = self.completion({"shows": "a state", "saved": True, "scripts": [refusal]})
        self.assertEqual((status, json.loads(body)["error"]["message"]), (402, "Out of credits."))

    def streamed(self, state: dict) -> tuple[str, list, str]:
        """The completion's words, tool calls and finish."""
        status, body = self.completion(state)
        events = [line[6:] for line in body.splitlines() if line.startswith("data: ")]
        chunks = [json.loads(event) for event in events[:-1]]
        self.assertEqual((status, events[-1]), (200, "[DONE]"))
        words = "".join(chunk["choices"][0]["delta"].get("content", "") for chunk in chunks)
        calls = [call for chunk in chunks for call in chunk["choices"][0]["delta"].get("tool_calls", [])]
        return words, calls, chunks[-1]["choices"][0]["finish_reason"]

    def completion(self, state: dict, *, model=None, endpoint="", log=None) -> tuple[int, str]:
        """One completion of the turn, from a states folder holding ``state``: its HTTP status and body."""
        with tempfile.TemporaryDirectory() as folder:
            (Path(folder) / "t.json").write_text(json.dumps(state), encoding="utf-8")
            script_model.Handler.folder = Path(folder)
            script_model.Handler.names = {"GAMES": "/g"}
            script_model.Handler.log = log
            with mock.patch("socket.getfqdn", side_effect=AssertionError("the scripted model looked its address up")):
                server = script_model.Server(("127.0.0.1", 0), script_model.Handler)
            threading.Thread(target=server.serve_forever, daemon=True).start()
            try:
                body = {"stream": True, "messages": turn(), "tools": [{"function": {"name": "tool_call"}}]}
                if model is not None:
                    body["model"] = model
                request = urllib.request.Request(
                    f"http://127.0.0.1:{server.server_address[1]}{endpoint}/v1/chat/completions",
                    data=json.dumps(body).encode(),
                )
                try:
                    with urllib.request.urlopen(request, timeout=10) as answer:
                        return answer.status, answer.read().decode()
                except urllib.error.HTTPError as refused:
                    with refused:
                        return refused.code, refused.read().decode()
            finally:
                server.shutdown()
                server.server_close()
