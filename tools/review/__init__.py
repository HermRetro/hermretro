"""python tools/dev review VERB --pass N: the bookkeeping of a pull request's review (tools/review/README.md)."""

from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

from . import findings, tier
from . import pr as review_pr

CAP = 3
BASE = "origin/dev"
READING = (
    (
        ("backend/", "__init__.py", "plugin.yaml"),
        ".agents/skills/hermretro-dev-architecture/references/architecture.md",
    ),
    (("page/", "player/"), ".agents/skills/hermretro-dev-page/SKILL.md"),
    (
        ("tests/", "tools/ci/", ".github/"),
        ".agents/skills/hermretro-dev-testing/references/testing.md",
    ),
    (("engine/",), "engine/README.md"),
)


class ReviewError(Exception):
    """A step that cannot run as asked; the message says what to do."""


def git(root: Path, *args: str) -> str:
    done = subprocess.run(["git", *args], cwd=root, capture_output=True, text=True)
    if done.returncode:
        raise ReviewError(f"git {' '.join(args)}: {done.stderr.strip()}")
    return done.stdout


def gh(root: Path, *args: str) -> str:
    try:
        done = subprocess.run(["gh", *args], cwd=root, capture_output=True, text=True)
    except FileNotFoundError:
        raise ReviewError("gh is not installed\nFIX: install the GitHub CLI and sign in (gh auth login)") from None
    if done.returncode:
        raise ReviewError(
            f"gh {' '.join(args)}: {done.stderr.strip()}\nFIX: open the pull request first (gh pr create)"
        )
    return done.stdout


