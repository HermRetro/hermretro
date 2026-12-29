import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { parse } from "acorn";

const root = fileURLToPath(new URL("./", import.meta.url));

function imports(file) {
  const code = readFileSync(path.join(root, file), "utf8");
  const { body } = parse(code, { ecmaVersion: "latest", sourceType: "module" });
  return body.filter((node) => node.type === "ImportDeclaration").map((node) => node.source.value);
}

// CG2 and CG3 run all c-v3-*.test.mjs entry points. A new test below v3/ is
// otherwise invisible to both acceptance and the skipped-test counts.
test("each V3 cartridge test module belongs to exactly one compiler group", () => {
  const groups = new Map();
  for (const group of readdirSync(root).filter((name) => /^c-v3-.*\.test\.mjs$/.test(name))) {
    for (const source of imports(group)) {
      const name = path.normalize(source);
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name).push(group);
    }
  }
  const suites = readdirSync(path.join(root, "v3"), { recursive: true })
    .filter((file) => file.endsWith(".mjs"))
    .map((file) => path.join("v3", file))
    .filter((file) => imports(file).includes("node:test"));
  assert.ok(suites.length, "expected V3 cartridge tests");
  for (const file of suites) {
    const owners = groups.get(file) ?? [];
    assert.equal(owners.length, 1, `${file} is included by ${owners.join(", ") || "no group"}`);
  }
});
