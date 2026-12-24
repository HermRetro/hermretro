---
name: hermretro-dev-testing
description: hermretro's tests, checks and CI, and Hermes's install scanner. Use when writing, moving or running tests, reading a CI failure, when python tools/check.py scan does not say safe, or to run the benchmark.
---

# Testing

`python tools/check.py` runs the fast checks; every failure ends with a `FIX:` line. Use
`python tools/check.py plan` to see affected checks and `python tools/check.py affected` to run them.
CI uses that plan for pull requests and dev pushes. The required gate verifies the selected jobs. Mac tests run after the merge.
Read CI with
`gh pr checks <n>` and `gh run view <run> --log-failed`; run a flaky failure again with
`gh run rerun <run> --failed`, never the whole run.

- [references/testing.md](references/testing.md): every check and what it proves, CI tiers, the Hermes names check,
  the clean install and update checks, the benchmark (`python tools/dev bench`), where tests live, adding, moving
  and splitting tests, the rules for tests, looking at the page.
- [references/install-scanner.md](references/install-scanner.md): the Marketplace checks, the rule 9 inventory and how
  to write about a trigger without quoting it.
