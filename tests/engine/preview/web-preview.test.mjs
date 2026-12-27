import { rom as testRom } from "../test-rom.mjs";
import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { writeFile, cp, mkdir, mkdtemp, readFile, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import * as acorn from "acorn";

import { WebPreviewService } from "../../../engine/src/preview/web-preview.js";
import { PreviewRecordingBroker } from "../../../engine/src/preview/web-preview-recording.js";
import { captureSaveState, serializeSaveState } from "../../../engine/src/web-annotations/save-state.js";
import { copyStarter } from "../support.mjs";
import { gamePlayer } from "../web-annotations/player-emulator.mjs";
import { playerWindow } from "../web-annotations/player-browser.mjs";

const REPO = new URL("../../../", import.meta.url);
const ROM = "rom/hello-color.gbc";

/** A game's web export: the player hermretro ships for its demo, with synthetic cartridge and runtime bytes. */
async function webExport(t) {
  const folder = await mkdtemp(path.join(tmpdir(), "hermretro-engine-preview-"));
  t.after(() => rm(folder, { recursive: true, force: true }));
  await cp(new URL("player/web", REPO), folder, { recursive: true });
  await mkdir(path.join(folder, "rom"));
  await writeFile(path.join(folder, ROM), testRom());
  await writeFile(path.join(folder, "js/binjgb.wasm"), Buffer.from("0061736d01000000", "hex"));
  return folder;
}

const SCRIPTS = fileURLToPath(new URL("engine/src/web-annotations/", REPO));

/** What a preview of the game `rom` in `project` is opened with to put the player in its page. */
function annotations(rom, project) {
  return {
    deviceAssetsRoot: fileURLToPath(new URL("player/skins/", REPO)),
    romPath: ROM,
    romSha256: createHash("sha256").update(rom).digest("hex"),
    romSizeBytes: rom.length,
    sourceRevision: "a".repeat(64),
    projectRoot: path.dirname(project),
  };
}

function imports(source) {
  const found = [];
  for (const node of acorn.parse(source, { ecmaVersion: "latest", sourceType: "module" }).body) {
    if ((node.type === "ImportDeclaration" || node.type.startsWith("Export")) && node.source)
      found.push(node.source.value);
  }
  return found;
}

test("the assembled page's scripts, and every module they import, are served", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const rom = await readFile(path.join(folder, ROM));
  const service = new WebPreviewService({ assetsRoot: SCRIPTS });
  t.after(() => service.stop());
  const preview = await service.start(folder, annotations(rom, project));

  const page = await fetch(preview.url);
  assert.equal(page.status, 200);
  const html = await page.text();
  const scripts = [...html.matchAll(/<script\b([^>]*)\bsrc="([^"]+)"/g)].map(([, attributes, src]) => ({
    url: new URL(src, preview.url).href,
    module: /\btype="module"/.test(attributes),
  }));
  assert.ok(
    scripts.some((script) => script.module),
    "the page loads the annotation module",
  );

  const seen = new Set();
  const queue = [...scripts];
  while (queue.length) {
    const { url, module } = queue.shift();
    if (seen.has(url)) continue;
    seen.add(url);
    const response = await fetch(url);
    assert.equal(response.status, 200, `${url.slice(preview.url.length)} is served`);
    const source = await response.text();
    if (module) queue.push(...imports(source).map((request) => ({ url: new URL(request, url).href, module: true })));
  }
  assert.ok(seen.size > scripts.length, "the annotation module's imports were followed");
  assert.equal(await service.stopIfIdle(), false, "recent browser activity protects the listener");
  assert.equal(service.status().listening, true);
});

