// POSIX path containment and validation rules.
import assert from "node:assert/strict";
import test from "node:test";

import { assertSafePlatformPath, isPathWithinRoot } from "../../engine/src/platform.js";

test("a path is within its root only when it resolves inside it", () => {
  for (const inside of ["/games/a", "/games/a/b.gbsproj", "/games/a/./b/../c"]) {
    assert.equal(isPathWithinRoot("/games/a", inside), true, inside);
  }
  for (const outside of ["/games/ab", "/games/a/../b", "/etc/passwd", "../b"]) {
    assert.equal(isPathWithinRoot("/games/a", outside), false, outside);
  }
  assert.equal(isPathWithinRoot("relative/root", "relative/root/x"), false, "a relative root contains nothing");
});

test("paths with NUL characters or non-string values are refused", () => {
  assert.doesNotThrow(() => assertSafePlatformPath("odd:name?"));
  assert.throws(() => assertSafePlatformPath("a\0b"), TypeError);
  assert.throws(() => assertSafePlatformPath(null), TypeError);
});