class Review:
    def __init__(self, root: Path):
        self.root = Path(git(root, "rev-parse", "--show-toplevel").strip())
        self.branch = git(self.root, "branch", "--show-current").strip()
        if not self.branch:
            raise ReviewError("not on a branch\nFIX: review from the change's worktree")
        self.slug = self.branch.replace("/", "-")
        self.folder = self.root / "notes" / "reviews" / self.slug

    def pass_folder(self, n: int) -> Path:
        return self.folder / str(n)

    def checkout(self, n: int) -> Path:
        return self.root.parent / f".review-{self.slug}-{n}"

    def load(self, n: int, name: str) -> dict | None:
        path = self.pass_folder(n) / name
        return json.loads(path.read_text(encoding="utf-8")) if path.is_file() else None

    def changed(self, *revisions: str) -> list[tier.Changed]:
        return tier.numstat(git(self.root, "diff", "--numstat", "--find-renames", "-z", *revisions))

    def since(self, old: str, new: str) -> list[tier.Changed]:
        """What the branch changed from old to new, what merges of dev brought in left out. The span is cut at each
        merge of dev into runs of the branch's own work, each compared as a whole (an edit undone within one is no
        change): from where it starts, old or the tree git makes merging that dev into the merge's first parent, to
        where it ends, the next merge's first parent or new."""
        history = git(self.root, "rev-list", "--first-parent", "--reverse", "--parents", f"{old}..{new}")
        steps = [line.split() for line in history.splitlines()]  # each commit, its first parent, the one it merged
        merges = [(parent, others[0]) for _, parent, *others in steps if others and self.descends(BASE, others[0])]
        if not self.descends(new, old) or not merges:
            return self.changed(old, new)
        found: dict[str, tier.Changed] = {}
        start = old
        for end, merging in [*merges, (new, None)]:
            for file in self.changed(start, end):
                found[file.path] = file
            if merging:
                start = self.merged(end, merging)
        # An edit undone within the span: the file is as reviewed, and dev did not change it either.
        bases = [git(self.root, "merge-base", BASE, head).strip() for head in (old, new)]
        return [
            file for file in found.values() if not (self.same(old, new, file.path) and self.same(*bases, file.path))
        ]

    def same(self, one: str, other: str, path: str) -> bool:
        return git(self.root, "ls-tree", one, "--", path) == git(self.root, "ls-tree", other, "--", path)

    def descends(self, commit: str, ancestor: str) -> bool:
        done = subprocess.run(
            ["git", "merge-base", "--is-ancestor", ancestor, commit],
            cwd=self.root,
            capture_output=True,
        )
        return done.returncode == 0

    def merged(self, head: str, onto: str) -> str:
        """A conflict leaves its markers in the files it is in."""
        done = subprocess.run(
            ["git", "merge-tree", "--write-tree", "--no-messages", head, onto],
            cwd=self.root,
            capture_output=True,
            text=True,
        )
        if done.returncode not in (0, 1):  # 1: it conflicts
            raise ReviewError(f"git merge-tree: {done.stderr.strip()}\nFIX: use git 2.38 or newer")
        return done.stdout.split("\n", 1)[0]

    def judged(self, head: str) -> tier.Judged:
        return tier.judge(self.changed(f"{BASE}...{head}"))

    def head(self) -> str:
        return git(self.root, "rev-parse", "HEAD").strip()

    def checked_head(self, *, local_base: str | None = None) -> str:
        if git(self.root, "status", "--porcelain").strip():
            raise ReviewError("the worktree has uncommitted changes\nFIX: commit them, then run this again")
        head = self.head()
        upstream = git(self.root, "rev-parse", "--symbolic-full-name", "@{u}").strip()
        if upstream != f"refs/remotes/origin/{self.branch}":
            raise ReviewError(
                f"unexpected upstream {upstream}\nFIX: check that this branch tracks origin/{self.branch}"
            )
        if git(self.root, "rev-parse", "@{u}").strip() != (local_base or head):
            raise ReviewError("HEAD is not pushed or the upstream moved\nFIX: check the branch and its upstream")
        return head

    def view(self, expected: str) -> dict:
        target = dict(
            headRefName=self.branch, headRefOid=expected, baseRefName="dev", state="OPEN", isCrossRepository=False
        )
        fields = ",".join(["title", "body", *target])
        view = json.loads(gh(self.root, "pr", "view", self.branch, "--json", fields))
        for field, value in target.items():
            if view[field] != value:
                raise ReviewError(
                    f"the live pull request has {field}={view[field]}, expected {value}\nFIX: verify the open PR and fetch origin before continuing"
                )
        return view

    def require_descendant(self, head: str, old: str) -> None:
        if not self.descends(head, old):
            raise ReviewError(
                f"the branch no longer descends from {old}\nFIX: recover that commit on this branch before continuing"
            )

    def recorded(self) -> list[dict]:
        found, n = [], 1
        while (record := self.load(n, "record.json")) is not None:
            found.append({"tier": (self.load(n, "pass.json") or {}).get("tier"), **record})
            n += 1
        return found

    def due(self, head: str) -> tuple[int, str] | None:
        records = self.recorded()
        return tier.after(self.since, records[-1], head) if records else (1, tier.PASS)

    def prepare(self, n: int, over_cap: bool = False) -> str:
        if n < 1 or n > CAP + 1:
            raise ReviewError(f"a pass is numbered 1 to {CAP}, or {CAP + 1} when the owner asked for it")
        if n > CAP and not over_cap:
            raise ReviewError(f"a review stops after pass {CAP}\nFIX: --over-cap, only when the owner asked for it")
        if self.load(n, "pass.json") is not None:
            raise ReviewError(f"pass {n} is prepared already, the reviewer may be reading it\nFIX: take it first")
        decisions = self.folder / "decisions.md"
        if not decisions.is_file():
            raise ReviewError(f"{decisions} is missing\nFIX: write what the owner approved there first")
        last = self.load(n - 1, "record.json") or {}
        base = last.get("deferred_from")
        if base and git(self.root, "rev-parse", "@{u}").strip() == self.head():
            base = None  # The author already pushed the next head.
        head = self.checked_head(local_base=base)
        if "deferred_from" in last:
            self.require_descendant(head, last["recorded_head"])
        judged = self.judged(head)
        if n == 1 and judged.tier == tier.LIGHT:
            self.write_review_section([], head)
            return "Tier light: Markdown and tests alone, so no review. The Review section says so."
        due = self.due(head)
        if due is None:
            raise ReviewError(f"no pass is due: {self.status()}")
        if due[0] != n:
            raise ReviewError(f"the pass due is {due[0]}, not {n}\nFIX: prepare --pass {due[0]}")
        if n == 1:
            scope = "the whole change"
            diff = f"git diff {BASE}...{head}"
            paths = [file.path for file in self.changed(f"{BASE}...{head}")]
        else:
            last = self.load(n - 1, "record.json")
            delta = self.since(last["head"], head)
            paths = [file.path for file in delta]
            if due[1] == tier.TESTS:
                scope = f"the tests changed since pass {n - 1}, alone"
                diff = f"git diff {last['head']}..{head} -- tests/"
                paths = [path for path in paths if tier.is_test(path)]
            else:
                scope = f"what changed since pass {n - 1}, and how it fits the rest of the change"
                diff = f"git diff {last['head']}..{head}"
        purpose = review_pr.purpose(self.view(base or head))
        template = git(self.root, "show", f"{head}:tools/review/brief.md")
        checkout, folder = self.checkout(n), self.pass_folder(n)
        values = {
            "branch": self.branch,
            "head": head,
            "checkout": str(checkout),
            "scope": scope,
            "diff": diff,
            "purpose": purpose,
            "findings": str(folder / "findings.md"),
            "decisions": str(decisions),
            "rules": str(checkout / "tools" / "review" / "rules.md"),
            "reading": self.reading(checkout, head, paths),
            "earlier": self.earlier(n),
        }
        brief = fill(template, values)
        git(self.root, "worktree", "add", "--detach", str(checkout), head)
        try:
            folder.mkdir(parents=True, exist_ok=True)
            (folder / "brief.md").write_text(brief, encoding="utf-8")
            state = {
                "pass": n,
                "head": head,
                "scope": scope,
                "tier": judged.tier,
                "reasons": list(judged.reasons),
            }
            if base:
                state["deferred_from"] = base
            (folder / "pass.json").write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
        except BaseException:
            git(self.root, "worktree", "remove", "--force", str(checkout))
            raise
        why = f" ({'; '.join(judged.reasons)})" if judged.reasons else ""
        return (
            f"Pass {n}, tier {judged.tier}{why}, pinned to {head[:10]} in {checkout}.\n"
            f"  {folder / 'brief.md'}\n"
            "Start the reviewer with delegate_task using the model in hermretro-dev-workflow."
        )

    def reading(self, checkout: Path, head: str, paths: list[str]) -> str:
        lines = [f"- {checkout / 'AGENTS.md'}: how code here is written, and the rules that protect users."]
        for prefixes, page in READING:
            if any(path.startswith(prefixes) for path in paths) and git(self.root, "ls-tree", head, page).strip():
                lines.append(f"- {checkout / page}: how the parts this change touches are built.")
        return "\n".join(lines)

    def earlier(self, n: int) -> str:
        if n == 1:
            return ""
        folders = ", ".join(str(self.pass_folder(k)) for k in range(1, n))
        return f"\nEarlier passes' findings and the answers to them are in {folders}: don't raise again what they settled.\n"

    def take(self, n: int) -> str:
        prepared = self.load(n, "pass.json")
        if prepared is None:
            raise ReviewError(f"pass {n} is not prepared\nFIX: python tools/dev review prepare --pass {n}")
        folder = self.pass_folder(n)
        found, answers = folder / "findings.md", folder / "answers.md"
        if not found.is_file():
            raise ReviewError(f"{found} is missing\nFIX: wait for the reviewer's answer")
        parsed, dropped = findings.parse(found.read_text(encoding="utf-8"))
        if not answers.exists():
            answers.write_text(findings.skeleton(parsed), encoding="utf-8")
        counts = ", ".join(f"{sum(f.label == label for f in parsed)} {label}" for label in findings.ANSWERS)
        if dropped:
            counts += f" ({dropped} Nits past {findings.NITS} dropped)"
        if self.checkout(n).exists():
            git(self.root, "worktree", "remove", "--force", str(self.checkout(n)))
        if not (folder / "taken.json").exists():
            (folder / "taken.json").write_text(json.dumps({"head": self.head()}) + "\n", encoding="utf-8")
        return f"code: {counts}\n  answer them in {answers}"

    def record(self, n: int, model: str, *, local: bool = False) -> str:
        prepared = self.load(n, "pass.json")
        if prepared is None:
            raise ReviewError(f"pass {n} is not prepared\nFIX: python tools/dev review prepare --pass {n}")
        if self.load(n, "record.json") is not None:
            raise ReviewError(f"pass {n} is recorded already")
        folder = self.pass_folder(n)
        answers = folder / "answers.md"
        if not answers.is_file():
            raise ReviewError(f"{answers} is missing\nFIX: python tools/dev review take --pass {n}")
        parsed, _dropped = findings.parse((folder / "findings.md").read_text(encoding="utf-8"))
        outcomes = findings.outcomes(parsed, answers.read_text(encoding="utf-8"))
        # A first attempt whose publishing failed keeps the head it recorded: what came after it is still unanswered.
        pending = folder / "record.pending.json"
        previous = self.recorded()
        if n != len(previous) + 1 or not (taken_state := self.load(n, "taken.json")):
            raise ReviewError(
                "take the next pass before recording it\nFIX: run review status, then take the next prepared pass"
            )
        base = prepared.get("deferred_from", prepared["head"])
        head = self.checked_head(local_base=base if local else None)
        recorded_head = json.loads(pending.read_text())["recorded_head"] if pending.is_file() else head
        taken = taken_state["head"]
        self.require_descendant(taken, prepared["head"])
        self.require_descendant(recorded_head, taken)
        self.require_descendant(head, recorded_head)
        record = {
            "pass": n,
            "tier": prepared["tier"],
            "head": prepared["head"],
            "taken_head": taken,
            "recorded_head": recorded_head,
            "model": model,
            "outcomes": outcomes,
        }
        if local:
            if pending.is_file():
                raise ReviewError(
                    "retry the pending publication without --local\nFIX: run review record again without --local"
                )
            due = tier.after(self.since, record, head)
            if not due or due[0] > CAP:
                raise ReviewError("only an intermediate pass can stay local\nFIX: push and record without --local")
            self.view(base)
            record["deferred_from"] = base
        pending.write_text(json.dumps(record, indent=2) + "\n", encoding="utf-8")
        if not local:
            self.write_review_section([*previous, record], head)
        pending.replace(folder / "record.json")
        if local:
            return self.status()
        return f"Pass {n} recorded. {self.next_step(self.due(self.head()))}"

    def publish(self) -> str:
        """A revert can remove the need for another pass after a local record."""
        records = self.recorded()
        if not records or "deferred_from" not in records[-1]:
            raise ReviewError("no local pass awaits publication\nFIX: run review status to check the next step")
        last = records[-1]
        head = self.checked_head()
        self.require_descendant(head, last["recorded_head"])
        if self.load(last["pass"] + 1, "pass.json") or tier.after(self.since, last, head):
            raise ReviewError(
                "finish the next pass before publishing\nFIX: run review status and complete the indicated pass"
            )
        # No reviewable fix remains. Recheck the author's answers against the original findings.
        answers = self.pass_folder(last["pass"]) / "answers.md"
        original = [findings.Finding(o["label"], o["what"]) for o in last["outcomes"]]
        revised = findings.outcomes(original, answers.read_text(encoding="utf-8"))
        remaining = self.since(last["head"], head)
        for old, new in zip(last["outcomes"], revised, strict=True):
            if tier.fixed(new):
                if not remaining:
                    raise ReviewError(
                        f"reverted fixes still marked fixed or changed\nFIX: revise those answers with reasons in {answers}"
                    )
                if not new["reason"] or new["reason"] == old["reason"]:
                    raise ReviewError(
                        f"partial revert needs confirmation\nFIX: add a fresh reason for each surviving fix in {answers}"
                    )
        last["outcomes"] = revised
        self.write_review_section(records, head)
        del last["deferred_from"]
        path = self.pass_folder(last["pass"]) / "record.json"
        temp = path.with_suffix(".tmp")
        temp.write_text(json.dumps(last, indent=2) + "\n", encoding="utf-8")
        temp.replace(path)
        return self.status()

    @staticmethod
    def next_step(due: tuple[int, str] | None) -> str:
        if due is None:
            return "No other pass is due."
        if due[0] == CAP + 1:
            return (
                f"Another pass is due, but a review stops after pass {CAP}: a pass {CAP + 1} only when the owner asks."
            )
        if due[0] > CAP + 1:
            return f"Another pass is due, past pass {CAP + 1}: the review is over, tell the owner."
        return f"Pass {due[0]} is due: prepare --pass {due[0]}."

    def write_review_section(self, records: list[dict], head: str) -> None:
        body = self.view(head)["body"]
        path = self.folder / "pr-body.md"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(
            review_pr.replace_section(body, "Review", review_pr.review_text(records)),
            encoding="utf-8",
        )
        gh(self.root, "pr", "edit", self.branch, "--body-file", str(path))

    def status(self) -> str:
        head, records = self.head(), self.recorded()
        latest = next((p for n in range(CAP + 1, 0, -1) if (p := self.load(n, "pass.json"))), None)
        tier_name = latest["tier"] if latest else self.judged(head).tier
        if tier_name == tier.LIGHT and not records:
            return "Tier light: no review. prepare --pass 1 writes `Tier light · not reviewed` into the Review section."
        prepared = [
            p for n in range(1, CAP + 2) if (p := self.load(n, "pass.json")) and not self.load(n, "record.json")
        ]
        if records and "deferred_from" in records[-1]:
            self.require_descendant(head, records[-1]["recorded_head"])
            step = self.due(head)
            if prepared:
                return f"Unpublished local review. Pass {prepared[0]['pass']} is prepared."
            return "Unpublished local review. " + (
                self.next_step(step) if step else "Push HEAD and run review publish."
            )
        if prepared:
            return f"Tier {tier_name}. Pass {prepared[0]['pass']} is prepared: take it once the reviewer has answered."
        return f"Tier {tier_name}. {len(records)} pass(es) recorded. {self.next_step(self.due(head))}"


def fill(template: str, values: dict) -> str:
    """From the template alone, so a value's own text stays as it is."""

    def value(match: re.Match) -> str:
        if match.group(1) not in values:
            raise ReviewError(f"the template names {{{{{match.group(1)}}}}}, which prepare doesn't fill")
        return str(values[match.group(1)])

    return re.sub(r"\{\{(\w+)\}\}", value, template)
