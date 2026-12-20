import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { SetupIoError } from "./setup-io.mjs";

// Compatibility requirements, shared by doctor, setup planning and installation; installVersion pins new installs.
export const DEPENDENCY_CATALOG = Object.freeze({
  node: {
    requiredVersion: "22",
    versionPolicy: "minimum",
    installVersion: "24.15.0",
    source: "https://nodejs.org/download/release/v24.15.0/SHASUMS256.txt",
  },
  runtime: {
    requiredVersion: "bundled",
    source: "packaged runtime and reviewed public-registry lock",
  },
  cli: {
    requiredVersion: "4.3.2",
    versionPolicy: "exact",
    installVersion: "4.3.2",
    commit: "ccb891b2670134ba8237416772eea4ed09d34e1e",
    gbvmCommit: "bd6f41cc5e05cbe6601dcc7f8e2db89bed527fe3",
    source: "https://github.com/chrismaltby/gb-studio",
  },
  gbdk: {
    requiredVersion: "4.5.0",
    versionPolicy: "exact",
    installVersion: "4.5.0",
    source: "https://github.com/gbdk-2020/gbdk-2020/releases/tag/4.5.0",
  },
  python: {
    requiredVersion: "3.13",
    versionPolicy: "minor",
    installVersion: "3.13.12",
    source: "uv-managed CPython (python-build-standalone)",
  },
  pyboy: {
    requiredVersion: "2.7.0",
    versionPolicy: "exact",
    installVersion: "2.7.0",
    source: "https://pypi.org/project/pyboy/2.7.0/",
  },
  pillow: {
    requiredVersion: ">=11,<13",
    versionPolicy: "range",
    installVersion: "12.3.0",
    source: "https://pypi.org/project/pillow/12.3.0/",
  },
  desktop: {
    requiredVersion: "4.3.2",
    versionPolicy: "exact",
    installVersion: "4.3.2",
    source: "https://github.com/chrismaltby/gb-studio/releases/tag/v4.3.2",
    optional: true,
  },
  uv: {
    requiredVersion: "0.12.6",
    versionPolicy: "exact",
    installVersion: "0.12.6",
    source: "https://github.com/astral-sh/uv/releases/tag/0.12.6",
    installerOnly: true,
  },
});

export const SUPPORTED_SETUP_PLATFORMS = Object.freeze(["darwin-arm64", "linux-arm64", "linux-x64"]);

function lazyReadOnly(target, load) {
  return new Proxy(target, {
    get(_target, prop) {
      const targetValue = load();
      const value = Reflect.get(targetValue, prop);
      return typeof value === "function" ? value.bind(targetValue) : value;
    },
    has(_target, prop) {
      return prop in load();
    },
    ownKeys() {
      return Reflect.ownKeys(load());
    },
    getOwnPropertyDescriptor(_target, prop) {
      const desc = Object.getOwnPropertyDescriptor(load(), prop);
      if (!desc) return undefined;
      if (Array.isArray(target) && prop === "length") {
        return { value: desc.value, writable: true, enumerable: false, configurable: false };
      }
      return { ...desc, configurable: true };
    },
    set() {
      return false;
    },
    defineProperty() {
      return false;
    },
    deleteProperty() {
      return false;
    },
  });
}

let cachedNodeReleases;
export function getNodeReleases() {
  if (cachedNodeReleases === undefined) {
    cachedNodeReleases = Object.freeze(
      Object.fromEntries(
        readFileSync(new URL("./node-releases.tsv", import.meta.url), "utf8")
          .trim()
          .split(/\r?\n/u)
          .slice(1)
          .map((line) => {
            const [platform, version, archive, sha256, url] = line.split("\t");
            if (
              !SUPPORTED_SETUP_PLATFORMS.includes(platform) ||
              version !== DEPENDENCY_CATALOG.node.installVersion ||
              !/^[a-f0-9]{64}$/u.test(sha256) ||
              !url.startsWith("https://nodejs.org/")
            )
              throw new Error("Invalid packaged Node release catalog");
            return [platform, { version, archive, sha256, url }];
          }),
      ),
    );
  }
  return cachedNodeReleases;
}
export const NODE_RELEASES = lazyReadOnly({}, getNodeReleases);

