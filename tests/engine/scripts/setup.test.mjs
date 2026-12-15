import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { runSetup } from "../../../engine/scripts/setup.mjs";

for (const command of [["plan"], ["apply", "--yes"]]) {
  test(`${command[0]} of the runtime alone is a usage error`, async () => {
    await assert.rejects(
      runSetup([...command, "--root", path.join(tmpdir(), "hermretro-setup"), "--components", "runtime"]),
      { code: "SETUP_USAGE", exitCode: 2, message: /the runtime needs no setup/ },
    );
  });
}

test("doctor accepts --components desktop while plan, apply and --dry-run reject it", async () => {
  const root = path.join(tmpdir(), "hermretro-setup-desktop-doctor");
  const report = await runSetup(["doctor", "--root", root, "--components", "desktop", "--json"], { environment: {} });
  assert.equal(report.mode, "detect");
  assert.deepEqual(report.requestedTasks, ["desktop"]);
  const desktop = report.components.find((entry) => entry.id === "desktop");
  assert.equal(desktop?.status, "missing");
  assert.match(desktop?.nextSteps?.[0] ?? "", /not installed by setup/);

  for (const args of [
    ["plan", "--components", "desktop"],
    ["apply", "--yes", "--components", "desktop"],
    ["doctor", "--dry-run", "--components", "desktop"],
  ]) {
    await assert.rejects(
      runSetup([...args, "--root", root]),
      { code: "SETUP_USAGE", exitCode: 2, message: /only supported by doctor/ },
    );
  }
});
