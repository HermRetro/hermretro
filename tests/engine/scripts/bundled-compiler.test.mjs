import assert from "node:assert/strict";
import { cp, mkdir, mkdtemp, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { bundledCompiler, GBDK_RELEASES, SOURCE_RELEASES } from "../../../engine/scripts/dependency-catalog.mjs";
import { downloadArchive } from "../../../engine/scripts/setup-download.mjs";
import { installComponent } from "../../../engine/scripts/setup-components.mjs";
import { runSetup } from "../../../engine/scripts/setup.mjs";
import { prepareDirectPlayer } from "../../../engine/src/build/direct-player.js";

const engine = fileURLToPath(new URL("../../../engine", import.meta.url));
const host = process.platform + "-" + process.arch;

async function folder(t) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "compiler-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

test("plans select the bundled compiler on Linux and macOS and preserve standalone source builds", async (t) => {
  const root = await folder(t);
  const args = ["plan", "--components", "build", "--root", root];
  const detect = async () => ({ roots: {}, components: [{ id: "cli", status: "ready" }] });
  for (const target of ["linux-x64", "linux-arm64", "darwin-arm64"]) {
    const [platform, arch] = target.split("-");
    const plan = async (...flags) =>
      (await runSetup([...args, ...flags], { detect, platform, arch })).components.find((item) => item.id === "cli");
    const normal = await plan();
    assert.equal(normal.action, "reuse-after-check");
    assert.equal(normal.sources.length, 6);
    assert.equal(
      normal.sources.reduce((sum, pin) => sum + pin.bytes, 0),
      1731381,
    );
    assert.equal(normal.sources[0].archive, "binjgb.wasm");
    const explicit = await plan("--build-from-source");
    assert.equal(explicit.action, "rebuild-from-source");
    assert.deepEqual(explicit.sources, Object.values(SOURCE_RELEASES));
  }
  const intel = await runSetup(args, { detect, platform: "darwin", arch: "x64" });
  assert.equal(intel.supported, false);
  assert.equal(intel.canApply, false);
  await assert.rejects(runSetup(["doctor", "--build-from-source"]), { code: "SETUP_USAGE" });
});

async function staging(t) {
  const setupRoot = await folder(t);
  const stageRoot = path.join(setupRoot, "stage");
  await mkdir(stageRoot);
  return {
    setupRoot,
    stageRoot,
    packageRoot: engine,
    toolchainRoot: path.join(setupRoot, "toolchain"),
    nodeExecutable: process.execPath,
    io: {},
  };
}

test(
  "the staged compiler runs offline and matches the direct player's reviewed files",
  { skip: !process.env.HERMRETRO_TEST_PLAYER_ROOT },
  async (t) => {
    const context = await staging(t);
    const receipt = JSON.parse(await readFile(path.join(process.env.HERMRETRO_TEST_PLAYER_ROOT, "receipts/cli.json")));
    assert.equal(receipt.provenance?.type, "source-package");
    await mkdir(path.join(context.setupRoot, "downloads"));
    for (const pin of bundledCompiler(host).downloads) {
      const rel = path.join("downloads", pin.sha256 + "-" + pin.archive);
      await cp(path.join(process.env.HERMRETRO_TEST_PLAYER_ROOT, rel), path.join(context.setupRoot, rel));
    }
    context.io.downloadArchive = (pin, ctx) =>
      downloadArchive(pin, ctx, { fetchImpl: () => assert.fail("Offline cache miss") });
    const header = path.join(context.toolchainRoot, ".local/gbdk/include/gbdk");
    await mkdir(header, { recursive: true });
    await writeFile(path.join(header, "version.h"), "#define __GBDK_VERSION 450\n");
    const { preparedPath, provenance, version } = await installComponent("cli", context);
    assert.equal(provenance.type, "source-package");

    assert.equal(version, "4.3.2");
    const text = (file) => readFile(path.join(preparedPath, file), "utf8");
    assert.match(await text("NOTICES.txt"), /rgbquant 1.1.2/);
    assert.match(await text("LICENSE"), /Chris Maltby/);
    assert.match(await text("appData/engine/gbvm/LICENSE"), /Toxa/);
    assert.match(await text("buildTools/" + host + "/gbdk/include/gbdk/version.h"), /450/);
    for (const name of ["ui/frame.png", "ui/cursor.png", "sgb/border.png", "fonts/gbs-mono.png", "emotes/anger.png"]) {
      const png = await readFile(path.join(preparedPath, "appData/templates/gbhtml/assets", name));
      assert.equal(png.toString("ascii", 1, 4), "PNG");
    }
    const build = JSON.parse(await text("BUILD.json"));
    assert.deepEqual(
      build.archives.map((source) => source.sha256),
      Object.values(SOURCE_RELEASES).map((pin) => pin.sha256),
    );
    const lock = JSON.parse(await text("buildTools/dependencies.lock"));
    for (const [target, release] of Object.entries(GBDK_RELEASES)) {
      if (!bundledCompiler(target)) continue;
      assert.equal(lock.gbdk[target], release.sha256);
      assert.ok((await text("buildTools/" + target + "/tools_version")).trim());
    }
    const vendor = path.join(context.toolchainRoot, ".local/vendor");
    await mkdir(vendor);
    await rename(preparedPath, path.join(vendor, "gb-studio"));
    const root = path.join(engine, "examples/starter");
    const player = await prepareDirectPlayer(
      { root },
      path.join(root, "project.gbsproj"),
      "build/game.gbc",
      context.toolchainRoot,
    );
    assert.equal(player?.compiler.profileId, "gb-studio-4.3.2-source");
    const installed = path.join(vendor, "gb-studio");
    const { ensurePlayerRuntime, verifyCompilerDownloads } = await import("../../../engine/scripts/setup-package.mjs");
    await verifyCompilerDownloads(installed);
    const app = path.join(context.toolchainRoot, ".local/apps/GB Studio.app/Contents/Resources/app");
    const executable = path.join(app, "out/cli/gb-studio-cli.js");
    // An existing app without Binjgb can use just the verified player cache.
    const runtime = bundledCompiler(host).downloads.find((pin) => pin.archive === "binjgb.wasm");
    const lookup = t.mock.fn(context.io.downloadArchive);
    await ensurePlayerRuntime(executable, context, lookup);
    assert.equal(lookup.mock.callCount(), 1);
    assert.deepEqual(lookup.mock.calls[0].arguments, [runtime, context, { maximumBytes: runtime.bytes }]);
    const cache = path.join(context.setupRoot, "downloads", runtime.sha256 + "-" + runtime.archive);
    await mkdir(path.dirname(path.join(app, runtime.path)), { recursive: true });
    await rename(cache, path.join(app, runtime.path));
    await ensurePlayerRuntime(executable, context, lookup);
    assert.equal(lookup.mock.callCount(), 1);
    await assert.rejects(readFile(cache), { code: "ENOENT" });
    await writeFile(path.join(installed, "out/cli/hash-wasm.cjs"), "broken");
    await assert.rejects(verifyCompilerDownloads(installed), { code: "CHECKSUM_MISMATCH" });
    assert.equal(
      await prepareDirectPlayer({ root }, path.join(root, "project.gbsproj"), "build/game.gbc", context.toolchainRoot),
      null,
    );
  },
);

test("all packaged source inputs match the manifest and contain no embedded wasm", async () => {
  const { getCompilerFiles } = await import("../../../engine/scripts/dependency-catalog.mjs");
  const { createHash } = await import("node:crypto");
  for (const [name, sha] of Object.entries(getCompilerFiles())) {
    const data = await readFile(
      path.join(engine, "third-party/gb-studio/4.3.2/source", name.replace(/^node_modules\//u, "shims/")),
    );
    assert.equal(createHash("sha256").update(data).digest("hex"), sha, name);
    if (name.endsWith(".js")) assert.equal(data.includes("AGFzbQ"), false, name);
  }
});

test("a wrong digest stops setup without a source fallback", async (t) => {
  const context = await staging(t);
  context.io.downloadArchive = async (pin) => {
    const file = path.join(context.setupRoot, pin.archive);
    await writeFile(file, Buffer.alloc(pin.bytes));
    return { path: file };
  };
  await assert.rejects(installComponent("cli", context), { code: "CHECKSUM_MISMATCH" });
});