const uv = (archive, sha256) => ({
  version: DEPENDENCY_CATALOG.uv.installVersion,
  archive,
  sha256,
  url: `https://github.com/astral-sh/uv/releases/download/${DEPENDENCY_CATALOG.uv.installVersion}/${archive}`,
});
export const UV_RELEASES = Object.freeze({
  "darwin-arm64": uv(
    "uv-aarch64-apple-darwin.tar.gz",
    "14b459d51ea2e71eeba28c45a268c922bdf8607fc6455e3f40b4e082895d160d",
  ),
  "linux-arm64": uv(
    "uv-aarch64-unknown-linux-gnu.tar.gz",
    "d58030acd26159499ac82f32da12d1b3c12a3a1bfc414232d9082070c03e128d",
  ),
  "linux-x64": uv(
    "uv-x86_64-unknown-linux-gnu.tar.gz",
    "8681d8921e7d520fb368991dcf5f9c1905b80f5bf2a265a0ed085c8d8e342477",
  ),
});

const gbdk = (archive, sha256) => ({
  version: DEPENDENCY_CATALOG.gbdk.installVersion,
  archive,
  sha256,
  url: `https://github.com/gbdk-2020/gbdk-2020/releases/download/4.5.0/${archive}`,
});
export const GBDK_RELEASES = Object.freeze({
  "darwin-arm64": gbdk("gbdk-macos-arm64.tar.gz", "289ee60e46c5a2785a21e35533f84a5131ed4a063b21b0dbdedc9a10af15bf78"),
  "linux-arm64": gbdk("gbdk-linux-arm64.tar.gz", "31eb2235f0fdb60163d0b1e9574a022098d6069cd56606a1daca4478a46e0439"),
  "linux-x64": gbdk("gbdk-linux64.tar.gz", "d7857a5f6d135ee4c249043ca26aad9f2ec8ab5d4106d97720d404114f42605c"),
});

// Commit-addressed upstream archives, hashed when this catalog was prepared; the GBVM submodule is explicit.
export const SOURCE_RELEASES = Object.freeze({
  cli: {
    version: "4.3.2",
    archive: "gb-studio-ccb891b2670134ba8237416772eea4ed09d34e1e.tar.gz",
    sha256: "7c4f87129c62a73c754f0caa62a7e90f24681149bd96a3765162f7087824ffcf",
    url: "https://codeload.github.com/chrismaltby/gb-studio/tar.gz/ccb891b2670134ba8237416772eea4ed09d34e1e",
  },
  gbvm: {
    version: "bd6f41cc5e05cbe6601dcc7f8e2db89bed527fe3",
    archive: "gbvm-bd6f41cc5e05cbe6601dcc7f8e2db89bed527fe3.tar.gz",
    sha256: "f7875eb66fa4b3d692868ece3a8dadc612d98844b27323e2040978063be7927d",
    url: "https://codeload.github.com/chrismaltby/gbvm/tar.gz/bd6f41cc5e05cbe6601dcc7f8e2db89bed527fe3",
  },
  yarn: {
    version: "4.4.1",
    archive: "yarn-cli-dist-4.4.1.tgz",
    sha256: "b73cd0ac4a4543b5eccb030955b40013553a7d1e60f70f4f1eb278fd2b7d707f",
    executableSha256: "920b4530755296dc2ce8b4351f057d4a26429524fcb2789d277560d94837c27e",
    url: "https://registry.npmjs.org/@yarnpkg/cli-dist/-/cli-dist-4.4.1.tgz",
  },
});