test("Desktop saves only verified states and reads the eight latest snapshots of this build", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const rom = await readFile(path.join(folder, ROM));
  const options = annotations(rom, project);
  let selected = true;
  const service = new WebPreviewService({ assetsRoot: SCRIPTS, isProjectSelected: () => selected });
  t.after(() => service.stop());
  const preview = await service.start(folder, options);
  const binding = service.desktopBinding(preview.url);
  const base = `http://127.0.0.1:${binding.port}/${binding.token}/`;
  const headers = { origin: "null", "x-codex-preview-state": "1" };
  const send = globalThis.fetch;
  const history = (suffix = "") => send(base + "codex-states" + suffix, { headers });
  const preflight = await send(base + "codex-states", { method: "OPTIONS", headers: { origin: "null" } });
  assert.equal(preflight.headers.get("access-control-allow-methods"), "GET");
  assert.equal((await send(base + "index.html", { headers })).status, 403);
  assert.equal((await history("/unknown")).status, 404);
  const { identity } = await service.control({ action: "status", projectRoot: options.projectRoot });
  const viewId = randomUUID();
  const poll = async (fields) => {
    const response = await send(base + "codex-player-control", {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: JSON.stringify({ ...identity, viewId, frame: 120, paused: false, ...fields }),
    });
    assert.equal(response.status, 200);
    return response.json();
  };
  assert.equal((await poll({ initialize: true })).initialState, null);
  playerWindow(t);
  const { player } = gamePlayer(t, { rom });
  const file = await captureSaveState(player, { ...identity, cartridgeType: rom[0x147] });
  const foreign = { ...file, identity: { ...file.identity, sourceRevision: "unrelated" } };
  assert.ok((await poll({ snapshot: serializeSaveState(foreign) })).snapshotError);
  assert.deepEqual((await (await history()).json()).states, []);
  let snapshot;
  for (let count = 1; count <= 9; count++) {
    snapshot = serializeSaveState({ ...file, frame: count, createdAt: new Date(count * 1000).toISOString() });
    assert.equal((await poll({ snapshot })).snapshotSaved, true);
  }
  const list = await history();
  assert.equal(list.headers.get("access-control-allow-origin"), "null");
  const { states } = await list.json();
  assert.deepEqual(states.map((state) => state.frame), [9, 8, 7, 6, 5, 4, 3, 2]);
  const savedPath = `/${states[0].id}.gbstate.json`;
  assert.equal(await (await history(savedPath)).text(), snapshot);
  assert.equal((await poll({ initialize: true, freshStart: true })).initialState, null);
  assert.equal((await poll({ initialize: true, freshStart: false })).initialState, snapshot);
  selected = false;
  assert.equal((await history(savedPath)).status, 403);
  selected = true;
  const next = await service.start(folder, { ...options, sourceRevision: "b".repeat(64) });
  assert.equal((await history(savedPath)).status, 403);
  const binding2 = service.desktopBinding(next.url);
  const fresh = await send(`http://127.0.0.1:${binding2.port}/${binding2.token}/codex-states`, { headers });
  assert.deepEqual((await fresh.json()).states, []);
});

