"""One finite benchmark operation over the public Hermes gateway protocol.

Each connection has one caller and at most one outstanding request. Durable
receipts, not notifications on a particular socket, drive the benchmark.
"""

from __future__ import annotations

import asyncio
import ipaddress
import json
import logging
import re
from contextlib import AsyncExitStack, asynccontextmanager, suppress
from pathlib import Path
from urllib.parse import urlsplit

from .api_chats import run_profile_command

PROTOCOL = "hermes-gateway-v1"


class RpcError(Exception):
    """A matching JSON-RPC response from the owner, with a bounded reason code."""


class TransportError(Exception):
    """No trustworthy response. Never expose the CLI output, ticket or socket diagnostics."""


def _target(home, result):
    endpoint = result["endpoint"]
    identity = endpoint["instance_id"]
    if not identity or Path(endpoint["profile_id"]).resolve() != home.resolve():
        raise TransportError("Unexpected gateway owner.")
    uri = result["url"]
    address = urlsplit(uri)
    if (
        address.scheme not in ("ws", "wss")
        or address.username is not None
        or not ipaddress.ip_address(address.hostname).is_loopback
        or not address.port
        or address.path != "/api/ws"
        or address.query
        or address.fragment
    ):
        raise TransportError("Expected a local gateway.")
    protocols = result["protocols"]
    if (
        result["protocol"] != PROTOCOL
        or not result["ticket"]
        or protocols != [PROTOCOL, "hermes-gateway-ticket." + result["ticket"]]
    ):
        raise TransportError("Invalid gateway protocols.")
    return uri, protocols, identity


def _attach(home):
    reply = run_profile_command(home, "gateway", "attach", "--json", "--start", "--timeout", "30", timeout=45)
    if reply.returncode:
        raise TransportError("Gateway attach failed.")
    return _target(home, json.loads(reply.stdout))


def _reason(error):
    if isinstance(error, dict) and isinstance(error.get("message"), str):
        data = error.get("data")
        for value in (error.get("message"), data.get("reason") if isinstance(data, dict) else None):
            if isinstance(value, str) and re.fullmatch(r"[a-zA-Z0-9_]{1,80}", value):
                return value
    return "request_failed"


class Client:
    def __init__(self, socket):
        self.socket = socket
        self.sequence = 0
        self.can_create = True
        self.viewer = None

    async def rpc(self, method, **params):
        if method == "session.create" and not self.can_create:
            raise TransportError("Finite sessions are unavailable.")
        self.sequence += 1
        request = {"jsonrpc": "2.0", "id": self.sequence, "method": method, "params": params}
        await self.socket.send(json.dumps(request))
        result = await asyncio.wait_for(self._answer(), 30)
        if method in ("session.create", "session.resume"):
            self.viewer = {"session_id": result["session_id"], "subscription_id": result["subscription_id"]}
        return result

    async def detach(self):
        # Hermes stops a running oneshot if its last viewer drops the socket.
        # Hand back only our subscription. Never end the session or replace
        # an admission receipt with a refusal from this later operation.
        if self.viewer:
            try:
                answer = await asyncio.wait_for(self.rpc("session.detach", **self.viewer), 5)
                if answer.get("detached") is True:
                    self.viewer = None
                    return
            except Exception:
                pass
            logging.getLogger(__name__).warning("Hermes did not confirm benchmark viewer detachment.")

    async def _answer(self):
        while True:
            frame = json.loads(await self.socket.recv())
            if "method" in frame:
                continue  # notifications can precede a resume response
            if frame.get("jsonrpc") != "2.0" or type(frame.get("id")) is not int or frame["id"] != self.sequence:
                raise TransportError("Unexpected gateway response.")
            if "error" in frame and "result" not in frame:
                raise RpcError(_reason(frame["error"]))
            if "error" in frame or not isinstance(frame.get("result"), dict):
                raise TransportError("Invalid gateway response.")
            return frame["result"]


@asynccontextmanager
async def connect(home):
    from websockets.asyncio.client import connect as dial

    class LocalConnection(dial):
        def process_redirect(self, exc):
            # The single-use ticket must never follow a redirect.
            return exc

    uri, protocols, identity = await asyncio.to_thread(_attach, home)
    # The library logs handshake headers and prompt frames at debug level.
    quiet = logging.Logger("hermretro.local")
    quiet.disabled = True
    async with LocalConnection(
        uri,
        subprotocols=protocols,
        proxy=None,
        open_timeout=10,
        close_timeout=2,
        max_size=8 * 1024 * 1024,
        ping_interval=None,
        logger=quiet,
    ) as socket:
        if socket.subprotocol != PROTOCOL:
            raise TransportError("Gateway protocol mismatch.")
        client = Client(socket)
        owner = await client.rpc("runtime.describe")
        if owner["instance_id"] != identity or Path(owner["profile_id"]).resolve() != home.resolve():
            raise TransportError("Gateway owner changed.")
        if "oneshot" not in owner.get("session_create", {}).get("sources", []):
            client.can_create = False
        try:
            yield client
        finally:
            await client.detach()


class ReceiptReader:
    """Reuse a read-only connection on the benchmark worker. A failed read
    drops it and leaves the driver's existing retry budget in charge.
    """

    def __init__(self):
        self.runner = asyncio.Runner()
        self.stack = AsyncExitStack()
        self.client = None
        self.home = None

    async def _read(self, home, session, admission):
        if self.client is None or self.home != home:
            await self.stack.aclose()
            self.client = await self.stack.enter_async_context(connect(home))
            self.home = home
        return await self.client.rpc("prompt.receipt", session_id=session, admission_id=admission, include_result=True)

    def read(self, home, session, admission):
        try:
            return self.runner.run(asyncio.wait_for(self._read(home, session, admission), 60))
        except Exception:
            self._drop()
            raise TransportError("Gateway receipt unavailable.") from None

    def _drop(self):
        self.client = None
        # A close failure cannot change a receipt we already received.
        with suppress(Exception):
            self.runner.run(self.stack.aclose())

    def close(self):
        try:
            self._drop()
        finally:
            self.runner.close()