const COMPILER_MANIFEST_SHA256 = "46ae9c168126ad763fdd5c484bbf90ef8d406b25047a9abb765a274d7d09f628";
const EXTRA_COMPILER_DOWNLOADS = Object.freeze(
  [
    {
      url: "https://registry.npmjs.org/@jitl/quickjs-singlefile-cjs-release-sync/-/quickjs-singlefile-cjs-release-sync-0.31.0.tgz",
      archive: "quickjs-singlefile-cjs-release-sync-0.31.0.tgz",
      bytes: 953213,
      sha256: "34a6e6e26037de2cacf1642d21bf2773cc36bdf63d96f7dbcf8e92f9f3bd9239",
      member: "package/dist/index.js",
      path: "out/cli/quickjs.cjs",
      fileSha256: "316de78f03ac6e8f42f60b9bc9b6761ab5618d30660b10635d292f3da1091d35",
      fileBytes: 712805,
    },
    {
      url: "https://registry.npmjs.org/hash-wasm/-/hash-wasm-4.12.0.tgz",
      archive: "hash-wasm-4.12.0.tgz",
      bytes: 530236,
      sha256: "1db32a125fb46177932ec8ac438d3cd8214ebdfaccb5d6611b657d88eb586f92",
      member: "package/dist/index.umd.js",
      path: "out/cli/hash-wasm.cjs",
      fileSha256: "4c623029dcde56c12ae2dc290f90e616cfeb4734e23575bb08c01cdeac3acbe3",
      fileBytes: 283696,
    },
  ].map(Object.freeze),
);

let cachedCompilerManifest;
function loadCompilerManifest() {
  if (cachedCompilerManifest === undefined) {
    const manifest = readFileSync(new URL("../third-party/gb-studio/4.3.2/manifest.json", import.meta.url));
    if (createHash("sha256").update(manifest).digest("hex") !== COMPILER_MANIFEST_SHA256)
      throw new SetupIoError("CHECKSUM_MISMATCH", "The compiler manifest has changed.");
    const { files, downloads } = JSON.parse(manifest);
    cachedCompilerManifest = {
      files: Object.freeze(files),
      downloads: Object.freeze([...downloads.map(Object.freeze), ...EXTRA_COMPILER_DOWNLOADS]),
    };
  }
  return cachedCompilerManifest;
}

export function getCompilerFiles() {
  return loadCompilerManifest().files;
}

export function getCompilerDownloads() {
  return loadCompilerManifest().downloads;
}

export const COMPILER_FILES = lazyReadOnly({}, getCompilerFiles);
export const COMPILER_DOWNLOADS = lazyReadOnly([], getCompilerDownloads);

let cachedArchives;
function knownArchives() {
  if (cachedArchives === undefined) {
    cachedArchives = [
      ...getCompilerDownloads(),
      ...Object.values(getNodeReleases()),
      ...Object.values(UV_RELEASES),
      ...Object.values(GBDK_RELEASES),
      ...Object.values(SOURCE_RELEASES),
    ];
  }
  return cachedArchives;
}
const githubAssets = new Set(["objects.githubusercontent.com", "release-assets.githubusercontent.com"]);

function requireHttps(url) {
  if (!url || url.protocol !== "https:" || url.username || url.password || url.port)
    throw new SetupIoError("UNTRUSTED_DOWNLOAD", "Setup requires HTTPS from an official source.");
  return url;
}

// Static archives have an exact catalog URL. setup-wheels selects wheel paths by hash from the Python lock.
export function downloadSource({ archive, url }) {
  const source = requireHttps(URL.parse(url));
  const allowed = archive.endsWith(".whl")
    ? source.hostname === "files.pythonhosted.org" &&
      source.pathname.startsWith("/packages/") &&
      source.pathname.endsWith("/" + archive)
    : knownArchives().some((entry) => entry.archive === archive && entry.url === url);
  if (!allowed)
    throw new SetupIoError("UNTRUSTED_DOWNLOAD", "Setup refused an unknown archive source.", { origin: source.origin });
  return source;
}

// Check every hop against the original source. Only GitHub releases need a separate asset host.
export function downloadRedirect(source, current, location) {
  const next = requireHttps(URL.parse(location, current));
  if (next.origin !== source.origin && !(source.hostname === "github.com" && githubAssets.has(next.hostname)))
    throw new SetupIoError("UNTRUSTED_DOWNLOAD", "Setup refused an archive redirect.", { origin: next.origin });
  return next;
}

export function bundledCompiler(target, buildFromSource) {
  if (buildFromSource || !SUPPORTED_SETUP_PLATFORMS.includes(target)) return undefined;
  return { version: DEPENDENCY_CATALOG.cli.installVersion, downloads: getCompilerDownloads() };
}
