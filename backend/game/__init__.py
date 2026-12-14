"""Standard-library game data and operations shared by the gateway, player and broker."""

from . import c_sources
from . import cartridge
from . import descriptors
from . import direct_play
from . import freshness
from . import game_card
from . import game_cover
from . import layout
from . import licence
from . import organization
from . import ownership
from . import play
from . import project
from . import release
from . import saves
from . import shelf_reads
from . import thumbnails

BUILD_SOURCES = project.BUILD_SOURCES
DIRECT_PLAYER_RECEIPT = direct_play.RECEIPT
PNG_MAGIC = thumbnails.PNG_MAGIC
file_sha256 = project.file_sha256
game_id = project.game_id
game_project_file = descriptors.game_project_file
valid_id = project.valid_id

__all__ = [
    "BUILD_SOURCES",
    "DIRECT_PLAYER_RECEIPT",
    "PNG_MAGIC",
    "c_sources",
    "cartridge",
    "descriptors",
    "direct_play",
    "file_sha256",
    "freshness",
    "game_card",
    "game_cover",
    "game_id",
    "game_project_file",
    "layout",
    "licence",
    "organization",
    "ownership",
    "play",
    "project",
    "release",
    "saves",
    "shelf_reads",
    "thumbnails",
    "valid_id",
]

EVENTS: dict[str, str] = {}
