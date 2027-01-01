"""The browser player server: ModRetro's web player on a loopback port, one server per gateway process. Standard
library only.

Front door: what other features may use.
"""

from . import clips
from .captures import capture_root, captures_paused, screenshot_bytes
from .frame import DEMO, DEMO_ID, PlayerError
from .server import get_server, guest_url, release_preview

CAPTURES_DIR = "captures"

__all__ = [
    "CAPTURES_DIR",
    "DEMO",
    "DEMO_ID",
    "PlayerError",
    "capture_root",
    "captures_paused",
    "clips",
    "get_server",
    "guest_url",
    "release_preview",
    "screenshot_bytes",
]

EVENTS: dict[str, str] = {}
