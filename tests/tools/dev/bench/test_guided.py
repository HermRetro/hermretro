import io
import json
import os
import shutil
import subprocess
import sys
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest import mock

TOP = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(TOP / "tools" / "dev"))

import bench
from bench import guided
from tests.tools.dev.bench.test_bench import SESSION, Fixture
from tests.tools.dev.bench.test_run import cli
from tests.tools.dev.bench.test_usage import line

IDEA = [
    {"at": 1000.0, "type": "session", "stored": SESSION, "model": "opus", "reasoning": "medium"},
    {"at": 1000.0, "type": "sent", "name": "idea"},
    {"at": 1040.0, "type": "card", "name": "brief", "during": True},
    {"at": 1045.0, "type": "turn"},
]
STYLE = [
    {"at": 1100.0, "type": "sent", "name": "brief"},
    {"at": 1300.0, "type": "card", "name": "style", "during": True},
    {"at": 1360.0, "type": "sent", "name": "style", "during": True},
]

GATEWAY = """
import { appendFileSync } from 'node:fs'
const events = [
  ['message.start', {}],
  ['tool.start', { tool_id: 'first', name: 'chromatic_present_game' }],
  ['tool.complete', { tool_id: 'first', result: '{"ok":false}' }],
  ['tool.start', { tool_id: 'status', name: 'chromatic_web_preview', args: { action: 'status' } }],
  ['tool.complete', { tool_id: 'status', result: { ok: true } }],
  // presentation events
]
const plan = {
  continuous: true, questions: ['Which hill?', 'Which season?'], review: 1,
  choices: [[{ name: 'Long' }, { name: 'Steep', recommended: true }], [{ name: 'Summer' }]]
}
globalThis.WebSocket = class extends EventTarget {
  constructor() {
    super()
    setTimeout(() => this.dispatchEvent(new Event('open')))
  }
  send(text) {
    const { id, method, params } = JSON.parse(text)
    if (params.action === 'answer') appendFileSync(process.argv[4], JSON.stringify({ type: 'saved', ...params }) + '\\n')
    const answer = { ok: true, plan, session_id: 'runtime', stored_session_id: 'stored', status: 'queued' }
    const say = message => setTimeout(() => this.onmessage({ data: JSON.stringify(message) }))
    say({ id, result: answer })
    if (method === 'session.steer') setTimeout(() => this.onclose(), 20)
    if (method !== 'prompt.submit') return
    for (const [type, payload] of events) say({ params: { type, payload, session_id: 'runtime' } })
  }
}
"""


