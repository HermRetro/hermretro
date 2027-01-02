# Reviewing a change

Each review pass has one read-only reviewer. The reviewer follows [brief.md](brief.md) and checks the
change against [rules.md](rules.md). The author answers every finding. The maintainer decides what merges.

## Tiers

A change's tier comes from the paths it changes, against `origin/dev` (a moved file by both its names):

- **Light**: Markdown and tests alone. No review. Markdown an agent acts on is not light: the plugin's
  `skills/` and `profile/`, the development skills in `.agents/`, `AGENTS.md`, and this folder.
- **Sensitive**: a path where a missed bug costs a user most, or more than 1000 changed lines (lockfiles and
  generated files not counted, a file git finds moved by its edits alone). Sensitive comes first: a change with one
  sensitive path is sensitive whatever else it holds.
  - the broker and its handshake: `backend/broker/`, the protocol and the runtime folder in
    `backend/system/paths.py`, the code fingerprint in `backend/system/fingerprint.py`, the Node that starts the
    broker in `backend/system/node_discovery.py`;
  - the prepared engine copy, setup, removal and the factory reset: `backend/setup/`, `backend/toolchain/`,
    `backend/system/engine_check.py`;
  - the hardware approvals: `backend/hermes/hooks.py`;
  - the player's loopback server: `backend/player/server.py`;
  - engine downloads and contracts in `backend/system/official_engines.py` and `backend/system/gb-contract/`
  - package validation in `backend/system/extensions/` and worker isolation in `player/portable/` and `sdk/runtime/`
  - the plugin's entry point and manifest: `__init__.py`, `plugin.yaml`;
  - CI and the update and install checks: `.github/workflows/`, `.github/actions/`, `tools/ci/`, `tests/integration/`.
- **Standard**: everything else.

## Passes

1. **Pass 1** reads the whole change, pinned to its pushed head, in a checkout of that head: the author's
   worktree is free meanwhile.
2. The author answers every finding (below) and commits the fixes.
3. **Another pass** runs only when an Important finding was fixed, or commits came after the pass that no
   answer accounts for. It reads what changed since the last pass, and how it fits the rest of the change;
   commits of tests alone get a pass that reads the tests alone, and commits of Markdown nothing acts on
   (as for Light) none. A fixed Nit or a changed Question needs none. What a merge from `dev` brings in is not
   the change's; a generated file counts as what it is built from.
4. **Three passes at most.** A fourth runs only when the maintainer asks for it.

Each pass's brief, findings and answers stay out of the repository, in `notes/reviews/<branch>/<pass>/`,
with what was approved in `notes/reviews/<branch>/decisions.md`. The pull request's Review section says
each pass's tier, model and outcome in a line.

`python tools/dev review` does the bookkeeping, from the change's worktree once its pull request is open and
pushed. `prepare --pass <n>` determines the tier, pins the checkout and writes the brief. Once the reviewer
writes the findings, `take --pass <n>` removes the checkout and starts `answers.md`.
`record --pass <n> --model <model>` refuses unanswered findings, writes the Review section and says whether
another pass is due. Run `status` to see where the review stands.

### Optional local passes

To avoid restarting CI between fixes, leave the first pass on the pushed PR and commit each pass's
fixes after `take`. Use `record --pass <n> --model <model> --local` only when another pass is due
within the three-pass limit. This saves the answers locally, leaves the PR unchanged and delays CI
feedback. Prepare the next pass as usual. It reads the committed local changes in its own checkout.
Keep the branch tracking its namesake on origin and keep the unpublished commits and review notes.

After checking the final fixes, push once and record without `--local`. Publication checks the live PR
branch and commit, then writes all passes together. If a revert removes the need for the next pass,
revise the affected answers in `answers.md` with a reason for each reverted fix. If some edits survive, add a fresh
reason to each retained `fixed` or `changed` answer to confirm it still applies. Push and run
`python tools/dev review publish`. Check `status` and verify CI on the final pushed commit.

## Findings and answers

A reviewer writes each finding as a heading, most important first, its evidence beneath it:

```
## Important: <path>:<line> <what is wrong>
## Nit: <path>:<line> <what would be better>
## Pre-existing: <path>:<line> <what is wrong>
## Question: <path>:<line> <a choice to justify>
## Out of scope: <path>:<line> <what>
```

or `No findings.` alone. Every finding gets one answer, checked against the code first:

| Finding | Answer |
|---|---|
| Important | `fixed`, or `wrong` or `intentional` and why |
| Nit (three at most) | `fixed`, or `declined` and why |
| Question | `changed`, or `kept` and why |
| Pre-existing, Out of scope | `noted`: for the maintainer after the merge, never fixed in this change |

A finding that would change what was approved is written under Out of scope and noted: the author carries it
into the merge report for the maintainer. A finding whose fix would weaken a test or a check is not fixed: the
author answers it `intentional` or `wrong` with why, and tells the maintainer. A finding seen before gets a
proposal for a rule here, a lint or a test that keeps it from coming back.
