import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, readdir, realpath, rm, symlink, writeFile, link } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { GBDK_RELEASES, SOURCE_RELEASES, UV_RELEASES, getCompilerDownloads, getNodeReleases } from "../../../engine/scripts/dependency-catalog.mjs";
import { downloadArchive } from "../../../engine/scripts/setup-download.mjs";

const bytes = "game-tools";
const release = {...UV_RELEASES["linux-x64"],sha256:createHash("sha256").update(bytes).digest("hex")};
const range = (body, value = "bytes 4-9/10") => new Response(body,{status:206,headers:{"content-range":value}});
async function fixture(t, prefix) {
  const setupRoot = await realpath(await mkdtemp(path.join(tmpdir(),"resume-")));
  t.after(() => rm(setupRoot,{recursive:true,force:true}));
  const partial = path.join(setupRoot,"partial",release.sha256);
  if (prefix) {
    await mkdir(path.dirname(partial));
    await writeFile(partial,prefix);
  }
  const events = [], requests = [];
  const controller = new AbortController();
  function run(reply,options={},pin=release) {
    return downloadArchive(pin,{setupRoot,signal:controller.signal,onProgress:event=>events.push(event)},{
      backoffMs:0, fetchImpl:async(url,{headers,redirect})=>{
        assert.equal(redirect,"manual");
        requests.push(headers.Range);
        return reply(requests.length,url);
      },...options
    });
  }
  return {setupRoot,partial,controller,run,events,requests};
}

test("resume a persisted prefix and verify the entire result once before cache reuse",async t=>{
  const {run,requests,events} = await fixture(t,"game");
  const answer = await run(()=>range("-tools"));
  assert.equal(await readFile(answer.path,"utf8"),bytes);
  assert.equal((await run(()=>assert.fail())).reused,true);
  assert.deepEqual(requests,["bytes=4-"]);
  assert.deepEqual(events.find(e=>e.phase==="downloading"),{phase:"downloading",attempt:1,bytes:4,total:10,rate:0});
});

test("offline repair quarantines a corrupt cache and trusts only a verified retry", async t => {
  const {run, requests} = await fixture(t);
  const initial = await run(() => new Response(bytes));
  await writeFile(initial.path, "corrupt");
  const offline = () => { throw new TypeError("offline"); };
  await assert.rejects(run(offline, {attempts: 1}), {code: "DOWNLOAD_FAILED"});
  await assert.rejects(readFile(initial.path), {code: "ENOENT"});
  const recovered = await run(() => new Response(bytes));
  assert.equal(recovered.reused, false);
  assert.equal(await readFile(recovered.path, "utf8"), bytes);
  assert.equal((await run(offline)).reused, true);
  assert.equal(requests.length, 3);
});

test("a complete partial needs no download after interruption",async t=>{
  const {run} = await fixture(t,bytes);
  assert.equal((await run(()=>assert.fail())).sha256,release.sha256);
});

for (const [name,first] of [
  ["ignored",()=>new Response(bytes)],
  ["not satisfiable",()=>new Response("",{status:416})],
  ["wrong start",()=>range("wrong","bytes 5-9/10")],
  ["wrong end",()=>range("wrong","bytes 4-8/10")],
]) test("restart on a range that is "+name,async t=>{
  const {run,requests}=await fixture(t,"game");
  const result = await run(n=>n===1?first():new Response(bytes));
  assert.equal(await readFile(result.path,"utf8"),bytes);
  assert.deepEqual(requests,name==="ignored"?["bytes=4-"]:["bytes=4-",undefined]);
});

test("early EOF retries only the missing suffix",async t=>{
  const {run,requests}=await fixture(t);
  const result = await run(n=>n===1?new Response("game",{headers:{"content-length":"10"}}):range("-tools"));
  assert.equal(result.bytes,10);
  assert.deepEqual(requests,[undefined,"bytes=4-"]);
});