test("Desktop can only poll its selected export, interrupt input and report the visible recording owner", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const options = annotations(await readFile(path.join(folder, ROM)), project);
  const projectRoot = options.projectRoot;
  let selected = true;
  const service = new WebPreviewService({ assetsRoot: SCRIPTS, isProjectSelected: () => selected });
  t.after(() => service.stop());
  const preview = await service.start(folder, options);
  const binding = service.desktopBinding(preview.url);
  const base = `http://127.0.0.1:${binding.port}/${binding.token}/`;
  assert.notEqual(base, preview.url);
  assert.equal(JSON.stringify(service.status()).includes(binding.token), false);
  assert.deepEqual(service.desktopBinding((await service.start(folder, options)).url), binding);
  const route = new URL("codex-player-control", base);
  const opaque = { origin: "null" };
  const preflight = await fetch(route, { method: "OPTIONS", headers: opaque });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("access-control-allow-origin"), "null");
  for (const url of [
    preview.url,
    base,
    route,
    ...["codex-device", "codex-states", "codex-captures"].map((path) => new URL(path, base)),
  ]) {
    assert.equal((await fetch(url, { headers: opaque })).status, 403);
  }
  const viewId = randomUUID();
  const { identity } = await service.control({ action: "status", projectRoot });
  const recordingStatus = { generation: 1, available: true, visible: true, owner: null, phase: "idle", pending: false };
  const poll = (fields = {}, origin = "null", endpoint = route) =>
    fetch(endpoint, {
      method: "POST",
      headers: { origin, "content-type": "application/json", "x-codex-preview-state": "1" },
      body: JSON.stringify({
        ...identity,
        viewId,
        frame: 25,
        paused: false,
        recordingStatus,
        inputStatus: { generation: 1, ready: true, reason: "" },
        ...fields,
      }),
    });
  assert.equal((await poll({}, "https://example.invalid")).status, 403);
  assert.equal((await poll({}, "null", new URL("codex-player-control", preview.url))).status, 403);
  assert.equal((await poll({}, "null", new URL("codex-captures", base))).status, 403);
  assert.equal((await poll({ initialize: true, snapshot: "unwanted" })).status, 400);
  selected = false;
  assert.equal((await poll()).status, 403);
  selected = true;
  const opened = await poll({ initialize: true });
  assert.equal(opened.status, 200);
  assert.equal((await opened.json()).initialState, null);
  const status = await service.control({ action: "status", projectRoot });
  assert.equal(status.players[0].id, viewId);
  const owner = { ...identity, viewId, listenerId: preview.listenerId };
  const input = service.control({
    projectRoot,
    action: "input",
    binding: { ...owner, inputGeneration: 1 },
    buttons: ["a"],
    durationMs: 200,
  });
  const { inputCommand } = await (await poll()).json();
  assert.deepEqual(inputCommand.buttons, ["a"]);
  await poll({
    inputResult: {
      id: inputCommand.id,
      generation: 1,
      outcome: "interrupted",
      reason: "human_input",
      applied: true,
      requestedDurationMs: 200,
      observedHoldMs: 10,
      startFrame: 24,
      endFrame: 25,
      mcpButtonsReleased: true,
    },
  });
  assert.equal((await input).receipt.reason, "human_input");
  const { recording } = await service.control({
    projectRoot,
    action: "start_recording",
    recordingBinding: { ...owner, recordingGeneration: 1 },
    recordingDurationMs: 1000,
  });
  assert.equal((await (await poll()).json()).recording.start.id, recording.id);
  const { savePreviewCapture } = await import("../../../engine/src/web-annotations/preview-game.js");
  const nativeFetch = globalThis.fetch;
  const browser = t.mock.method(globalThis, "fetch", (url, options) =>
    nativeFetch(url, { ...options, headers: { ...options.headers, ...opaque } }),
  );
  // A bounded synthetic WebM header is sufficient for a partial recording.
  const capture = {
    kind: "video",
    media: new Blob([Buffer.from("1a45dfa3874282847765626d", "hex")], { type: "video/webm" }),
    metadata: { status: "partial", game: identity },
    managed: { id: recording.id, viewId, generation: 1 },
  };
  const saved = await savePreviewCapture(capture, "0".repeat(32), () => true, binding);
  browser.mock.restore();
  await poll({
    recordingStatus: {
      ...recordingStatus,
      owner: "mcp",
      phase: "finished",
      recordingId: recording.id,
      stopped: true,
      released: true,
      saved,
    },
  });
  const read = await service.control({ projectRoot, action: "read_capture", recordingId: recording.id });
  assert.equal(read.recording.phase, "finished");
  assert.equal(read.recording.saved.sha256, saved.sha256);
  await poll();
  const retire = await poll({
    inputStatus: undefined,
    recordingStatus: { ...recordingStatus, retireId: randomUUID() },
  });
  assert.equal(retire.status, 200);
  await service.start(folder, { ...options, sourceRevision: "b".repeat(64) });
  assert.equal((await poll()).status, 403, "the old binding is invalid even when the port is reused");
});

