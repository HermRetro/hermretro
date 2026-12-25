"""The browser player server: ModRetro's web player on a loopback port, one server per gateway process. Standard
library only.

Front door: what other features may use.
"""

from .captures import captures_paused, list_captures, open_capture
from .frame import DEMO, DEMO_ID, PlayerError
from .server import get_server, guest_url

CAPTURES_DIR = "captures"

__all__ = [
    "CAPTURES_DIR",
    "DEMO",
    "DEMO_ID",
    "PlayerError",
    "captures_paused",
    "get_server",
    "guest_url",
    "list_captures",
    "open_capture",
]

EVENTS: dict[str, str] = {}