test("a bad prefix cannot poison a fresh transfer",async t=>{
  const {run,requests} = await fixture(t,"xxxx");
  const result = await run(n=>n===1?range("-tools"):new Response(bytes));
  assert.equal(result.quarantined.length,1);
  assert.deepEqual(requests,["bytes=4-",undefined]);
});

test("bounded retries for transient responses, no retries for permanent failures or fresh corrupt files",async t=>{
  const {run,requests} = await fixture(t);
  await assert.rejects(run(()=>new Response("",{status:503})),{code:"DOWNLOAD_FAILED"});
  assert.equal(requests.length,3);
  await assert.rejects(run(()=>new Response("",{status:403})),{code:"DOWNLOAD_FAILED"});
  await assert.rejects(run(()=>new Response("corrupt")),{code:"CHECKSUM_MISMATCH"});
  await assert.rejects(run(()=>new Response(bytes),{maximumBytes:4}),{code:"SIZE_LIMIT"});
  assert.equal(requests.length,6);
});

test("a file GitHub's file host refuses comes from its API at the same commit",async t=>{
  const {run} = await fixture(t);
  const pin = getCompilerDownloads().find(item=>item.archive==="template.uge");
  const file = {...pin,sha256:release.sha256};
  const asked = [];
  const answer = (...statuses) => async(url,{headers})=>{
    asked.push([url.href,headers.Accept]);
    const status = statuses.shift();
    if (status==="full")
      return new Response(new ReadableStream({pull:body=>body.error(Object.assign(new Error("full"),{code:"ENOSPC"}))}));
    return new Response(status===200?bytes:"",{status});
  };
  const download = fetchImpl => run(null,{fetchImpl},file);
  const raw = [pin.url,undefined];
  const api = ["https://api.github.com/repos/chrismaltby/gb-studio/contents/appData/music/template.uge?ref=ccb891b2670134ba8237416772eea4ed09d34e1e",
    "application/vnd.github.raw+json"];
  await assert.rejects(download(answer(503,403,503)),error=>error.details.transient&&error.details.source===pin.url);
  assert.deepEqual(asked.splice(0),[raw,api,raw]);
  await assert.rejects(download(answer(404)),{code:"DOWNLOAD_FAILED"});
  assert.deepEqual(asked.splice(0),[raw]);
  await assert.rejects(download(answer(503,"full")),{code:"ENOSPC"});
  assert.deepEqual(asked.splice(0),[raw,api]);
  const saved = await download(answer(503,200));
  assert.equal(await readFile(saved.path,"utf8"),bytes);
  assert.deepEqual(asked,[raw,api]);
});

test("abort during backoff retains the prefix", {timeout:3000},async t=>{
  const {run,controller,partial,requests} = await fixture(t,"game");
  await assert.rejects(run(()=>{
    setImmediate(()=>controller.abort());
    return new Response("",{status:503});
  },{backoffMs:10000}),{code:"ABORT_ERR"});
  assert.equal(requests.length,1);
  assert.equal(await readFile(partial,"utf8"),"game");
});

test("shared files are never opened for appending", async t=>{
  const {run,partial} = await fixture(t,"game");
  await link(partial,partial+".other");
  await assert.rejects(run(()=>assert.fail()),{code:"UNSAFE_PATH"});
  assert.equal(await readFile(partial,"utf8"),"game");
});

test("an abort during transfer keeps written bytes for a later operation", {timeout:5000}, async t=>{
  const {run,controller,partial} = await fixture(t);
  // Stream enough data to apply backpressure before aborting. A pending read
  // must be cancelled and all completed writes must survive the abort.
  let chunks = 0;
  await assert.rejects(run(()=>new Response(new ReadableStream({
    pull(stream) {
      if (++chunks === 16) controller.abort();
      else stream.enqueue(new Uint8Array(65536).fill(65));
    },
  }))),{code:"ABORT_ERR"});
  const written = await readFile(partial);
  assert.ok(written.length > 0 && written.every(byte=>byte===65));
});