test("idle close protects live work and discards only settled stale recording views", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const rom = await readFile(path.join(folder, ROM));
  const assetsRoot = new URL("engine/src/web-annotations/", REPO).pathname;
  const service = new WebPreviewService({ assetsRoot });
  t.after(() => service.stop());
  await service.start(folder);
  assert.equal(await service.stopIfIdle(), false, "a preview without view tracking has unknown liveness");
  const projectRoot = await realpath(path.dirname(project));
  const annotations = {
    assetsRoot,
    deviceAssetsRoot: new URL("player/skins/", REPO).pathname,
    romPath: ROM,
    romSha256: createHash("sha256").update(rom).digest("hex"),
    romSizeBytes: rom.length,
    sourceRevision: "a".repeat(64),
    projectRoot,
  };
  let preview = await service.start(folder, annotations);
  assert.equal(await service.stopIfIdle(() => true), false, "a worker with active native work is protected");

  const denied = await fetch(preview.url, { headers: { origin: "http://127.0.0.1:1" } });
  assert.equal(denied.status, 403);
  await denied.text();
  assert.equal(await service.stopIfIdle(), true, "a rejected browser request does not protect the listener");
  preview = await service.start(folder, annotations);

  const { identity } = await service.control({ action: "status", projectRoot });
  const viewId = randomUUID();
  const now = Date.now;
  const monotonicNow = performance.now.bind(performance);
  let elapsed = 0;
  t.mock.method(Date, "now", () => now() + elapsed);
  t.mock.method(performance, "now", () => monotonicNow() + elapsed);
  const poll = async (recordingStatus, paused = false) => {
    const response = await fetch(new URL("codex-player-control", preview.url), {
      method: "POST",
      headers: {
        origin: new URL(preview.url).origin,
        "content-type": "application/json",
        "x-codex-preview-state": "1",
      },
      body: JSON.stringify({
        ...identity,
        viewId,
        frame: 0,
        paused,
        recordingStatus: { generation: 1, available: true, visible: true, ...recordingStatus },
      }),
    });
    assert.equal(response.status, 200);
    await response.json();
  };

  await poll({ owner: "human", phase: "recording", pending: false });
  elapsed += 121_000;
  assert.equal(await service.stopIfIdle(), false, "an unconfirmed human recording must keep the preview open");
  assert.equal(service.status().closureState, "open");

  await poll({ owner: null, phase: "idle", pending: false });
  assert.equal(await service.stopIfIdle(), false, "a recently polling view must keep the preview open");
  elapsed += 121_000;
  assert.equal(await service.stopIfIdle(), true, "a stale settled view cannot acknowledge closure");
  preview = await service.start(folder, annotations);
  await poll({ owner: null, phase: "idle", pending: false });
  elapsed += 121_000;
  const switching = () => service.stopIfIdle(() => false, { requireDeparture: true });
  assert.equal(await switching(), false, "a background view may be suspended");
  await poll({ owner: null, phase: "idle", pending: false }, true);
  elapsed += 121_000;
  assert.equal(await switching(), false, "a paused view is protected after polling expires");
  await poll({ owner: null, phase: "idle", pending: false, retireId: randomUUID() }, true);
  assert.equal(await switching(), false, "the last request is still recent");
  elapsed += 121_000;
  assert.equal(await switching(), true, "the browser acknowledged its departure");
  preview = await service.start(folder, annotations);
  await fetch(preview.url, { method: "HEAD" });
  elapsed += 121_000;
  assert.equal(await switching(), true, "a HEAD request did not load a document");
  preview = await service.start(folder, annotations);
  const openDocument = async () => {
    const html = await (await fetch(preview.url)).text();
    return /data-document="([a-f0-9-]+)"/.exec(html)[1];
  };
  const hidden = await openDocument();
  const visible = await openDocument();
  assert.notEqual(visible, hidden);
  elapsed += 121_000;
  assert.equal(await switching(), false, "a hidden page has not attached a player yet");
  const { onDocumentClose } = await import("../../../engine/src/web-annotations/remote.js");
  const nativeFetch = globalThis.fetch;
  const departures = [];
  t.mock.method(globalThis, "fetch", (url, options) => {
    assert.equal(options.referrerPolicy, "origin");
    assert.equal(options.keepalive, true);
    const request = nativeFetch(new URL(url, preview.url), {
      ...options,
      headers: { ...options.headers, origin: new URL(preview.url).origin },
    });
    departures.push(request.then((response) => response.json()));
    return request;
  });
  const tab = new EventTarget();
  let closed = 0;
  onDocumentClose(tab, visible, () => closed++);
  const hide = (persisted) => Object.assign(new Event("pagehide"), { persisted });
  tab.dispatchEvent(hide(true));
  tab.dispatchEvent(new Event("pageshow"));
  assert.equal(closed, 0, "Back resumes the original player and recording generation");
  assert.equal(departures.length, 0);
  tab.dispatchEvent(hide(false));
  assert.equal(closed, 1);
  assert.deepEqual(await departures[0], { departed: true });
  elapsed += 121_000;
  assert.equal(await switching(), false, "the second tab is still open");
  const other = new EventTarget();
  onDocumentClose(other, hidden, () => {});
  other.dispatchEvent(hide(false));
  assert.deepEqual(await departures[1], { departed: true });
  elapsed += 121_000;
  assert.equal(await switching(), true, "all documents departed");
  assert.equal(service.status(), null);
});

