import { randomUUID, timingSafeEqual } from "node:crypto";
import {
  MAX_PATH_SEGMENTS,
  hasSingleHeader,
  isAuthorizedRequest,
  reject,
  MAX_REQUEST_TARGET_LENGTH,
  DEVICE_VIEW_MOUNT,
  LOOPBACK_ADDRESS,
  ACTIVATION_MOUNT,
  CAPTURE_MOUNT,
  DEVICE_MOUNT,
  STATE_MOUNT,
  PLAYER_MOUNT,
  ANNOTATION_MOUNT,
  serveBufferedAsset,
  assetContentType,
  verifyAssetPath,
  pathsMatch,
  MAX_STATIC_FILE_BYTES,
  secureHeaders,
} from "./web-preview-common.js";
import { isPathWithinRoot } from "../platform.js";
import path from "node:path";
import { serveCaptures, serveDevice, serveHistory, servePlayer } from "./web-preview-routes.js";
import { constants } from "node:fs";
import { open, realpath, lstat } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
function matchesCapability(received, expected) {
  if (!/^[a-f0-9]{64}$/.test(received)) return false;
  return timingSafeEqual(Buffer.from(received, "ascii"), Buffer.from(expected, "ascii"));
}
function relativeAssetPath(target, capability) {
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("#")) return null;
  const pathname = target.split("?", 1)[0];
  if (pathname === undefined) return null;
  const segments = pathname.slice(1).split("/");
  if (segments.length > MAX_PATH_SEGMENTS) return null;
  const token = segments.shift();
  if (token === undefined || !matchesCapability(token, capability)) return null;
  if (segments.length === 0) return null;
  if (segments.length === 1 && segments[0] === "") return "index.html";
  const decoded = [];
  for (const segment of segments) {
    let value;
    try {
      value = decodeURIComponent(segment);
    } catch {
      return null;
    }
    if (
      value.length === 0 ||
      value.length > 255 ||
      value.startsWith(".") ||
      value.includes("/") ||
      value.includes("\\") ||
      value.includes("\0")
    ) {
      return null;
    }
    decoded.push(value);
  }
  return decoded.join(path.sep);
}
export async function serveAsset(request, response, active) {
  const target = request.url;
  if (target === undefined || target.length > MAX_REQUEST_TARGET_LENGTH) {
    reject(response, 414, "Invalid request target");
    return;
  }
  // A sandboxed Desktop document has an opaque origin. Its own per-export token grants
  // just control polling, state history and managed uploads. The normal preview URL remains same-origin.
  const desktop = request.headers.origin === "null";
  const binding = active.annotations;
  const authorized = desktop
    ? binding?.desktopToken &&
      hasSingleHeader(request, "origin") &&
      hasSingleHeader(request, "host") &&
      request.headers.host === `${LOOPBACK_ADDRESS}:${active.status.port}` &&
      active.isProjectSelected(binding.projectRoot)
    : isAuthorizedRequest(request, active.status.port);
  const relative = authorized ? relativeAssetPath(target, desktop ? binding.desktopToken : active.capability) : null;
  if (relative === null) {
    reject(response, 403, "Forbidden");
    return;
  }
  if (active.idleClosing) {
    reject(response, 503, "The preview is closing");
    return;
  }
  if (desktop) {
    const history = relative === STATE_MOUNT || relative.startsWith(STATE_MOUNT + path.sep);
    const method = history ? "GET" : "POST";
    if (
      (!history && ![PLAYER_MOUNT, CAPTURE_MOUNT].includes(relative)) ||
      (request.method !== method && request.method !== "OPTIONS") ||
      (request.method === "GET" &&
        (!hasSingleHeader(request, "x-codex-preview-state") || request.headers["x-codex-preview-state"] !== "1")) ||
      (request.method === "POST" && relative === CAPTURE_MOUNT && !hasSingleHeader(request, "x-codex-recording-id"))
    ) {
      reject(response, 403, "Forbidden");
      return;
    }
    response.setHeader("Access-Control-Allow-Origin", "null");
    if (request.method === "OPTIONS") {
      response.setHeader("Access-Control-Allow-Private-Network", "true");
      response.setHeader("Access-Control-Max-Age", "600");
      response.setHeader("Access-Control-Allow-Methods", method);
      response.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type, X-Codex-Preview-State, X-Codex-Preview-Capture, X-Codex-Recording-Id, X-Codex-Recording-View, X-Codex-Recording-Generation",
      );
      response.writeHead(204);
      response.end();
      return;
    }
  }
  active.lastBrowserRequest = performance.now();
  active.requests++;
  response.once("close", () => active.requests--);
  const foldedRelative = relative.toLowerCase();
  if (foldedRelative === DEVICE_VIEW_MOUNT || foldedRelative.startsWith(`${DEVICE_VIEW_MOUNT}${path.sep}`)) {
    const projectRoot = active.annotations?.projectRoot;
    if (
      !active.serveDeviceView ||
      !projectRoot ||
      !active.acceptingStateRequests ||
      !active.isProjectSelected(projectRoot) ||
      !relative.startsWith(`${DEVICE_VIEW_MOUNT}${path.sep}`)
    ) {
      reject(response, 409, "The selected game preview is unavailable.");
      return;
    }
    const operation = active.serveDeviceView(
      request,
      response,
      projectRoot,
      relative
        .slice(DEVICE_VIEW_MOUNT.length + 1)
        .split(path.sep)
        .join("/"),
      `http://${LOOPBACK_ADDRESS}:${active.status.port}`,
    );
    active.stateWrites.add(operation);
    try {
      await operation;
    } finally {
      active.stateWrites.delete(operation);
    }
    return;
  }
  if (foldedRelative === ACTIVATION_MOUNT || foldedRelative.startsWith(`${ACTIVATION_MOUNT}${path.sep}`)) {
    reject(response, 404, "Not found");
    return;
  }
  if (foldedRelative === CAPTURE_MOUNT || foldedRelative.startsWith(`${CAPTURE_MOUNT}${path.sep}`)) {
    const operation = serveCaptures(request, response, active, relative, desktop);
    active.stateWrites.add(operation);
    try {
      await operation;
    } finally {
      active.stateWrites.delete(operation);
    }
    return;
  }
  if (foldedRelative === DEVICE_MOUNT || foldedRelative.startsWith(`${DEVICE_MOUNT}${path.sep}`)) {
    await serveDevice(request, response, active, relative);
    return;
  }
  if (foldedRelative === STATE_MOUNT || foldedRelative.startsWith(`${STATE_MOUNT}${path.sep}`)) {
    await serveHistory(request, response, active, relative, desktop);
    return;
  }
  if (foldedRelative === PLAYER_MOUNT || foldedRelative.startsWith(`${PLAYER_MOUNT}${path.sep}`)) {
    await servePlayer(request, response, active, relative, desktop);
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    reject(response, 405, "Method not allowed");
    return;
  }
  if (
    request.headers["transfer-encoding"] !== undefined ||
    (request.headers["content-length"] !== undefined && request.headers["content-length"] !== "0")
  ) {
    reject(response, 400, "Request body not allowed");
    return;
  }
  if (
    active.annotations &&
    (foldedRelative === ANNOTATION_MOUNT || foldedRelative.startsWith(`${ANNOTATION_MOUNT}${path.sep}`))
  ) {
    // Case aliases too: an authored export file must not shadow a trusted, pinned module response.
    const canonicalMount = relative.startsWith(`${ANNOTATION_MOUNT}${path.sep}`);
    const asset = canonicalMount
      ? active.annotations.assets.get(relative.slice(ANNOTATION_MOUNT.length + path.sep.length))
      : undefined;
    if (asset) serveBufferedAsset(request, response, asset);
    else reject(response, 404, "Not found");
    return;
  }
  if (relative === "index.html" && active.annotations) {
    // A background tab may not attach its player until long after it loaded the document.
    const id = randomUUID();
    const bytes = active.annotations.render(id);
    if (request.method === "GET" && active.annotations.players) {
      if (active.documents.size < 256) active.documents.add(id);
      else active.untrackedDocument = true;
    }
    secureHeaders(response);
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.setHeader("Content-Length", bytes.length);
    response.writeHead(200);
    response.end(request.method === "HEAD" ? undefined : bytes);
    return;
  }
  const contentType = assetContentType(relative);
  if (contentType === undefined) {
    reject(response, 404, "Not found");
    return;
  }
  const assetPath = await verifyAssetPath(active.status.outputRoot, relative);
  if (assetPath === null) {
    reject(response, 404, "Not found");
    return;
  }
  let handle;
  try {
    handle = await open(assetPath, constants.O_RDONLY | constants.O_NOFOLLOW);
    const metadata = await handle.stat();
    // The opened descriptor is checked against its canonical path, so a swapped parent link cannot escape (TOCTOU).
    const openedPath = await realpath(assetPath);
    const pathMetadata = await lstat(openedPath);
    if (
      !pathsMatch(openedPath, assetPath) ||
      !isPathWithinRoot(active.status.outputRoot, openedPath) ||
      pathMetadata.isSymbolicLink() ||
      metadata.dev !== pathMetadata.dev ||
      metadata.ino !== pathMetadata.ino ||
      !metadata.isFile() ||
      metadata.size > MAX_STATIC_FILE_BYTES
    ) {
      await handle.close();
      reject(response, metadata.size > MAX_STATIC_FILE_BYTES ? 413 : 404, "Unavailable");
      return;
    }
    const etag = `W/"${metadata.size.toString(36)}-${metadata.mtimeMs.toString(36)}"`;
    secureHeaders(response);
    response.setHeader("Cache-Control", "private, no-cache, must-revalidate");
    response.setHeader("ETag", etag);
    if (request.headers["if-none-match"] === etag) {
      await handle.close();
      response.writeHead(304);
      response.end();
      return;
    }
    response.setHeader("Content-Type", contentType);
    response.setHeader("Content-Length", metadata.size);
    if (request.method === "HEAD") {
      await handle.close();
      response.writeHead(200);
      response.end();
      return;
    }
    response.writeHead(200);
    await pipeline(handle.createReadStream({ autoClose: true }), response);
  } catch {
    if (handle !== undefined) await handle.close().catch(() => undefined);
    reject(response, 404, "Not found");
  }
}