const redirect = (location) => new Response(null, { status: 302, headers: { location } });
const refused = { code: "UNTRUSTED_DOWNLOAD" };

test("setup checks the source of each archive before touching its cache", async (t) => {
  const setupRoot = await realpath(await mkdtemp(path.join(tmpdir(), "sources-")));
  t.after(() => rm(setupRoot, { recursive: true, force: true }));
  const offline = (entry) => downloadArchive(entry, { setupRoot }, { cacheOnly: true, fetchImpl: assert.fail });
  for (const url of ["https://example.org/tools", GBDK_RELEASES["linux-x64"].url, SOURCE_RELEASES.cli.url, release.url + "/other"]) {
    await assert.rejects(offline({ ...release, url }), refused);
  }
  await assert.rejects(offline({ ...release, archive: "other.whl" }), refused);
  await assert.rejects(offline({ ...release, archive: "../tools.tgz" }), { code: "INVALID_RELEASE" });
  assert.deepEqual(await readdir(setupRoot), []);
  for (const group of [UV_RELEASES, GBDK_RELEASES, getNodeReleases(), SOURCE_RELEASES]) {
    for (const entry of Object.values(group)) assert.equal(await offline(entry), undefined);
  }
});

test("GitHub asset redirects preserve the requested range and verify the complete archive", async (t) => {
  const { run, requests } = await fixture(t, "game");
  const asset = "https://release-assets.githubusercontent.com/download/file";
  const result = await run((n, url) => {
    if (n === 1) return redirect(asset);
    if (n === 2) return redirect("signed");
    assert.equal(url.href, new URL("signed", asset).href);
    return range("-tools");
  });
  assert.deepEqual(requests, Array(3).fill("bytes=4-"));
  assert.equal(await readFile(result.path, "utf8"), bytes);
});

test("every redirect stays with the original provider, even after a valid hop", async (t) => {
  const { run } = await fixture(t);
  for (const location of [
    "http://github.com/file",
    "https://user:password@github.com/file",
    "https://github.com:8443/file",
    "https://release-assets.githubusercontent.com.example.org/file",
    SOURCE_RELEASES.yarn.url,
    "https://files.pythonhosted.org/packages/file.whl",
    "https://[",
  ]) {
    let calls = 0;
    await assert.rejects(run(() => {
      calls++;
      if (calls === 1) return redirect("https://objects.githubusercontent.com/file");
      if (calls === 2) return redirect(location);
      assert.fail("followed an unauthorized redirect");
    }), refused);
    assert.equal(calls, 2);
  }
});

test("GitHub's asset hosts are unavailable to registry and source downloads", async (t) => {
  const setupRoot = await realpath(await mkdtemp(path.join(tmpdir(), "redirect-")));
  t.after(() => rm(setupRoot, { recursive: true, force: true }));
  for (const entry of [SOURCE_RELEASES.cli, SOURCE_RELEASES.yarn, getNodeReleases()["linux-x64"]]) {
    const requested = [];
    const fetchImpl = async (url, options) => {
      assert.equal(options.redirect, "manual");
      requested.push(url.href);
      return redirect("https://release-assets.githubusercontent.com/file");
    };
    await assert.rejects(downloadArchive(entry, { setupRoot }, { fetchImpl }), refused);
    assert.deepEqual(requested, [entry.url]);
  }
});

test("a link cannot redirect the download cache outside setup", async (t) => {
  const { setupRoot, run, requests } = await fixture(t);
  const outside = await realpath(await mkdtemp(path.join(tmpdir(), "outside-")));
  t.after(() => rm(outside, { recursive: true, force: true }));
  await symlink(outside, path.join(setupRoot, "downloads"));
  await assert.rejects(run(assert.fail), { code: "UNSAFE_PATH" });
  assert.deepEqual(requests, []);
  assert.deepEqual(await readdir(outside), []);
});