test("a stale managed recording view needs its own terminal journal receipt", async (t) => {
  const project = await copyStarter(t);
  const recording = new PreviewRecordingBroker(await realpath(path.dirname(project)));
  t.after(() => recording.dispose());
  const viewId = randomUUID();
  const idle = { generation: 1, available: true, visible: true, owner: null, phase: "idle", pending: false };
  recording.poll(viewId, idle);
  const job = await recording.start(
    {
      listenerId: "a".repeat(32),
      viewId,
      romSha256: "b".repeat(64),
      runtimeSha256: "c".repeat(64),
      sourceRevision: "d".repeat(64),
      recordingGeneration: idle.generation,
    },
    1000,
  );
  assert.equal(recording.poll(viewId, idle).start.id, job.id);
  const terminal = {
    ...idle,
    owner: "mcp",
    phase: "failed",
    recordingId: job.id,
    stopped: true,
    released: true,
  };
  recording.poll(viewId, terminal);
  assert.equal(recording.forgetIdleViews(), false, "the browser status alone cannot settle the recording");
  assert.equal((await recording.read(job.id)).phase, "failed");
  const otherView = randomUUID();
  recording.poll(otherView, terminal);
  assert.equal(recording.forgetIdleViews(), false, "the receipt applies only to its own view");
  recording.poll(otherView, idle);
  assert.equal(recording.forgetIdleViews(), true);
});

test("the page serves the player's scripts as the service read them on first use", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const rom = await readFile(path.join(folder, ROM));
  const scripts = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-engine-scripts-")));
  t.after(() => rm(scripts, { recursive: true, force: true }));
  await cp(SCRIPTS, scripts, { recursive: true });
  const service = new WebPreviewService({ assetsRoot: scripts });
  t.after(() => service.stop());
  await service.scripts;
  const original = await readFile(path.join(scripts, "recording.js"));
  // The engine's tree updated in place after the service started: the page it serves keeps the scripts it read.
  await writeFile(path.join(scripts, "recording.js"), 'import "./recording-new.js";\n');
  const preview = await service.start(folder, annotations(rom, project));
  const html = await (await fetch(preview.url)).text();
  const bridge = new URL(html.match(/<script type="module" src="([^"]+bridge\.js)"/)[1], preview.url);
  const served = await fetch(new URL("recording.js", bridge));
  assert.equal(served.status, 200);
  assert.deepEqual(Buffer.from(await served.arrayBuffer()), original);
});

test("a player script missing on first use fails a preview with the player, not one without", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const rom = await readFile(path.join(folder, ROM));
  const scripts = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-engine-scripts-")));
  t.after(() => rm(scripts, { recursive: true, force: true }));
  await cp(SCRIPTS, scripts, { recursive: true });
  await rm(path.join(scripts, "recording.js"));
  const service = new WebPreviewService({ assetsRoot: scripts });
  t.after(() => service.stop());
  await assert.rejects(service.start(folder, annotations(rom, project)), {
    message: "Annotation input must be a canonical regular file: recording.js",
  });
  const plain = await service.start(folder);
  assert.equal((await fetch(plain.url)).status, 200);
});

test("player scripts are not read until first accessed or an annotated preview starts", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const rom = await readFile(path.join(folder, ROM));
  const scripts = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-engine-lazy-")));
  t.after(() => rm(scripts, { recursive: true, force: true }));
  // Construct while the directory is still empty: lazy loading performs zero reads in the constructor.
  const service = new WebPreviewService({ assetsRoot: scripts });
  t.after(() => service.stop());
  await cp(SCRIPTS, scripts, { recursive: true });
  const preview = await service.start(folder, annotations(rom, project));
  assert.equal((await fetch(preview.url)).status, 200);
});

test("idle shutdown checks PyBoy without terminating an uncertain or recording session", async () => {
  const { registerWebTools } = await import("../../../engine/src/tool-domains/web.js");
  let close, state;
  let checks = 0;
  const emulator = {
    active: true,
    service: {
      status: async (options) => {
        assert.deepEqual(options, { keepSession: true });
        checks++;
        return state;
      },
    },
  };
  registerWebTools(
    {
      registerTool(name, _, callback) {
        if (name === "web_preview_close") close = callback;
      },
    },
    {
      emulator,
      safely: (action) => action(),
      deviceCapture: { busy: false },
      chromatic: { busy: false },
      webPreview: { stopIfIdle: async (busy) => !busy() },
    },
  );
  const idle = { "hermretro/idle-only": true };
  const attempt = () => close({}, { _meta: { ...idle, "hermretro/switch": true, "hermretro/idle-emulator": true } });
  assert.deepEqual(await close({}, { _meta: idle }), { idleClosed: false });
  assert.equal(checks, 0);
  for (const fields of [
    { activeButtons: ["A"] },
    { recording: { status: "recording" } },
    { recording: {} },
    { paused: false },
  ]) {
    state = { paused: true, activeButtons: [], ...fields };
    assert.deepEqual(await attempt(), { idleClosed: false });
  }
  state = { paused: true, activeButtons: [] };
  assert.deepEqual(await attempt(), { idleClosed: true });
  assert.equal(checks, 5);
});

