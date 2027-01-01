"""HTTP request and response handling shared by the loopback player routes."""

from __future__ import annotations

import json
import mimetypes
import os
import re
import socketserver
from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from ..toolchain import player_runtime
from .. import game, library
from ..system import paths
from .assets import (
    ASSET_VERSION_PARAM,
    IMMUTABLE,
    REVALIDATE,
    WEB_ASSET,
    cached_digest,
    digest,
    export_file,
    read_hashed_asset,
)
from .capture_upload import BodyReader, UploadError
from .frame import SHELL_CONFIG, demo_web_dir

MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".wasm": "application/wasm",
    ".gb": "application/octet-stream",
    ".gbc": "application/octet-stream",
    ".png": "image/png",
    ".webp": "image/webp",
    ".map": "application/json; charset=utf-8",
    ".webm": "video/webm",
    ".mp4": "video/mp4",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".ttf": "font/ttf",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".mp3": "audio/mpeg",
    ".ogg": "audio/ogg",
    ".wav": "audio/wav",
}


def _mime(path: Path) -> str:
    return MIME.get(path.suffix.lower()) or mimetypes.guess_type(path.name)[0] or "application/octet-stream"


class PlayerHTTPResponse(BaseHTTPRequestHandler):
    _body_unread = False

    @contextmanager
    def _post_body(self, length: int):
        if length and self.request_version >= "HTTP/1.1" and self.headers.get("Expect", "").lower() == "100-continue":
            self.send_response_only(100)
            self.end_headers()
        timeout = self.connection.gettimeout()
        reader = BodyReader(self.rfile, length, self.connection.settimeout)
        try:
            yield reader
        finally:
            self.connection.settimeout(timeout)
            self._body_unread = bool(reader.remaining)

    def _keep_save(self, receipts: game.saves.SaveReceipts, identifier: str, length: int):
        asked = game.saves.save_epoch()
        revision, write, after = self._save_query()
        body = self._body(length)
        if not body:
            raise UploadError(400, "Expected the cartridge's RAM.")
        registry = library.Registry(paths.library_dir())
        try:
            kept = game.saves.keep_battery_save(registry, identifier, body, revision, asked, receipts, write, after)
        except game.saves.SaveChanged as error:
            return self._json(409, {"error": str(error)})
        except OSError:
            return self._json(503, {"error": "Could not save game progress."})
        return self._json(200, {"ok": True, "revision": kept})

    def _save_query(self) -> tuple[str, str | None, str | None]:
        query = parse_qs(urlsplit(self.path).query, keep_blank_values=True)

        def receipt(name):
            values = query.get(name)
            if not values:
                return None
            if len(values) != 1 or not re.fullmatch(r"[0-9a-f]{32}", values[0]):
                raise UploadError(400, "Invalid save write id.")
            return values[0]

        revisions = query.get("revision", [])
        write, after = receipt("write"), receipt("after")
        if after and (not write or after == write):
            raise UploadError(400, "Invalid previous save write id.")
        return revisions[0] if len(revisions) == 1 else "", write, after

    def _post_length(self, limit: int) -> int:
        lengths = self.headers.get_all("Content-Length", [])
        if self.headers.get("Transfer-Encoding") is not None or len(lengths) != 1:
            raise UploadError(400, "Expected a single Content-Length.")
        if not re.fullmatch(r"[0-9]+", lengths[0]):
            raise UploadError(400, "Invalid Content-Length.")
        length = lengths[0].lstrip("0") or "0"
        if len(length) > len(str(limit)) or int(length) > limit:
            raise UploadError(413, "Too large.")
        count = int(length)
        self._body_unread = bool(count)
        return count

    def _body(self, length: int) -> bytes:
        with self._post_body(length) as reader:
            body = bytearray()
            while reader.remaining:
                body.extend(reader.read())
        return bytes(body)

    def _headers(
        self,
        status: int,
        content_type: str,
        length: int | None,
        *,
        cache: str = "no-store",
        etag: str | None = None,
        extra: dict[str, str] | None = None,
    ) -> None:
        self.send_response(status)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", cache)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "cross-origin")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Content-Type", content_type)
        if length is not None:
            self.send_header("Content-Length", str(length))
        if etag is not None:
            self.send_header("ETag", etag)
        if extra:
            for key, value in extra.items():
                self.send_header(key, value)
        if self._body_unread:
            self.close_connection = True
            self.send_header("Connection", "close")
        self.end_headers()

    def _send(
        self, status: int, body: bytes, content_type: str, *, cache: str = "no-store", etag: str | None = None
    ) -> None:
        self._headers(status, content_type, len(body), cache=cache, etag=etag)
        if self.command != "HEAD":
            self.wfile.write(body)

    def _json(self, status: int, value) -> None:
        self._send(status, json.dumps(value).encode(), "application/json; charset=utf-8")

    def _text(self, status: int, text: str) -> None:
        self._send(status, text.encode(), "text/plain; charset=utf-8")

    def _asset(self, body: bytes, mime: str, *, expected: str | None = None, immutable: bool = False) -> None:
        sha = digest(body)
        if expected is not None and expected != sha:
            return self._text(404, "The player asset changed.")
        return self._verified_asset(body, mime, sha, immutable=immutable or expected is not None)

    def _etag_matches(self, etag: str) -> bool:
        validators = self.headers.get("If-None-Match", "").split(",")
        return any(value.strip().removeprefix("W/") in (etag, "*") for value in validators)

    def _verified_asset(self, body: bytes, mime: str, sha: str, *, immutable: bool = False) -> None:
        """Serve bytes whose SHA-256 the caller has already checked."""
        etag = f'"{sha}"'
        cache = IMMUTABLE if immutable else REVALIDATE
        if self._etag_matches(etag):
            return self._headers(304, mime, None, cache=cache, etag=etag)
        self._send(200, body, mime, cache=cache, etag=etag)

    def _asset_file(self, path: Path, expected: str | None = None) -> None:
        mime = _mime(path)
        if self.headers.get("If-None-Match") or self.command == "HEAD":
            try:
                sha, size = cached_digest(path)
            except OSError:
                return self._text(404, "Not found.")
            if sha is not None:
                if expected is not None and expected != sha:
                    return self._text(404, "The player asset changed.")
                etag = f'"{sha}"'
                cache = IMMUTABLE if expected is not None else REVALIDATE
                if self._etag_matches(etag):
                    return self._headers(304, mime, None, cache=cache, etag=etag)
                if self.command == "HEAD":
                    return self._headers(200, mime, size, cache=cache, etag=etag)
        try:
            body, sha = read_hashed_asset(path)
        except OSError:
            return self._text(404, "Not found.")
        if body is None:
            if expected is None or (path.suffix == ".wasm" and game.file_sha256(path) == expected):
                return self._file(path)
            return self._text(404, "The player asset changed.")
        if expected is not None and expected != sha:
            return self._text(404, "The player asset changed.")
        return self._verified_asset(body, mime, sha, immutable=expected is not None)

    def _web_file(self, web: Path, rel: str) -> None:
        """``rel`` of the player folder ``web`` (resolved): its scripts and styles under the version the frame page
        gave them, the rest as it is."""
        if rel == "js/binjgb.wasm" and web == demo_web_dir().resolve():
            body = player_runtime.runtime()
            return self._asset(body, MIME[".wasm"]) if body else self._text(404, "Not found.")
        target = export_file(web, rel)
        if target is None:
            return self._text(404, "Not found.")
        if WEB_ASSET.fullmatch(rel):
            versions = parse_qs(urlsplit(self.path).query, keep_blank_values=True).get(ASSET_VERSION_PARAM, [])
            if versions and (len(versions) != 1 or not re.fullmatch(r"[a-f0-9]{64}", versions[0])):
                return self._text(404, "Not found.")
            return self._asset_file(target, versions[0] if versions else None)
        if rel in (SHELL_CONFIG, "js/binjgb.wasm") or target.suffix.lower() in (".gb", ".gbc"):
            return self._asset_file(target)
        return self._file(target)

    def _file(self, path: Path, content_type: str | None = None) -> None:
        try:
            stream = path.open("rb")
        except OSError:
            return self._text(404, "Not found.")
        with stream:
            self._stream(stream, content_type or _mime(path))

    def _parse_range(self, total: int) -> tuple[int, int] | None:
        header = self.headers.get("Range")
        if not header or not header.startswith("bytes=") or "," in header or total <= 0:
            return None
        spec = header[6:].strip()
        start_s, sep, end_s = spec.partition("-")
        if not sep:
            return None
        try:
            if not start_s:
                length = int(end_s)
                if length <= 0:
                    return None
                return max(0, total - length), total - 1
            start = int(start_s)
            end = int(end_s) if end_s else total - 1
        except ValueError:
            return None
        if start < 0 or start >= total or end < start:
            return None
        return start, min(end, total - 1)

    def _stream(
        self,
        stream,
        content_type: str,
        *,
        allow_range: bool = False,
    ) -> None:
        total = os.fstat(stream.fileno()).st_size
        extra = {"Accept-Ranges": "bytes"} if allow_range else None
        byte_range = self._parse_range(total) if allow_range and "If-Range" not in self.headers else None
        if byte_range is not None:
            start, end = byte_range
            stream.seek(start)
            remaining = end - start + 1
            extra = {"Accept-Ranges": "bytes", "Content-Range": f"bytes {start}-{end}/{total}"}
            self._headers(206, content_type, remaining, extra=extra)
        else:
            remaining = total
            self._headers(200, content_type, remaining, extra=extra)
        if self.command == "HEAD":
            return
        while remaining:
            try:
                chunk = stream.read(min(remaining, 256 * 1024))
                if chunk:
                    self.wfile.write(chunk)
            except OSError:
                self.close_connection = True
                return
            if not chunk:
                self.close_connection = True
                return
            remaining -= len(chunk)


class LoopbackHTTPServer(ThreadingHTTPServer):
    """ThreadingHTTPServer without HTTPServer.server_bind's socket.getfqdn(host): a reverse DNS lookup of
    127.0.0.1 that took about 35 s on GitHub's Apple Silicon runners and can stall a Mac's first "show the game"."""

    def server_bind(self):
        socketserver.TCPServer.server_bind(self)
        self.server_name, self.server_port = self.server_address[:2]
