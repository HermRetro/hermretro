import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { gzipSync } from "node:zlib";

import {
  COMPILER_DOWNLOADS,
  COMPILER_FILES,
  NODE_RELEASES,
  getCompilerDownloads,
  getCompilerFiles,
  getNodeReleases,
} from "../../../engine/scripts/dependency-catalog.mjs";
import { applySetup } from "../../../engine/scripts/setup.mjs";
import {
  extractArchive,
  inspectTarArchive,
  runSetupCommand,
  writeSetupJson,
} from "../../../engine/scripts/setup-io.mjs";

function tarBlock(name, content, mode = 0o644) {
  const data = Buffer.from(content);
  const header = Buffer.alloc(512);
  header.write(name, 0, 100, "utf8");
  header.write(mode.toString(8).padStart(7, "0") + "\0", 100, 8, "ascii");
  header.write("0000000\0", 108, 8, "ascii");
  header.write("0000000\0", 116, 8, "ascii");
  header.write(data.length.toString(8).padStart(11, "0") + "\0", 124, 12, "ascii");
  header.write("00000000000\0", 136, 12, "ascii");
  header.fill(0x20, 148, 156);
  header[156] = 0x30; // regular file
  header.write("ustar\0", 257, 6, "ascii");
  header.write("00", 263, 2, "ascii");
  let checksum = 0;
  for (let i = 0; i < 512; i += 1) checksum += header[i];
  header.write(checksum.toString(8).padStart(6, "0") + "\0 ", 148, 8, "ascii");
  const padding = data.length % 512 ? Buffer.alloc(512 - (data.length % 512)) : Buffer.alloc(0);
  return Buffer.concat([header, data, padding]);
}

function makeTarGz(files) {
  const blocks = Object.entries(files).map(([name, content]) => tarBlock(name, content));
  blocks.push(Buffer.alloc(1024));
  return gzipSync(Buffer.concat(blocks));
}

test("extractArchive inspects and extracts gzip TAR in two streaming passes with exact SHA-256", async (t) => {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "setup-tar-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  const archive = path.join(root, "bundle.tar.gz");
  const tarBytes = makeTarGz({ "pkg/hello.txt": "hello world\n", "pkg/sub/data.bin": "0123456789" });
  await writeFile(archive, tarBytes);
  const expectedSha = createHash("sha256").update(tarBytes).digest("hex");

  const inspected = await inspectTarArchive(archive);
  assert.equal(inspected.entries, 2);
  assert.equal(inspected.extractedBytes, 22);

  const destination = path.join(root, "extracted");
  const extracted = await extractArchive(archive, destination, { setupRoot: root });
  assert.equal(extracted.archiveSha256, expectedSha);
  assert.equal(extracted.entries, 2);
  assert.equal(await readFile(path.join(destination, "pkg/hello.txt"), "utf8"), "hello world\n");
  assert.equal(await readFile(path.join(destination, "pkg/sub/data.bin"), "utf8"), "0123456789");
});

test("runSetupCommand tail capture keeps exact final bytes across many chunks", async (t) => {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "setup-tail-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  const script = 'for (let i = 0; i < 200; i++) process.stdout.write(String(i).padStart(4, "0") + "\\n");';
  const result = await runSetupCommand(process.execPath, ["-e", script], {
    cwd: root,
    maxOutputBytes: 25,
  });
  assert.equal(result.outputTruncated, true);
  assert.equal(result.stdout, "0195\n0196\n0197\n0198\n0199\n");

  const written = await writeSetupJson(root, path.join(root, "record.json"), { ok: true, n: 42 });
  const raw = await readFile(written.path);
  assert.equal(written.sha256, createHash("sha256").update(raw).digest("hex"));
});

test("dependency-catalog lazy proxies and getters agree and remain read-only", () => {
  assert.equal(NODE_RELEASES["linux-x64"].sha256, getNodeReleases()["linux-x64"].sha256);
  assert.deepEqual(Object.keys(NODE_RELEASES).sort(), Object.keys(getNodeReleases()).sort());
  assert.equal(COMPILER_FILES["out/cli/gb-studio-cli.js"], getCompilerFiles()["out/cli/gb-studio-cli.js"]);
  assert.equal(Array.isArray(COMPILER_DOWNLOADS), true);
  assert.equal(COMPILER_DOWNLOADS.length, getCompilerDownloads().length);
  assert.equal(COMPILER_DOWNLOADS.find((item) => item.archive === "binjgb.wasm")?.archive, "binjgb.wasm");
  assert.throws(() => {
    NODE_RELEASES["linux-x64"] = null;
  }, TypeError);
});

test("applySetup shares its locked baseline detection sweep when components are already ready", async (t) => {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "setup-reuse-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  let detectCalls = 0;
  const result = await applySetup({
    root,
    yes: true,
    components: ["build", "emulator"],
    detect: async () => {
      detectCalls += 1;
      return {
        roots: { setupRoot: root },
        components: ["node", "runtime", "cli", "gbdk", "python", "pyboy", "pillow", "uv"].map((id) => ({
          id,
          status: "ready",
        })),
      };
    },
    probe: async () => ({ probesPassed: true, probeResults: [] }),
    installComponent: async () => assert.fail("should not install ready components"),
  });
  assert.equal(result.status, "complete");
  // 1 call in planSetup + 1 shared locked baseline sweep (instead of 6 sweeps).
  assert.equal(detectCalls, 2);
});