test(
  "a running Desktop player attaches in place only after its actual cartridge and runtime match",
  { timeout: 5000 },
  async (t) => {
    const { connectPlayerControl } = await import("../../../engine/src/web-annotations/remote.js");
    const rom = testRom();
    const runtime = Buffer.from("0061736d01000000", "hex");
    const identity = {
      romSha256: createHash("sha256").update(rom).digest("hex"),
      runtimeSha256: createHash("sha256").update(runtime).digest("hex"),
      sourceRevision: "a".repeat(64),
    };
    const context = { ...identity, romPath: ROM, captures: { generation: "b".repeat(32) } };
    const binding = { ...identity, token: "c".repeat(64), port: 12345, generation: "d".repeat(32) };
    const requests = [];
    const first = Promise.withResolvers();
    const page = new EventTarget();
    let disconnect;
    globalThis.document = page;
    globalThis.location = new URL("http://127.0.0.1:12346/desktop/game/index.html");
    t.after(() => {
      disconnect?.();
      delete globalThis.document;
      delete globalThis.location;
    });
    t.mock.method(globalThis, "fetch", async (url, init) => {
      requests.push(String(url));
      if (!init) return new Response(url.pathname.endsWith(".wasm") ? runtime : rom);
      first.resolve(init);
      return Response.json({ initialState: null });
    });
    disconnect = connectPlayerControl({
      context,
      player: {
        isPaused: false,
        ticks: 0,
        romDataPtr: 0,
        module: { HEAPU8: rom, codexRuntimeSha256: identity.runtimeSha256 },
      },
      current: () => true,
      controls: { show: assert.fail },
    });
    const bind = (detail) => page.dispatchEvent(new CustomEvent("hermretro-preview", { detail }));
    bind({ ...binding, sourceRevision: "different" });
    assert.equal(requests.length, 0);
    bind(binding);
    const init = await first.promise;
    assert.equal(init.mode, "cors");
    assert.equal(init.credentials, "omit");
    assert.equal(JSON.parse(init.body).freshStart, true);
    assert.equal(requests.at(-1), `http://127.0.0.1:12345/${binding.token}/codex-player-control`);
    bind(binding);
    assert.equal(requests.length, 3, "the same explicit open does not restart this view");
    assert.equal(context.captures.generation, "b".repeat(32));
  },
);

test("a closing browser retires just its own idle view, leaving suspended and recording views intact", async (t) => {
  const { connectPlayerControl } = await import("../../../engine/src/web-annotations/remote.js");
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "./codex-player-control");
    assert.equal(options.referrerPolicy, "origin");
    requests.push({ body: JSON.parse(options.body), keepalive: options.keepalive });
    return Response.json({ initialState: null });
  });
  const context = {
    playerPath: "codex-player-control",
    romSha256: "a".repeat(64),
    runtimeSha256: "b".repeat(64),
    sourceRevision: "source",
  };
  for (const [departing, recording] of [
    [false, false],
    [true, true],
    [true, false],
  ]) {
    requests.length = 0;
    const status = { owner: null, phase: "idle", pending: false, generation: 1, visible: true, available: true };
    const disconnect = connectPlayerControl({
      context,
      player: { isPaused: true, ticks: 0 },
      current: () => true,
      controls: { recordingState: () => status, show: assert.fail },
    });
    await new Promise((resolve) => setImmediate(resolve));
    if (recording) Object.assign(status, { owner: "human", phase: "recording", pending: true });
    const tab = new EventTarget();
    const { onDocumentClose } = await import("../../../engine/src/web-annotations/remote.js");
    onDocumentClose(tab, undefined, () => disconnect(true));
    tab.dispatchEvent(Object.assign(new Event("pagehide"), { persisted: true }));
    tab.dispatchEvent(new Event("pageshow"));
    assert.equal(requests.length, 1);
    if (departing) tab.dispatchEvent(Object.assign(new Event("pagehide"), { persisted: false }));
    else disconnect(false);
    assert.equal(requests.length, departing && !recording ? 2 : 1);
    if (requests.length === 2) {
      assert.equal(requests[1].keepalive, true);
      assert.equal(requests[1].body.viewId, requests[0].body.viewId);
      assert.match(requests[1].body.recordingStatus.retireId, /^[0-9a-f-]{36}$/);
    }
  }
});