class GuidedTest(Fixture):
    def setUp(self):
        super().setUp()
        self.folder = self.home.parent / "run"
        self.folder.mkdir()

    def record(self, *events):
        text = "".join(json.dumps(event) + "\n" for event in events)
        (self.folder / "events.jsonl").write_text(text, encoding="utf-8")

    def test_a_wait_runs_from_an_answer_to_the_next_card(self):
        done = {"at": 1500.0, "type": "done", "delivered": True}
        rows = guided.waits([*IDEA, *STYLE, done])
        self.assertEqual(
            [(row.card, row.began, row.shown, row.ended) for row in rows],
            [
                ("brief", 1000.0, 1040.0, 1100.0),
                ("style", 1100.0, 1300.0, 1360.0),
                (guided.FINISHED, 1360.0, 1500.0, 1500.0),
            ],
        )

    def test_asking_the_agent_to_continue_keeps_the_user_waiting_for_the_same_card(self):
        nudge = {"at": 1200.0, "type": "sent", "name": "continue"}
        rows = guided.waits([*IDEA, STYLE[0], nudge, STYLE[1], {"at": 1310.0, "type": "done"}])
        self.assertEqual([(row.card, row.shown - row.began) for row in rows], [("brief", 40.0), ("style", 200.0)])

    def test_the_report_counts_work_done_while_a_card_is_open_with_that_card(self):
        self.session()
        self.record(*IDEA, *STYLE, {"at": 1500.0, "type": "done", "delivered": True})
        calls = [(1030, 1, 10_000, 1000, 9000), (1200, 2, 30_000, 2000, 20_000), (1350, 3, 50_000, 4000, 20_000)]
        calls.append((1400, 4, 70_000, 8000, 5000))
        lines = [line(at, SESSION, number, size, out, read=0, write=write) for at, number, size, out, write in calls]
        (self.home / "logs" / "agent.log").write_text("\n".join(lines), encoding="utf-8")
        heading, milestones, _titles, *rows = guided.report(self.home, self.folder).splitlines()
        self.assertEqual(milestones, "first decision 0m40s")
        self.assertEqual(heading, f"{SESSION}: opus, medium reasoning, delivered, 8m20s in all")
        self.assertEqual(
            [row.split() for row in rows],
            [
                ["brief", "0m40s", "1", "1k", "10k", "9k", "10,000", "0"],
                ["style", "3m20s", "2", "6k", "40k", "40k", "80,000", "0"],
                ["finished", "game", "2m20s", "1", "8k", "70k", "5k", "70,000", "0"],
                ["total", "6m20s", "4", "15k", "40k", "54k", "160,000", "0"],
            ],
        )

    def test_the_post_delivery_edit_has_its_own_wait_and_tokens(self):
        self.session()
        self.record(
            *IDEA,
            STYLE[0],
            {"at": 1190, "type": "playable"},
            {"at": 1230, "type": "delivery", "editing": False},
            {"at": 1235, "type": "sent", "name": "edit"},
            {"at": 1240, "type": "card", "name": "proposal"},
            {"at": 1250, "type": "sent", "name": "proposal"},
            {"at": 1260, "type": "delivery", "editing": True},
            {"at": 1260, "type": "done", "delivered": True},
        )
        (self.home / "logs" / "agent.log").write_text(
            line(1253, SESSION, 1, 13000, 500, read=7000, write=0), encoding="utf-8"
        )
        report = guided.report(self.home, self.folder)
        self.assertIn("first playable 3m10s", report)
        rows = [line.split() for line in report.splitlines() if line.startswith(("finished", "proposal"))]
        self.assertEqual(rows[0][:3], ["finished", "game", "2m10s"])
        self.assertEqual(rows[1][:2], ["proposal", "0m05s"])
        self.assertEqual(rows[2][:3], ["finished", "edit", "0m10s"])
        self.assertEqual(rows[2][-2:], ["13,000", "7,000"])

    def test_a_saved_run_keeps_its_numbers_and_names_what_the_log_lacks(self):
        self.session()
        self.session("helper", parent=SESSION, config={"_delegate_from": SESSION})
        self.session("later", started=1600.0, parent=SESSION, config={"_delegate_from": SESSION})
        self.record(*IDEA, *STYLE, {"at": 1500.0, "type": "done", "delivered": True})
        calls = [(1030, SESSION, 1), (1200, "helper", 1), (1400, SESSION, 3), (1600, SESSION, 4)]
        lines = [line(at, session, number, 10_000, 1000, read=0, write=0) for at, session, number in calls]
        (self.home / "logs" / "agent.log").write_text("\n".join(lines), encoding="utf-8")
        *_, total, gap = guided.report(self.home, self.folder).splitlines()
        self.assertEqual(total.split()[2:4], ["3", "3k"])
        self.assertEqual(gap, f"{SESSION}: agent.log misses its call #2, so its numbers are too low")

    def test_a_run_whose_chat_was_deleted_says_so_and_counts_what_the_log_kept(self):
        self.record(*IDEA, {"at": 1500.0, "type": "done", "delivered": True})
        kept = line(1030, SESSION, 1, 10_000, 1000, read=0, write=0)
        (self.home / "logs" / "agent.log").write_text(kept, encoding="utf-8")
        *_, total, gap = guided.report(self.home, self.folder).splitlines()
        self.assertEqual(total.split()[2:4], ["1", "1k"])
        self.assertEqual(gap, f"{SESSION}: its chat was deleted, so its numbers may be too low")

    @unittest.skipUnless(shutil.which("node"), "needs Node")
    def test_a_card_sent_through_tool_call_is_seen_while_the_agent_works(self):
        self.check_card("""
  ['tool.start', { tool_id: 'next', name: 'chromatic_web_preview' }],
  ['tool.complete', { tool_id: 'next', result: { ok: true } }],
  ['tool.start', { tool_id: 'a', name: 'tool_call', args: { calls: [{ name: 'chromatic_plan_ask' }] } }],
  ['tool.complete', { tool_id: 'a', name: 'tool_call' }],
""")

    @unittest.skipUnless(shutil.which("node"), "needs Node")
    def test_first_automatic_playable_answers_during_the_turn(self):
        automatic = """
  ['tool.start', { tool_id: 'step', name: 'chromatic_emulator_step' }],
  ['tool.complete', { tool_id: 'step', result: JSON.stringify({ _multimodal: true,
    text_summary: '{"guidedPlaytest":true}' }) }],
"""
        self.check_card(automatic)

    def check_card(self, events):
        gateway = self.folder / "gateway.mjs"
        gateway.write_text(GATEWAY.replace("// presentation events", events), encoding="utf-8")
        hermes = self.folder / "hermes"
        hermes.write_text('#!/bin/sh\necho \'{"url": "ws://studio", "protocols": []}\'\n', encoding="utf-8")
        hermes.chmod(0o755)
        prompt, log = self.folder / "prompt.txt", self.folder / "events.jsonl"
        prompt.write_text("Make a game.", encoding="utf-8")
        subprocess.run(
            ["node", "--import", gateway.as_uri(), guided.DRIVER, "studio", prompt, log, "0", self.folder],
            env={**os.environ, "PATH": f"{self.folder}{os.pathsep}{os.environ['PATH']}"},
            check=False,
            timeout=30,
        )
        events = guided.events(self.folder)
        card = next(event for event in events if event["type"] == "card")
        self.assertEqual((card["name"], card["during"]), ("questions", True))
        self.assertEqual([e["type"] for e in events].count("playable"), 1)
        saved, reply = events[-3:-1]
        self.assertEqual((saved["type"], saved["review"], saved["answers"]), ("saved", 1, [1, 0]))
        self.assertEqual(reply["text"], "Which hill?\nSteep\n\nWhich season?\nSummer")

    def test_a_run_cut_off_before_its_prompt_says_so(self):
        self.session()
        for ending in ([], [{"at": 1001.0, "type": "done", "error": "lost the gateway"}]):
            self.record(IDEA[0], *ending)
            with self.assertRaisesRegex(bench.BenchError, "ended before its prompt was sent"):
                guided.report(self.home, self.folder)

    def test_a_folder_of_another_kind_or_without_a_chat_is_refused(self):
        with self.assertRaisesRegex(bench.BenchError, "not a Guided run"):
            guided.report(self.home, self.folder)
        self.record({"at": 1000.0, "type": "done", "error": "no gateway"})
        with self.assertRaisesRegex(bench.BenchError, "started no chat"):
            guided.report(self.home, self.folder)

    def test_the_command_makes_the_asked_game_only_once_the_studio_is_ready(self):
        prompt = self.folder / "mine.txt"
        prompt.write_text("Make a game.", encoding="utf-8")
        for arguments, expected in ((["bolt"], "2-bolt.txt"), (["--prompt", str(prompt)], "mine.txt")):
            order = mock.Mock()
            with (
                mock.patch.object(cli, "ready_studio", order.ready),
                mock.patch.object(bench, "no_pictures"),
                mock.patch.object(guided, "run", order.run),
                mock.patch.object(guided, "report", return_value="the report"),
                redirect_stdout(io.StringIO()) as output,
            ):
                self.assertEqual(
                    cli.main(["bench", "guided", *arguments, "--think", "5", "--edit", "Change the goal."]), 0
                )
            self.assertEqual([entry[0] for entry in order.mock_calls[:2]], ["ready", "run"])
            self.assertEqual(order.run.call_args.args[0].name, expected)
            self.assertEqual(order.run.call_args.args[-1], 5)
            self.assertEqual(order.run.call_args.kwargs["edit"], "Change the goal.")
            self.assertEqual(output.getvalue(), "the report\n")


if __name__ == "__main__":
    unittest.main()
